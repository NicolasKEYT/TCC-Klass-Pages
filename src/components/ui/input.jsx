import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef(function Input(
  { className, type = "text", ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-10 w-full rounded border border-line bg-bg-surface/60 px-3 py-2 text-sm",
        "placeholder:text-ink-faint",
        "transition-colors",
        "hover:border-line-strong",
        "focus:border-brand focus:bg-bg-surface focus:outline-none focus:ring-2 focus:ring-brand/25",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
});

export const Textarea = forwardRef(function Textarea(
  { className, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[88px] w-full rounded border border-line bg-bg-surface/60 px-3 py-2 text-sm",
        "placeholder:text-ink-faint",
        "transition-colors resize-none",
        "hover:border-line-strong",
        "focus:border-brand focus:bg-bg-surface focus:outline-none focus:ring-2 focus:ring-brand/25",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
});
