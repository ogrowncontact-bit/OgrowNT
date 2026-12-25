import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@inner/db";
import { nextQuestion } from "@inner/assessment-engine";
import { getAssessmentConfig } from "@/lib/assessments";
import { readAnonymousSessionId } from "@/lib/anonymousSession";
import { reconstructSessionState } from "@/lib/sessionState";
import { toClientQuestion } from "@/lib/clientQuestion";

/**
 * Undoes the last answer and returns that question again. State is always
 * replayed from the saved answers, so removing the newest one is enough:
 * scores and follow-up questions recompute by themselves.
 */
export async function POST(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const anonymousSessionId = await readAnonymousSessionId();
  if (!anonymousSessionId) return NextResponse.json({ error: "No session" }, { status: 401 });

  const session = await prisma.assessmentSession.findUnique({ where: { id } });
  if (!session || session.anonymousSessionId !== anonymousSessionId) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (session.status !== "in_progress") return NextResponse.json({ error: "Already completed" }, { status: 409 });

  const [lastChoice, lastText] = await Promise.all([
    prisma.response.findFirst({ where: { assessmentSessionId: id }, orderBy: { answeredAt: "desc" } }),
    prisma.openResponse.findFirst({ where: { assessmentSessionId: id }, orderBy: { createdAt: "desc" } }),
  ]);
  if (!lastChoice && !lastText) return NextResponse.json({ error: "Nothing to undo" }, { status: 409 });

  const undoText = !!lastText && (!lastChoice || lastText.createdAt > lastChoice.answeredAt);
  await prisma.$transaction([
    undoText ? prisma.openResponse.delete({ where: { id: lastText!.id } }) : prisma.response.delete({ where: { id: lastChoice!.id } }),
    prisma.assessmentSession.update({ where: { id }, data: { questionCount: { decrement: 1 } } }),
  ]);

  const config = await getAssessmentConfig(session.sourceSlug);
  if (!config) return NextResponse.json({ error: "Unknown assessment" }, { status: 500 });
  const state = await reconstructSessionState(config, id);
  const question = nextQuestion(config, state);
  if (!question) return NextResponse.json({ error: "No question" }, { status: 500 });

  return NextResponse.json({
    question: toClientQuestion(question),
    previous: undoText ? {} : { selectedOptionKeys: (lastChoice!.selectedOptionIds as string[] | null) ?? undefined, scaleValue: lastChoice!.scaleValue ?? undefined },
    progress: { asked: state.askedQuestionKeys.length, recommended: config.recommendedQuestions, max: config.maxQuestions },
  });
}
