import { cn } from "@/lib/utils";

export function Separator({ orientation = "horizontal", className }) {
  return (
    <div
      className={cn(
        "bg-line",
        orientation === "horizontal" ? "h-px w-full" : "w-px h-full",
        className
      )}
    />
  );
}
