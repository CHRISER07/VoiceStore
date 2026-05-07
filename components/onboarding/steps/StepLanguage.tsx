"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { StepProps } from "./types";

const LANGS = [
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "mr", name: "Marathi", native: "मराठी" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
  { code: "te", name: "Telugu", native: "తెలుగు" },
  { code: "auto", name: "Mixed / Auto", native: "Hinglish" },
];

export function StepLanguage({ step, onPrev, onNext, Shell }: StepProps) {
  const [picked, setPicked] = useState<string>("hi");

  return (
    <Shell
      step={step}
      eyebrow="Step 02"
      title="Which language will you speak in?"
      onPrev={onPrev}
      onNext={onNext}
      nextDisabled={!picked}
      footerHint="You can switch any time during recording."
    >
      <p className="text-muted-foreground mb-8 max-w-xl">
        Pick what feels natural. Our model handles code-mixing too — speak Hindi
        and English in the same sentence if that&apos;s how you talk.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {LANGS.map((l) => {
          const active = picked === l.code;
          return (
            <button
              key={l.code}
              onClick={() => setPicked(l.code)}
              className={`group relative text-left p-5 rounded-lg border transition-all ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-[var(--hairline)] bg-card hover:border-foreground/40"
              }`}
            >
              <div className="font-display text-2xl mb-1">{l.native}</div>
              <div
                className={`text-xs ${active ? "text-background/70" : "text-muted-foreground"}`}
              >
                {l.name}
              </div>
              {active && (
                <Check className="absolute top-4 right-4 h-4 w-4" />
              )}
            </button>
          );
        })}
      </div>
    </Shell>
  );
}
