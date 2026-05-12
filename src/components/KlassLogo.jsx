import { cn } from "@/lib/utils";

export function KlassLogo({ className, withText = true, subtitle }) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 40 40"
        className="w-9 h-9 shrink-0"
        aria-label="Klass logo"
      >
        <rect width="40" height="40" rx="8" fill="#FAFAFA" />
        <path d="M10 9h5v22h-5z" fill="#09090B" />
        <path
          d="M27.5 9L19 20l8.5 11h6L25 20l8.5-11z"
          fill="#09090B"
        />
      </svg>
      {withText && (
        <div className="flex flex-col leading-none">
          <span className="text-xl font-bold tracking-tight">Klass</span>
          {subtitle && (
            <span className="text-[10px] uppercase tracking-wider text-ink-muted mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
