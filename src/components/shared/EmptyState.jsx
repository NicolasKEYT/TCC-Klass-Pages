import { cn } from "@/lib/utils";

export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-12 px-6",
        className
      )}
    >
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-bg-raised flex items-center justify-center text-ink-faint mb-4">
          <Icon size={20} />
        </div>
      )}
      <p className="text-sm text-ink-muted">{title}</p>
      {description && (
        <p className="text-xs text-ink-dim mt-1 max-w-xs">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
