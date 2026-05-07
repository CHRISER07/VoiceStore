"use client";

import { useEffect, useState } from "react";
import { Mic, Square, Type } from "lucide-react";
import type { StepProps } from "./types";

export function StepRecord({ step, onPrev, onNext, Shell }: StepProps) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <Shell
      step={step}
      eyebrow="Step 04"
      title="Tell us about your shop."
      onPrev={onPrev}
      onNext={done ? onNext : undefined}
      nextLabel="Use this recording"
      nextDisabled={!done}
      footerHint="Up to 3 minutes. Tap again to stop."
    >
      <div className="rounded-2xl border border-[var(--hairline)] bg-card p-8 sm:p-12">
        <div className="grid sm:grid-cols-[280px_1fr] gap-10 items-center">
          {/* Mic button */}
          <div className="flex flex-col items-center">
            <button
              onClick={() => {
                if (recording) {
                  setRecording(false);
                  setDone(true);
                } else {
                  setRecording(true);
                  setDone(false);
                  setSeconds(0);
                }
              }}
              className="relative h-40 w-40 rounded-full bg-foreground text-background flex items-center justify-center transition-transform active:scale-95"
            >
              {recording && (
                <>
                  <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping" />
                  <span className="absolute -inset-3 rounded-full border border-accent/40" />
                </>
              )}
              {recording ? (
                <Square className="h-10 w-10 fill-background" />
              ) : (
                <Mic className="h-12 w-12" strokeWidth={1.5} />
              )}
            </button>
            <div className="mt-6 font-mono text-2xl tracking-widest">
              {mm}:{ss}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
              {recording ? "Recording" : done ? "Captured" : "Tap to speak"}
            </div>
          </div>

          {/* Prompt */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
              Say something like
            </p>
            <blockquote className="font-display text-2xl leading-snug text-foreground/90 border-l-2 border-accent pl-5">
              &ldquo;Mera naam Ramesh hai. Main Sadar Bazaar mein hardware ki
              dukaan chalata hoon. Hum nuts, bolts, paint aur tools bechte hain.
              Subah 9 baje se shaam 9 baje tak khuli hai. Phone number
              9876543210.&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <button className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
                <Type className="h-4 w-4" /> Type instead
              </button>
              <span className="h-3 w-px bg-[var(--hairline)]" />
              <span>
                Tip: include name, what you sell, hours, address, phone.
              </span>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
