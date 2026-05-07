"use client";

import { useState } from "react";
import type { StepProps } from "./types";

const SAMPLE = `Mera naam Ramesh hai. Main Sadar Bazaar mein hardware ki dukaan chalata hoon — naam hai Ramesh Hardware Store. Hum nuts, bolts, paint, electrical wire, hand tools aur plumbing ka saaman bechte hain. Subah 9 baje se raat 9 baje tak khuli hai, Sunday band. Phone number 98765 43210.`;

export function StepTranscript({ step, onPrev, onNext, Shell }: StepProps) {
  const [text, setText] = useState(SAMPLE);

  return (
    <Shell
      step={step}
      eyebrow="Step 05"
      title="Did we hear you correctly?"
      onPrev={onPrev}
      onNext={onNext}
      nextLabel="Looks right"
      footerHint="Edit any words that are wrong before we extract details."
    >
      <div className="flex items-center justify-between mb-3 text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
        <span>Transcript · Hindi</span>
        <span>Confidence 0.94</span>
      </div>
      <div className="rounded-xl border border-[var(--hairline)] bg-card">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={9}
          className="w-full resize-none bg-transparent p-6 font-display text-xl leading-relaxed outline-none"
        />
        <div className="flex items-center justify-between border-t border-[var(--hairline)] px-6 py-3 text-xs text-muted-foreground">
          <span>{text.length} characters</span>
          <button className="hover:text-foreground transition-colors">
            Re-record
          </button>
        </div>
      </div>
    </Shell>
  );
}
