import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium leading-none whitespace-nowrap",
  {
    variants: {
      tone: {
        brand: "bg-brand-bg text-brand-soft border border-brand-border",
        ok: "bg-ok-bg text-ok-soft border border-ok/25",
        warn: "bg-warn-bg text-warn-soft border border-warn/25",
        bad: "bg-bad-bg text-bad-soft border border-bad/25",
        neutral:
          "bg-bg-raised text-ink-muted border border-line",
        accent:
          "bg-accent/15 text-accent border border-accent/25",
      },
      size: {
        sm: "h-5 text-[10px] px-1.5",
        md: "h-6 px-2 text-[11px]",
      },
    },
    defaultVariants: { tone: "neutral", size: "md" },
  }
);

export function Badge({ className, tone, size, ...props }) {
  return <span className={cn(badgeVariants({ tone, size }), className)} {...props} />;
}
