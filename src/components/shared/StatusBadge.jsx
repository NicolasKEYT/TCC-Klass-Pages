import { Badge } from "@/components/ui/badge";
import { statusLabels } from "@/lib/mockData";

export function StatusBadge({ status, size = "md", className }) {
  const cfg = statusLabels[status];
  if (!cfg) {
    return (
      <Badge tone="neutral" size={size} className={className}>
        {status}
      </Badge>
    );
  }
  return (
    <Badge tone={cfg.tone} size={size} className={className}>
      {cfg.label}
    </Badge>
  );
}
