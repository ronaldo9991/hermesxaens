import Link from "next/link";
import {
  AlertTriangle,
  BellRing,
  BrainCircuit,
  ClipboardList,
  Database,
  MessageSquareText,
  Mic,
  Radio,
  Route,
  Send,
  Timer,
  UsersRound,
  Zap
} from "lucide-react";
import { MessageType } from "@prisma/client";
import { AppShell } from "@/components/app-shell";
import { Panel } from "@/components/panel";
import { StatCard } from "@/components/stat-card";
import { StatusPill } from "@/components/status-pill";
import { prisma } from "@/lib/db/prisma";
import { formatDateTime } from "@/utils/format";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const since = new Date();
  since.setHours(0, 0, 0, 0);

  const [
    customerCount,
    orderCount,
    messageCount,
    complaintCount,
    textCount,
    voiceCount,
    recentMessages,
    recentOrders
  ] = await Promise.all([
      prisma.customer.count(),
      prisma.order.count(),
      prisma.message.count({
        where: {
          createdAt: {
            gte: since
          }
        }
      }),
      prisma.memory.count({
        where: {
          key: "last_complaint"
        }
      }),
      prisma.message.count({
        where: {
          type: MessageType.TEXT,
          createdAt: {
            gte: since
          }
        }
      }),
      prisma.message.count({
        where: {
          type: MessageType.VOICE,
          createdAt: {
            gte: since
          }
        }
      }),
      prisma.message.findMany({
        include: {
          customer: true
        },
        orderBy: {
          createdAt: "desc"
        },
        take: 8
      }),
      prisma.order.findMany({
        include: {
          customer: true
        },
        orderBy: {
          createdAt: "desc"
        },
        take: 6
      })
    ]);

  return (
    <AppShell title="Hermes Control Room">
      <section className="command-surface scanline overflow-hidden rounded-lg border border-slate-800 p-4 text-white shadow-panel sm:p-5">
        <div className="grid gap-5 lg:grid-cols-[1fr_23rem]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex min-h-8 items-center gap-2 rounded-lg border border-teal-300/30 bg-white/10 px-3 text-xs font-black uppercase tracking-[0.18em] text-teal-100">
                <Zap className="size-4" />
                Live Agent Mesh
              </span>
              <span className="inline-flex min-h-8 items-center rounded-lg border border-emerald-300/30 bg-emerald-300/10 px-3 text-xs font-black uppercase tracking-[0.18em] text-emerald-100">
                Online
              </span>
            </div>
            <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-normal sm:text-5xl">
              WhatsApp, voice, memory, and owner alerts in one operating view.
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                {
                  name: "Receptionist",
                  value: "Identity + memory",
                  icon: BrainCircuit
                },
                {
                  name: "Order Flow",
                  value: "Extract + confirm",
                  icon: Route
                },
                {
                  name: "Escalations",
                  value: "Telegram aware",
                  icon: BellRing
                }
              ].map((agent) => {
                const Icon = agent.icon;
                return (
                <div key={agent.name} className="border border-white/10 bg-white/[0.06] p-3">
                  <Icon className="size-5 text-teal-200" />
                  <p className="mt-3 text-sm font-black">{agent.name}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-300">{agent.value}</p>
                </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3">
            <div className="border border-white/10 bg-white/[0.06] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-300">
                  Today Signal
                </span>
                <Timer className="size-5 text-amber-200" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-3xl font-black">{textCount}</p>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Text
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-black">{voiceCount}</p>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Voice
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-teal-300/20 bg-teal-300/10 p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-teal-300 text-[#07101d]">
                  <Mic className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-black">Voice lane armed</p>
                  <p className="text-xs font-semibold text-teal-100">
                    Transcribe, reason, speak back
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Customers" value={customerCount} icon={UsersRound} tone="teal" />
        <StatCard label="Orders" value={orderCount} icon={ClipboardList} tone="amber" />
        <StatCard label="Handled Today" value={messageCount} icon={MessageSquareText} tone="slate" />
        <StatCard label="Complaints" value={complaintCount} icon={AlertTriangle} tone="rose" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Panel
          title="AI Activity Stream"
          action={
            <Link href="/messages" className="text-xs font-black uppercase tracking-[0.14em] text-teal-200">
              View all
            </Link>
          }
        >
          <div className="divide-y divide-white/10">
            {recentMessages.map((message) => (
              <div
                key={message.id}
                className="py-3 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-black">
                    <Radio className="size-4 text-teal-300" />
                    {message.customer.phone}
                  </div>
                  <StatusPill value={message.role} />
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-300">
                  {message.transcript ?? message.content}
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-500">
                  {formatDateTime(message.createdAt)}
                </p>
              </div>
            ))}
            {recentMessages.length === 0 ? (
              <p className="text-sm text-slate-500">No AI activity yet.</p>
            ) : null}
          </div>
        </Panel>

        <Panel
          title="Order Radar"
          action={
            <Link href="/orders" className="text-xs font-black uppercase tracking-[0.14em] text-teal-200">
              View all
            </Link>
          }
        >
          <div className="divide-y divide-white/10">
            {recentOrders.map((order) => (
              <div key={order.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-black">{order.customer.phone}</div>
                  <StatusPill value={order.status} />
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-slate-300">
                  {JSON.stringify(order.items)}
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-500">
                  {formatDateTime(order.createdAt)}
                </p>
              </div>
            ))}
            {recentOrders.length === 0 ? (
              <p className="text-sm text-slate-500">No orders captured yet.</p>
            ) : null}
          </div>
        </Panel>
      </div>

      <section className="mt-5 rounded-lg border border-white/10 bg-white/[0.045] p-4 shadow-panel">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-amber-200">
              How It Works
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-normal text-white sm:text-4xl">
              Hermes turns every customer ping into a tracked business action.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              The webhook receives WhatsApp messages, agents understand the customer, OpenAI creates the response, PostgreSQL stores memory, and Telegram keeps the owner in the loop.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                title: "1. Receive",
                body: "Text and voice notes enter through the WhatsApp Cloud API webhook.",
                icon: MessageSquareText
              },
              {
                title: "2. Orchestrate",
                body: "Receptionist, intent, order, complaint, reply, and memory agents coordinate.",
                icon: BrainCircuit
              },
              {
                title: "3. Remember",
                body: "Customer preferences, messages, and order history are saved in PostgreSQL.",
                icon: Database
              },
              {
                title: "4. Respond",
                body: "Hermes replies on WhatsApp and sends important updates to Telegram.",
                icon: Send
              }
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="border border-white/10 bg-[#050914]/70 p-4">
                  <Icon className="size-5 text-teal-200" />
                  <h3 className="mt-4 text-base font-black text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{step.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
