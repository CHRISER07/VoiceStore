"use client";

import { useState } from "react";
import { Upload, QrCode, ImageIcon, X } from "lucide-react";
import type { StepProps } from "./types";

export function StepPhotos({ step, onPrev, onNext, Shell }: StepProps) {
  const [photos, setPhotos] = useState<number[]>([1, 2]);

  return (
    <Shell
      step={step}
      eyebrow="Step 07"
      title="Add a few photos. Optional."
      onPrev={onPrev}
      onNext={onNext}
      nextLabel={photos.length ? "Continue" : "Skip for now"}
      footerHint="Use your phone camera — we'll optimise everything for you."
    >
      <div className="grid md:grid-cols-[1fr_280px] gap-8">
        <div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {photos.map((p) => (
              <div key={p} className="group relative aspect-square rounded-lg bg-muted border border-[var(--hairline)] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  <ImageIcon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <button
                  onClick={() => setPhotos((a) => a.filter((x) => x !== p))}
                  className="absolute top-2 right-2 h-6 w-6 rounded-full bg-foreground text-background opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            <button
              onClick={() => setPhotos((a) => [...a, Date.now()])}
              disabled={photos.length >= 8}
              className="aspect-square rounded-lg border border-dashed border-[var(--hairline)] hover:border-foreground/40 flex flex-col items-center justify-center text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Upload className="h-5 w-5 mb-1" strokeWidth={1.5} />
              <span className="text-xs">Add photo</span>
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            {photos.length} of 8 added. Storefront, products, owner — anything that makes the shop feel real.
          </p>
        </div>
        <aside className="rounded-xl border border-[var(--hairline)] bg-card p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3">Upload from phone</div>
          <div className="aspect-square rounded-lg bg-foreground/5 border border-[var(--hairline)] grid place-items-center mb-3">
            <QrCode className="h-20 w-20" strokeWidth={1} />
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Scan with your phone camera to open the upload page. Photos appear here in real time.
          </p>
        </aside>
      </div>
    </Shell>
  );
}
