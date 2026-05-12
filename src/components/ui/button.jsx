import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded font-medium transition-all disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white hover:bg-brand-hover shadow-sm",
        accent:
          "bg-accent text-white hover:bg-accent-hover shadow-sm",
        outline:
          "border border-line bg-bg-surface/60 text-ink hover:bg-bg-raised hover:border-line-strong",
        ghost: "text-ink-muted hover:text-ink hover:bg-bg-surface/80",
        soft:
          "bg-brand-bg text-brand-soft border border-brand-border hover:bg-brand/15",
        danger:
          "bg-bad/15 text-bad-soft border border-bad/30 hover:bg-bad/20",
        link: "text-brand-soft hover:text-brand underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-4 text-sm",
        lg: "h-11 px-6 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export const Button = forwardRef(function Button(
  { className, variant, size, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
});
