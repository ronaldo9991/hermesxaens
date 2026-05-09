import Link from "next/link";
import {
  Bot,
  ClipboardList,
  Home,
  LayoutDashboard,
  MessageSquareText,
  UsersRound
} from "lucide-react";
import type { ReactNode } from "react";

const navItems = [
  {
    href: "/",
    label: "Home",
    icon: Home
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard
  },
  {
    href: "/customers",
    label: "Customers",
    icon: UsersRound
  },
  {
    href: "/orders",
    label: "Orders",
    icon: ClipboardList
  },
  {
    href: "/messages",
    label: "Messages",
    icon: MessageSquareText
  }
];

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <main className="signal-grid min-h-screen bg-[#050914] px-4 py-5 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl gap-5">
        <aside className="scanline sticky top-5 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#07101d]/90 p-4 text-white shadow-panel lg:flex">
          <Link href="/" className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="grid size-10 place-items-center rounded-lg border border-teal-300/40 bg-white/10 text-teal-200">
              <Bot className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-teal-100">
                Hermes
              </span>
              <span className="block text-lg font-black">X AENS</span>
            </span>
          </Link>

          <nav className="mt-5 grid gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-teal-100"
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-lg border border-teal-300/20 bg-white/[0.08] p-3">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              System
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm font-bold text-teal-200">
              <span className="size-2 rounded-full bg-emerald-500" />
              Autonomous
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-4/5 rounded-full bg-teal-300" />
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="mb-5 flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.06] p-4 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                Hermes X AENS Operating System
              </p>
              <h1 className="mt-1 text-2xl font-black tracking-normal text-white sm:text-3xl">{title}</h1>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-bold text-slate-100 shadow-sm lg:hidden"
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </header>

          {children}
        </section>
      </div>
    </main>
  );
}
