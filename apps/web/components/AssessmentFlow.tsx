"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Screen, ProgressBar, OptionCard, Button, ScaleInput, OpenTextArea } from "@inner/ui";
import type { ClientQuestion } from "@/lib/clientQuestion";
import type { Lang } from "@/lib/i18n/lang";
import { getMessages } from "@/lib/i18n/messages";
import { AnalyzingScreen } from "@/components/AnalyzingScreen";

interface Progress {
  asked: number;
  recommended: number;
  max: number;
}

interface AssessmentFlowProps {
  slug: string;
  assessmentSessionId: string;
  initialQuestion: ClientQuestion;
  initialProgress: Progress;
  lang?: Lang;
}

export function AssessmentFlow({ slug, assessmentSessionId, initialQuestion, initialProgress, lang = "en" }: AssessmentFlowProps) {
  const m = getMessages(lang).flow;
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [question, setQuestion] = useState(initialQuestion);
  const [progress, setProgress] = useState(initialProgress);
  const [selected, setSelected] = useState<string[]>([]);
  const [scaleValue, setScaleValue] = useState<number | undefined>(undefined);
  const [openText, setOpenText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [supportMessage, setSupportMessage] = useState<string | null>(null);
  const inFlight = useRef(false);
  const [finishing, setFinishing] = useState(false);
  const [slow, setSlow] = useState(false);

  // Past the usual length, a save that takes over a second is the result being prepared: say so instead of "...".
  const nearEnd = progress.asked + 1 >= progress.recommended - 1;
  useEffect(() => {
    if (!submitting || !nearEnd || question.type === "open_text") return setSlow(false);
    const timer = setTimeout(() => setSlow(true), 1500);
    return () => clearTimeout(timer);
  }, [submitting, nearEnd, question.type]);

  function toggleOption(key: string) {
    if (question.type === "multi_select") {
      setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
    } else {
      setSelected([key]);
      // Single-choice answers move on by themselves: one tap per question instead of two.
      if (!inFlight.current) {
        const questionKey = question.key;
        setTimeout(() => submitAnswer({ questionKey, selectedOptionKeys: [key] }), 220);
      }
    }
  }

  useEffect(() => {
    fetch(`/api/sessions/${assessmentSessionId}/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionKey: question.key }),
      keepalive: true,
    }).catch(() => {});
    // Only re-fire when the question actually changes, not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.key]);

  function chooseScale(value: number) {
    setScaleValue(value);
    if (!inFlight.current) {
      const questionKey = question.key;
      setTimeout(() => submitAnswer({ questionKey, scaleValue: value }), 220);
    }
  }

  async function handleBack() {
    if (submitting || inFlight.current) return;
    inFlight.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/sessions/${assessmentSessionId}/back`, { method: "POST" });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setSupportMessage(null);
      setQuestion(data.question);
      setProgress(data.progress);
      setSelected(data.previous?.selectedOptionKeys ?? []);
      setScaleValue(data.previous?.scaleValue);
      setOpenText("");
    } catch {
      setError(m.genericError);
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  const canContinue =
    question.type === "open_text"
      ? openText.trim().length > 0
      : question.type === "scale"
        ? scaleValue !== undefined
        : selected.length > 0;

  async function submitAnswer(payload: Record<string, unknown>) {
    if (submitting || inFlight.current) return;
    inFlight.current = true;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`/api/sessions/${assessmentSessionId}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(m.saveError);
      const data = await res.json();

      setSupportMessage(data.supportResources ?? null);

      if (data.isComplete) {
        setFinishing(true);
        router.push(`/${slug}/session/${assessmentSessionId}/result`);
        return;
      }

      setQuestion(data.nextQuestion);
      setProgress(data.progress);
      setSelected([]);
      setScaleValue(undefined);
      setOpenText("");
    } catch (e) {
      setError(e instanceof Error ? e.message : m.genericError);
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  function handleContinue() {
    if (!canContinue) return;
    const payload: Record<string, unknown> = { questionKey: question.key };
    if (question.type === "open_text") payload.openText = openText.trim();
    else if (question.type === "scale") payload.scaleValue = scaleValue;
    else payload.selectedOptionKeys = selected;
    submitAnswer(payload);
  }

  function handleSkip() {
    submitAnswer({ questionKey: question.key, skipped: true });
  }

  if (finishing || slow) return <AnalyzingScreen steps={m.analyzing} />;

  // Choice and scale answers move on with the tap; Continue is only needed to confirm typing, several choices, or an answer already marked after going back.
  const needsContinue = question.type === "open_text" || question.type === "multi_select" || canContinue;

  return (
    <Screen
      align="top"
      eyebrow={
        <div>
          <ProgressBar
            current={progress.asked + 1}
            approxTotal={progress.recommended + 1}
            label={progress.asked + 1 >= progress.recommended ? m.last : m.progress(progress.asked + 1, progress.recommended)}
          />
          {progress.asked > 0 && (
            <button
              type="button"
              onClick={handleBack}
              disabled={submitting}
              className="-mb-4 mt-1 flex min-h-[44px] items-center gap-1 text-[15px] text-[var(--inner-muted)] disabled:opacity-40"
            >
              <span aria-hidden>←</span> {m.back}
            </button>
          )}
        </div>
      }
      footer={
        !needsContinue && !error && !question.sensitive ? undefined : <>
          {needsContinue && (
            <Button onClick={handleContinue} disabled={!canContinue || submitting}>
              {m.continue}
            </Button>
          )}
          {(question.sensitive || question.type === "open_text") && (
            <button
              type="button"
              onClick={handleSkip}
              disabled={submitting}
              className="mt-1 min-h-[44px] w-full text-center text-[15px] text-[var(--inner-ink-soft)] underline underline-offset-4 disabled:opacity-40"
            >
              {m.skip}
            </button>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm text-[var(--inner-accent)]">
              {error}
            </p>
          )}
        </>
      }
    >
      {/* A stable (non-keyed) live region wrapping the keyed AnimatePresence content: screen
          readers announce the new question as it swaps in, without stealing keyboard focus
          from the Continue button the way moving focus to the heading would. */}
      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.key}
            initial={reducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            {supportMessage && (
              <div
                role="status"
                className="mb-6 rounded-[var(--inner-radius-md)] border border-[var(--inner-accent-soft)] bg-[var(--inner-card)] p-4"
              >
                <p className="text-[14px] leading-relaxed text-[var(--inner-ink-soft)]">{supportMessage}</p>
              </div>
            )}

            <h1 id="question-heading" className="font-display text-[26px] leading-snug text-[var(--inner-ink)]">
              {question.prompt}
            </h1>

            <div className="mt-8 space-y-3">
              {question.type === "open_text" && (
                <>
                  <label htmlFor="open-text-answer" className="sr-only">
                    {question.prompt}
                  </label>
                  <OpenTextArea id="open-text-answer" value={openText} onChange={setOpenText} />
                </>
              )}

              {question.type === "scale" && question.scaleMax && (
                <ScaleInput
                  max={question.scaleMax}
                  value={scaleValue}
                  onChange={chooseScale}
                  lowLabel={m.scaleLow}
                  highLabel={m.scaleHigh}
                />
              )}

              {(question.type === "single_select" || question.type === "multi_select") && (
                <div
                  role={question.type === "single_select" ? "radiogroup" : "group"}
                  aria-labelledby="question-heading"
                  className="space-y-3"
                >
                  {question.options?.map((option) => (
                    <OptionCard
                      key={option.key}
                      variant={question.type === "single_select" ? "radio" : "checkbox"}
                      label={option.label}
                      selected={selected.includes(option.key)}
                      onClick={() => toggleOption(option.key)}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Screen>
  );
}
