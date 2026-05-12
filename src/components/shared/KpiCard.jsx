import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  blue: {
    bg: "bg-[#155DFC]",
    text: "text-white",
    sub: "text-white/85",
    icon: "bg-white/15 text-white",
  },
  orange: {
    bg: "bg-[#F59E0B]",
    text: "text-white",
    sub: "text-white/85",
    icon: "bg-white/15 text-white",
  },
  green: {
    bg: "bg-[#10B981]",
    text: "text-white",
    sub: "text-white/85",
    icon: "bg-white/15 text-white",
  },
  purple: {
    bg: "bg-[#8B5CF6]",
    text: "text-white",
    sub: "text-white/85",
    icon: "bg-white/15 text-white",
  },
  ghost: {
    bg: "bg-bg-surface/80 border border-line",
    text: "text-ink",
    sub: "text-ink-muted",
    icon: "bg-bg-raised text-ink-muted",
  },
};

export function KpiCard({
  label,
  value,
  delta,
  deltaLabel,
  trend = "up",
  icon: Icon,
  variant = "ghost",
  className,
}) {
  const v = variants[variant];
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown;
  return (
    <div className={cn("rounded-lg p-4 flex flex-col gap-2.5", v.bg, className)}>
      <div className="flex items-start justify-between gap-3">
        {Icon && (
          <div className={cn("p-2 rounded-md", v.icon)}>
            <Icon size={16} strokeWidth={2} />
          </div>
        )}
        {delta != null && (
          <div className={cn("flex items-center gap-1 text-xs font-medium", v.sub)}>
            <TrendIcon size={12} />
            <span>{delta}%</span>
          </div>
        )}
      </div>
      <div>
        <div className={cn("text-xs font-medium mb-1", v.sub)}>{label}</div>
        <div className={cn("text-3xl font-bold tracking-tight", v.text)}>{value}</div>
      </div>
      {deltaLabel && (
        <div className={cn("flex items-center gap-1 text-xs", v.sub)}>
          <TrendIcon size={12} />
          <span>{deltaLabel}</span>
        </div>
      )}
    </div>
  );
}
