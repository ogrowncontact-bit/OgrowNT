import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@inner/db";
import { getAssessmentConfig } from "@/lib/assessments";
import { ensureAnonymousSession, readAnonymousSessionId } from "@/lib/anonymousSession";
import { track } from "@/lib/analytics";
import { getSoftLaunchMaxUsers } from "@/lib/launchMode";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const slug = body?.slug as string | undefined;
  if (!slug) return NextResponse.json({ error: "slug is required" }, { status: 400 });

  const config = await getAssessmentConfig(slug);
  if (!config) return NextResponse.json({ error: `Unknown assessment "${slug}"` }, { status: 404 });

  // FASE 32 §SOFT LAUNCH — only gates brand-new visitors (no existing cookie
  // yet); anyone already in the funnel keeps going regardless of the cap.
  const maxUsers = getSoftLaunchMaxUsers();
  if (maxUsers !== null && !(await readAnonymousSessionId())) {
    const currentUsers = await prisma.anonymousSession.count();
    if (currentUsers >= maxUsers) {
      return NextResponse.json(
        { error: "soft_launch_full", message: "We're in an early access window right now — check back soon." },
        { status: 503 }
      );
    }
  }

  const utm = {
    utmSource: body?.utm?.utm_source,
    utmMedium: body?.utm?.utm_medium,
    utmCampaign: body?.utm?.utm_campaign,
    utmContent: body?.utm?.utm_content,
    utmTerm: body?.utm?.utm_term,
  };

  const anonymousSessionId = await ensureAnonymousSession({ firstLandingSlug: slug, utm });

  const assessment = await prisma.assessment.findUnique({ where: { slug } });
  if (!assessment) {
    return NextResponse.json({ error: `Assessment "${slug}" is not seeded in the catalog yet.` }, { status: 500 });
  }
  const version = await prisma.assessmentVersion.findFirst({
    where: { assessmentId: assessment.id, publishedAt: { not: null } },
    orderBy: { versionNumber: "desc" },
  });
  if (!version) {
    return NextResponse.json({ error: `Assessment "${slug}" has no published version.` }, { status: 500 });
  }

  const session = await prisma.assessmentSession.create({
    data: {
      anonymousSessionId,
      assessmentId: assessment.id,
      assessmentVersionId: version.id,
      sourceSlug: slug,
    },
  });

  // Direct links (/[slug]/start) skip the landing page; count the visit here so
  // the funnel's first stage still covers everyone who arrived.
  if (body?.direct === true) {
    await track({ anonymousSessionId, eventName: "landing_view", assessmentId: assessment.id, properties: { slug, direct: true }, utm });
  }

  await track({
    anonymousSessionId,
    eventName: "assessment_started",
    assessmentId: assessment.id,
    utm,
  });

  return NextResponse.json({ assessmentSessionId: session.id });
}
