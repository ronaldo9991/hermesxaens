import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Database,
  Headphones,
  MessageCircle,
  Mic,
  Radar,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";
import { HeroScene } from "@/components/hero-scene";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07101d] text-white">
      <section className="relative min-h-[86svh] overflow-hidden">
        <HeroScene />
        <div className="absolute inset-0 bg-[#07101d]/34" />

        <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg border border-teal-300/40 bg-white/10">
              <Bot className="size-5 text-teal-200" />
            </span>
            <span className="text-sm font-black uppercase tracking-[0.28em]">Hermes X AENS</span>
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-teal-300/40 bg-teal-200 px-4 text-sm font-black text-[#07101d] transition hover:bg-white"
          >
            Dashboard
            <ArrowRight className="size-4" />
          </Link>
        </nav>

        <div className="relative z-10 mx-auto flex min-h-[calc(86svh-5rem)] w-full max-w-7xl items-center px-4 pb-10 pt-8 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/18 bg-white/10 px-3 text-xs font-black uppercase tracking-[0.18em] text-teal-100">
              <Sparkles className="size-4" />
              Autonomous Indian SMB Operator
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.94] tracking-normal sm:text-7xl lg:text-8xl">
              Hermes X AENS
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl">
              WhatsApp orders, voice notes, customer memory, Telegram alerts, and AI replies running as one business command system.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 text-sm font-black uppercase tracking-[0.14em] text-[#07101d] transition hover:bg-white"
              >
                Enter Control Room
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/messages"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/24 bg-white/10 px-5 text-sm font-black uppercase tracking-[0.14em] text-white transition hover:bg-white/18"
              >
                Watch Messages
                <MessageCircle className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0c1625] px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-4">
          {[
            { label: "TEXT", value: "Reply lane", icon: MessageCircle },
            { label: "VOICE", value: "Speech lane", icon: Mic },
            { label: "AGENTS", value: "Orchestration", icon: Workflow },
            { label: "OWNER", value: "Alert mesh", icon: Radar }
          ].map((item) => {
            const Icon = item.icon;
            return (
            <div key={item.label} className="flex items-center gap-3 border border-white/10 bg-white/[0.04] p-4">
              <span className="grid size-10 place-items-center rounded-lg bg-teal-300 text-[#07101d]">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                  {item.label}
                </span>
                <span className="block text-sm font-black text-white">{item.value}</span>
              </span>
            </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#050914] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-teal-200">Phase 1</p>
            <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">
              Built for food orders that move fast.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              Hermes sits between WhatsApp, OpenAI, PostgreSQL, and Telegram. It receives the customer message, decides the job, remembers context, replies, and alerts the owner.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                title: "WhatsApp native",
                body: "Text stays text. Voice returns voice."
              },
              {
                title: "Owner aware",
                body: "Orders and complaints reach Telegram."
              },
              {
                title: "Memory layer",
                body: "Customers, history, preferences, and intent stay stored."
              },
              {
                title: "Railway ready",
                body: "PostgreSQL migrations and deploy commands are included."
              }
            ].map((item) => (
              <div key={item.title} className="border border-white/10 bg-white/[0.05] p-4 shadow-sm">
                <ShieldCheck className="size-5 text-teal-200" />
                <h3 className="mt-4 text-base font-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#08111f] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-amber-200">
              How It Works
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">
              From customer message to owner-ready action.
            </h2>
          </div>

          <div className="mt-8 grid gap-3 lg:grid-cols-5">
            {[
              {
                title: "Receive",
                body: "WhatsApp sends text or voice into the webhook.",
                icon: Headphones
              },
              {
                title: "Understand",
                body: "Hermes detects intent, language, orders, and complaints.",
                icon: Workflow
              },
              {
                title: "Remember",
                body: "Customer history and preferences are saved in PostgreSQL.",
                icon: Database
              },
              {
                title: "Reply",
                body: "OpenAI creates a short WhatsApp-style response.",
                icon: MessageCircle
              },
              {
                title: "Update",
                body: "Telegram tells the owner about orders and escalations.",
                icon: Send
              }
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative border border-white/10 bg-white/[0.045] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-teal-300 text-[#07101d]">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-black">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{step.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
