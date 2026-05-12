import { cn } from "@/lib/utils";

export function Progress({ value = 0, tone = "brand", className, showValue = false }) {
  const safe = Math.max(0, Math.min(100, value));
  const toneClass = {
    brand: "bg-brand",
    ok: "bg-ok-soft",
    warn: "bg-warn",
    bad: "bg-bad",
  }[tone];

  return (
    <div className={cn("w-full", className)}>
      <div className="progress-track">
        <div
          className={cn("progress-fill", toneClass)}
          style={{ width: `${safe}%` }}
        />
      </div>
      {showValue && (
        <div className="mt-1 text-right text-[11px] text-ink-muted">{safe}%</div>
      )}
    </div>
  );
}
