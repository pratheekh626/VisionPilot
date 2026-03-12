import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-cyan-300 text-slate-950 shadow-[0_0_40px_rgba(103,232,249,0.22)] hover:translate-y-[-2px] hover:bg-cyan-200",
        secondary:
          "border border-white/15 bg-white/8 text-white backdrop-blur-xl hover:border-cyan-300/40 hover:bg-white/12 dark:border-white/12 dark:bg-white/6",
        ghost:
          "bg-transparent text-white/82 hover:bg-white/8 dark:text-white/82",
        outline:
          "border border-cyan-300/35 bg-transparent text-cyan-100 hover:bg-cyan-300/10",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonStyles({ variant, size, className }))} {...props} />;
}

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[32px] border border-white/10 bg-slate-950/72 text-white shadow-[0_30px_80px_rgba(3,7,18,0.4)] backdrop-blur-2xl",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-100",
        className,
      )}
      {...props}
    />
  );
}

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-2xl border border-white/12 bg-white/6 px-4 text-sm text-white shadow-sm outline-none transition placeholder:text-white/35 focus:border-cyan-300/40",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-[120px] w-full rounded-[24px] border border-white/12 bg-white/6 px-4 py-3 text-sm text-white shadow-sm outline-none transition placeholder:text-white/35 focus:border-cyan-300/40",
        className,
      )}
      {...props}
    />
  );
}
