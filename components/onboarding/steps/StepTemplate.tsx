"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { StepProps } from "./types";

const TEMPLATES = [
  { id: "clean", name: "Clean", desc: "Minimal · serif headings · lots of air", bg: "oklch(0.98 0.005 80)", ink: "oklch(0.18 0.012 60)" },
  { id: "warm",  name: "Warm",  desc: "Friendly · earthy · approachable",       bg: "oklch(0.94 0.04 60)",  ink: "oklch(0.25 0.05 40)" },
  { id: "bold",  name: "Bold",  desc: "High contrast · big type · confident",   bg: "oklch(0.18 0.012 60)", ink: "oklch(0.97 0.02 80)" },
];

export function StepTemplate({ step, onPrev, onNext, Shell }: StepProps) {
  const [pick, setPick] = useState("clean");

  return (
    <Shell
      step={step}
      eyebrow="Step 08"
      title="Pick a look for your storefront."
      onPrev={onPrev}
      onNext={onNext}
      nextLabel="Use this template"
      footerHint="You can change templates any time after launch."
    >
      <div className="grid sm:grid-cols-3 gap-4">
        {TEMPLATES.map((t) => {
          const active = pick === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setPick(t.id)}
              className={`group text-left rounded-xl overflow-hidden border-2 transition-all ${active ? "border-foreground" : "border-transparent hover:border-foreground/20"}`}
            >
              <div className="aspect-[3/4] p-5 flex flex-col justify-between" style={{ background: t.bg, color: t.ink }}>
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-widest opacity-60">Hardware</div>
                  <div className="font-display text-2xl mt-1 leading-tight">Ramesh Hardware Store</div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 rounded-full bg-current opacity-20" style={{ width: "70%" }} />
                  <div className="h-1.5 rounded-full bg-current opacity-20" style={{ width: "55%" }} />
                  <div className="h-1.5 rounded-full bg-current opacity-20" style={{ width: "80%" }} />
                </div>
                <div className="flex gap-1.5">
                  <div className="h-10 flex-1 rounded bg-current opacity-15" />
                  <div className="h-10 flex-1 rounded bg-current opacity-15" />
                  <div className="h-10 flex-1 rounded bg-current opacity-15" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-card">
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.desc}</div>
                </div>
                <div className={`h-5 w-5 rounded-full border flex items-center justify-center ${active ? "bg-foreground border-foreground text-background" : "border-[var(--hairline)]"}`}>
                  {active && <Check className="h-3 w-3" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </Shell>
  );
}
