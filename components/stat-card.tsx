import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

const tones = {
  teal: "border-teal-300/30 bg-teal-300/12 text-teal-200",
  amber: "border-amber-300/30 bg-amber-300/12 text-amber-200",
  rose: "border-rose-300/30 bg-rose-300/12 text-rose-200",
  slate: "border-slate-300/20 bg-slate-300/10 text-slate-200"
};

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "slate"
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: keyof typeof tones;
}) {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-normal text-white">{value}</p>
        </div>
        <span className={cn("grid size-11 place-items-center rounded-lg border", tones[tone])}>
          <Icon className="size-5" />
        </span>
      </div>
    </div>
  );
}
