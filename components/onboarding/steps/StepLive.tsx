import { Copy, ExternalLink, MessageCircle, QrCode, Share2 } from "lucide-react";
import type { StepProps } from "./types";

export function StepLive({ step, onPrev, Shell }: StepProps) {
  return (
    <Shell
      step={step}
      eyebrow="You're live"
      title="Your storefront is online."
      onPrev={onPrev}
      nextLabel="Done"
      footerHint="Update anything anytime via WhatsApp."
    >
      <div className="rounded-2xl border border-[var(--hairline)] bg-card p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent mb-2">Published · 42 seconds</div>
            <a className="font-display text-3xl underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-foreground transition-colors cursor-pointer">
              ramesh-hardware.voicestore.in
            </a>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] px-4 py-2 text-sm hover:bg-background transition-colors">
              <Copy className="h-3.5 w-3.5" /> Copy link
            </button>
            <button className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-sm hover:opacity-85 transition-opacity">
              <ExternalLink className="h-3.5 w-3.5" /> Visit site
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-px bg-[var(--hairline)] border border-[var(--hairline)] rounded-xl overflow-hidden">
          {[
            { Icon: MessageCircle, title: "Share on WhatsApp", desc: "Send the link to your customers in one tap." },
            { Icon: QrCode,        title: "Print a QR code",   desc: "Stick it at your counter — offline to online." },
            { Icon: Share2,        title: "Add to Google",     desc: "Walk through Google Business setup in 2 minutes." },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="bg-card p-5">
              <Icon className="h-4 w-4 text-accent mb-3" strokeWidth={1.5} />
              <div className="font-medium mb-1">{title}</div>
              <div className="text-xs text-muted-foreground leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Need to change something? Send &ldquo;Aaj band hai&rdquo; to update hours,
        or &ldquo;Add item: Hammer ₹250&rdquo; to add a product. Your site stays current, always.
      </p>
    </Shell>
  );
}
