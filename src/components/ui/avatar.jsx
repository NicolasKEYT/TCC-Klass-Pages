import { initials, cn } from "@/lib/utils";

export function Avatar({ name, size = "md", bg, className }) {
  const sizeMap = {
    xs: "w-6 h-6 text-[10px]",
    sm: "w-8 h-8 text-xs",
    md: "w-9 h-9 text-xs",
    lg: "w-11 h-11 text-sm",
    xl: "w-16 h-16 text-base",
  };

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full font-semibold text-white shrink-0 select-none",
        sizeMap[size],
        className
      )}
      style={{ background: bg || "#3B82F6" }}
      aria-label={name}
    >
      {initials(name)}
    </div>
  );
}
