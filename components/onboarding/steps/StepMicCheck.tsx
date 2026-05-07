"use client";

import { useEffect, useState } from "react";
import { Mic, Volume2, ShieldCheck } from "lucide-react";
import type { StepProps } from "./types";

export function StepMicCheck({ step, onPrev, onNext, Shell }: StepProps) {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setLevel(20 + Math.random() * 60), 180);
    return () => clearInterval(t);
  }, []);

  return (
    <Shell
      step={step}
      eyebrow="Step 03"
      title="Quick microphone check."
      onPrev={onPrev}
      onNext={onNext}
      nextLabel="Sounds good"
      footerHint="Find a quieter spot if the bars stay flat."
    >
      <div className="grid md:grid-cols-[1fr_320px] gap-10 items-start">
        <div>
          <p className="text-muted-foreground mb-6 max-w-md">
            Say &ldquo;Hello, this is my shop.&rdquo; We&apos;ll listen for a
            moment to make sure your microphone is working and the room
            isn&apos;t too noisy.
          </p>
          <div className="rounded-xl border border-[var(--hairline)] bg-card p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 text-sm">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Listening
                </span>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {Math.round(level)} dB
              </span>
            </div>
            <div className="flex items-end gap-1 h-20">
              {Array.from({ length: 32 }).map((_, i) => {
                const h = Math.max(
                  8,
                  Math.sin(i * 0.5 + level / 10) * 30 + level / 2
                );
                return (
                  <div
                    key={i}
                    className="flex-1 bg-foreground rounded-sm transition-all duration-150"
                    style={{ height: `${h}%`, opacity: 0.4 + (h / 100) * 0.6 }}
                  />
                );
              })}
            </div>
          </div>
        </div>
        <aside className="space-y-4">
          {[
            { Icon: Mic, title: "Mic permission", status: "Granted" },
            { Icon: Volume2, title: "Audio level", status: "Good" },
            {
              Icon: ShieldCheck,
              title: "Privacy",
              status: "Audio never stored",
            },
          ].map(({ Icon, title, status }) => (
            <div
              key={title}
              className="flex items-start gap-3 p-4 rounded-lg border border-[var(--hairline)] bg-card"
            >
              <Icon
                className="h-4 w-4 mt-0.5 text-accent"
                strokeWidth={1.5}
              />
              <div>
                <div className="text-sm font-medium">{title}</div>
                <div className="text-xs text-muted-foreground">{status}</div>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </Shell>
  );
}
