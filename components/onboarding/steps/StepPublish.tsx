"use client";

import { useState } from "react";
import type { StepProps } from "./types";

export function StepPublish({ step, onPrev, onNext, Shell }: StepProps) {
  const [slug, setSlug] = useState("ramesh-hardware");
  const [agree, setAgree] = useState(true);

  return (
    <Shell
      step={step}
      eyebrow="Step 09"
      title="Choose your address. Then publish."
      onPrev={onPrev}
      onNext={agree ? onNext : undefined}
      nextLabel="Publish my site →"
      nextDisabled={!agree || !slug}
      footerHint="Free forever on a voicestore.in subdomain."
    >
      <label className="block">
        <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">Your URL</span>
        <div className="mt-3 flex items-center rounded-xl border border-[var(--hairline)] bg-card overflow-hidden focus-within:border-foreground/40 transition-colors">
          <span className="px-4 py-4 text-muted-foreground font-mono text-sm">https://</span>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
            className="flex-1 bg-transparent py-4 outline-none font-display text-xl"
          />
          <span className="px-4 py-4 text-muted-foreground font-mono text-sm">.voicestore.in</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>✓ Available</span>
          <span>You can change this once.</span>
        </div>
      </label>

      <div className="mt-10 rounded-xl border border-[var(--hairline)] bg-card p-5 text-sm">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3">What happens when you publish</div>
        <ul className="space-y-2.5 text-muted-foreground">
          <li>· A live HTTPS site at the URL above (under 60 seconds).</li>
          <li>· A WhatsApp shareable link and a printable QR code.</li>
          <li>· Search-engine ready (LocalBusiness schema, Open Graph).</li>
          <li>· Edit later by sending a WhatsApp message — no re-onboarding.</li>
        </ul>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--accent)]"
        />
        <span>I confirm the information above is accurate and I have the right to publish it.</span>
      </label>
    </Shell>
  );
}
