import { cn } from "@/lib/utils";

export function PageHeader({ title, subtitle, actions, back, className }) {
  return (
    <div className={cn("flex flex-col gap-1 mb-6 md:flex-row md:items-start md:justify-between md:gap-4", className)}>
      <div>
        {back}
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mt-0.5">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-ink-muted mt-1">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
