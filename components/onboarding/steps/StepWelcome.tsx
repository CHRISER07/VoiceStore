import { Mic, Globe2, Zap } from "lucide-react";
import type { StepProps } from "./types";

export function StepWelcome({ step, onNext, Shell }: StepProps) {
  return (
    <Shell
      step={step}
      eyebrow="Begin"
      title="Speak about your shop. We'll build the website."
      onNext={onNext}
      nextLabel="Get started"
      footerHint="Takes under 5 minutes · No typing required"
    >
      <p className="text-lg text-muted-foreground max-w-xl mb-12 leading-relaxed">
        Tell us about your business in your own words — in any language. We turn
        it into a live storefront before your chai gets cold.
      </p>

      <div className="grid sm:grid-cols-3 gap-px bg-[var(--hairline)] border border-[var(--hairline)] rounded-xl overflow-hidden">
        {[
          {
            Icon: Mic,
            title: "Just speak",
            desc: "No forms, no typing. One tap to record.",
          },
          {
            Icon: Globe2,
            title: "Any language",
            desc: "Hindi, English, Marathi, Gujarati & more.",
          },
          {
            Icon: Zap,
            title: "Live in 5 min",
            desc: "A real HTTPS link you can share on WhatsApp.",
          },
        ].map(({ Icon, title, desc }) => (
          <div key={title} className="bg-card p-6">
            <Icon className="h-5 w-5 text-accent mb-4" strokeWidth={1.5} />
            <h3 className="font-medium mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </Shell>
  );
}
