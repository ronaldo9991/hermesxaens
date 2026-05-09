import { cn } from "@/utils/cn";

const toneMap = {
  DRAFT: "border-amber-300/30 bg-amber-300/12 text-amber-200",
  CONFIRMED: "border-teal-300/30 bg-teal-300/12 text-teal-200",
  FULFILLED: "border-emerald-300/30 bg-emerald-300/12 text-emerald-200",
  CANCELLED: "border-rose-300/30 bg-rose-300/12 text-rose-200",
  CUSTOMER: "border-slate-300/20 bg-slate-300/10 text-slate-200",
  ASSISTANT: "border-teal-300/30 bg-teal-300/12 text-teal-200",
  SYSTEM: "border-amber-300/30 bg-amber-300/12 text-amber-200",
  OWNER: "border-rose-300/30 bg-rose-300/12 text-rose-200"
};

export function StatusPill({ value }: { value: keyof typeof toneMap | string }) {
  const tone = toneMap[value as keyof typeof toneMap] ?? "border-slate-300/20 bg-slate-300/10 text-slate-200";

  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-lg border px-2.5 text-xs font-black uppercase tracking-[0.12em]",
        tone
      )}
    >
      {value}
    </span>
  );
}
