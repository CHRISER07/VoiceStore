import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowRight,
  Mic,
  Globe2,
  Zap,
  MessageCircle,
  QrCode,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "VoiceStore — Speak your shop into a website",
  description:
    "Tell us about your business in your own language. We turn it into a live storefront in under five minutes — no typing, no forms.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Nav ─────────────────────────────────────────────────────── */}
      <header className="border-b border-[var(--hairline)] sticky top-0 z-50 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-sm bg-foreground" />
            <span className="font-display text-xl">VoiceStore</span>
          </div>
          <nav className="hidden sm:flex items-center gap-7 text-sm text-muted-foreground">
            <a className="hover:text-foreground transition-colors" href="#how">
              How it works
            </a>
            <a className="hover:text-foreground transition-colors" href="#why">
              Why VoiceStore
            </a>
            <a className="hover:text-foreground transition-colors" href="#faq">
              FAQ
            </a>
          </nav>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-sm hover:opacity-85 transition-opacity"
          >
            Start free <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pt-20 sm:pt-28 pb-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent mb-6">
          For shopkeepers · दुकानदारों के लिए
        </p>
        <h1 className="font-display text-5xl sm:text-7xl leading-[1.02] max-w-4xl">
          Speak about your shop.
          <br />
          <span className="italic text-muted-foreground">
            We&apos;ll build the website.
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
          No typing. No forms. No designer. Just one voice note in your own
          language — and a live storefront before your chai gets cold.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-medium hover:opacity-85 transition-opacity"
          >
            Start onboarding — it&apos;s free{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#how"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline"
          >
            See how it works ↓
          </a>
        </div>

        {/* Stats strip */}
        <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--hairline)] border border-[var(--hairline)] rounded-xl overflow-hidden">
          {[
            { k: "< 5 min", v: "From voice to live site" },
            { k: "8+", v: "Indian languages supported" },
            { k: "0", v: "Forms to fill out" },
            { k: "Free", v: "On voicestore.in subdomain" },
          ].map((s) => (
            <div key={s.v} className="bg-card p-6">
              <div className="font-display text-3xl">{s.k}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section id="how" className="border-t border-[var(--hairline)]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent mb-4">
            How it works
          </p>
          <h2 className="font-display text-4xl sm:text-5xl max-w-2xl mb-16">
            Three steps. No keyboard required.
          </h2>
          <div className="grid md:grid-cols-3 gap-px bg-[var(--hairline)] border border-[var(--hairline)] rounded-xl overflow-hidden">
            {[
              {
                Icon: Mic,
                step: "01",
                title: "Speak",
                desc: "Tell us your shop name, what you sell, your hours and phone number — in any language.",
              },
              {
                Icon: Sparkles,
                step: "02",
                title: "Confirm",
                desc: "We transcribe, extract the details, and show them back. You tap to fix anything that's off.",
              },
              {
                Icon: Zap,
                step: "03",
                title: "Publish",
                desc: "Your storefront goes live with a real URL, a QR code, and a WhatsApp share link.",
              },
            ].map(({ Icon, step, title, desc }) => (
              <div key={title} className="bg-card p-8">
                <div className="font-mono text-xs text-muted-foreground mb-6">
                  {step}
                </div>
                <Icon
                  className="h-5 w-5 text-accent mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="font-display text-2xl mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why VoiceStore ───────────────────────────────────────────── */}
      <section
        id="why"
        className="border-t border-[var(--hairline)] bg-card/40"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 grid md:grid-cols-[1fr_1.2fr] gap-16 items-start">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent mb-4">
              Why VoiceStore
            </p>
            <h2 className="font-display text-4xl sm:text-5xl leading-tight">
              Built for the shopkeeper, not the developer.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
              Most website builders ask you to type, drag, choose templates,
              pick fonts. We ask one thing — talk about your shop the way you
              would to a new customer.
            </p>
          </div>
          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {[
              {
                Icon: Globe2,
                title: "Speaks your language",
                desc: "Hindi, English, Marathi, Gujarati, Tamil, Bengali, Telugu — and Hinglish.",
              },
              {
                Icon: MessageCircle,
                title: "Edit by WhatsApp",
                desc: "Send 'Aaj band hai' to update hours. The site stays current, always.",
              },
              {
                Icon: QrCode,
                title: "Offline-to-online",
                desc: "Print the QR code at your counter — customers scan to your menu.",
              },
              {
                Icon: Zap,
                title: "Search-engine ready",
                desc: "LocalBusiness schema, Open Graph, fast loads. Found on Google.",
              },
            ].map(({ Icon, title, desc }) => (
              <li key={title} className="grid grid-cols-[28px_1fr] gap-5 py-6">
                <Icon
                  className="h-5 w-5 text-accent mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <div className="font-medium">{title}</div>
                  <div className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section id="faq" className="border-t border-[var(--hairline)]">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent mb-4">
            FAQ
          </p>
          <h2 className="font-display text-4xl sm:text-5xl mb-12">
            Common questions.
          </h2>
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {[
              {
                q: "Do I need to know English?",
                a: "No. Speak in Hindi, Marathi, Gujarati, Tamil, Bengali, Telugu, English, or any mix. The transcription handles code-switching.",
              },
              {
                q: "Is it really free?",
                a: "Yes — your site stays free forever on a voicestore.in subdomain. A custom domain is optional and inexpensive at ₹99/month.",
              },
              {
                q: "Can I edit it later?",
                a: "Send a WhatsApp message — 'Add item: Hammer ₹250' or 'Today closed'. The site updates in seconds. No re-onboarding.",
              },
              {
                q: "Is my voice data stored?",
                a: "We transcribe and discard. Only the text you confirm is saved. You're in control of every field before publishing.",
              },
              {
                q: "How long does it take?",
                a: "Under 5 minutes from your first voice note to a live HTTPS link you can share on WhatsApp.",
              },
            ].map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-display text-xl">{f.q}</span>
                  <span className="font-mono text-xs text-muted-foreground group-open:rotate-45 transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-2xl">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section className="border-t border-[var(--hairline)] bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="font-display text-4xl sm:text-6xl max-w-3xl mx-auto leading-[1.05]">
            Your shop deserves a website.{" "}
            <span className="italic opacity-70">Today.</span>
          </h2>
          <Link
            href="/onboarding"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-background text-foreground px-7 py-4 text-sm font-medium hover:opacity-85 transition-opacity"
          >
            Start now — it&apos;s free <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-6 text-xs uppercase tracking-[0.24em] text-background/50 font-mono">
            Under 5 minutes · No credit card · No code
          </p>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-[var(--hairline)] bg-foreground text-background/70">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-sm bg-background" />
            <span className="font-display text-base text-background">
              VoiceStore
            </span>
          </div>
          <div className="font-mono uppercase tracking-[0.18em]">
            © 2026 · Made for India&apos;s shopkeepers
          </div>
        </div>
      </footer>
    </div>
  );
}
