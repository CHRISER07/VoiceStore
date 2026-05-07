"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type StepMeta = {
  id: string;
  index: number;
  total: number;
  label: string;
};

interface Props {
  step: StepMeta;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  nextDisabled?: boolean;
  footerHint?: string;
}

export function OnboardingShell({
  step,
  title,
  eyebrow,
  children,
  onPrev,
  onNext,
  prevLabel = "Back",
  nextLabel = "Continue",
  nextDisabled,
  footerHint,
}: Props) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top bar */}
      <header className="border-b border-[var(--hairline)] sticky top-0 z-50 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-sm bg-foreground" />
            <span className="font-display text-xl">VoiceStore</span>
          </Link>
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
            <span>
              {String(step.index).padStart(2, "0")} /{" "}
              {String(step.total).padStart(2, "0")}
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{step.label}</span>
          </div>
          <button className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors">
            Save & exit
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-px bg-[var(--hairline)] relative">
          <div
            className="absolute left-0 top-0 h-px bg-foreground transition-all duration-500"
            style={{ width: `${(step.index / step.total) * 100}%` }}
          />
        </div>
      </header>

      {/* Body */}
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
          {eyebrow && (
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent mb-4">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] mb-10">
            {title}
          </h1>
          <div>{children}</div>
        </div>
      </main>

      {/* Footer nav */}
      <footer className="border-t border-[var(--hairline)] bg-card/50 backdrop-blur sticky bottom-0">
        <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between gap-4">
          <button
            onClick={onPrev}
            disabled={!onPrev}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            {prevLabel}
          </button>
          {footerHint && (
            <p className="hidden md:block text-xs text-muted-foreground">
              {footerHint}
            </p>
          )}
          <button
            onClick={onNext}
            disabled={nextDisabled || !onNext}
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-85 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
          >
            {nextLabel}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
