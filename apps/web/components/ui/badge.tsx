import { cn } from "@/lib/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center gap-1 font-medium rounded-full transition-colors",
  {
    variants: {
      variant: {
        default: "bg-white/8 text-slate-300 border border-white/10",
        primary: "bg-primary-500/15 text-primary-300 border border-primary-500/20",
        success: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20",
        warning: "bg-amber-500/15 text-amber-300 border border-amber-500/20",
        error: "bg-red-500/15 text-red-300 border border-red-500/20",
        cyan: "bg-cyan-500/15 text-cyan-300 border border-cyan-500/20",
        purple: "bg-purple-500/15 text-purple-300 border border-purple-500/20",
      },
      size: {
        sm: "text-xs px-2 py-0.5",
        md: "text-xs px-3 py-1",
        lg: "text-sm px-4 py-1.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size, className }))} {...props} />
  );
}

interface SkillBadgeProps {
  skill: string;
  proficiency?: number;
  verified?: boolean;
  size?: "sm" | "md";
}

export function SkillBadge({ skill, proficiency, verified, size = "md" }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors",
        "bg-primary-500/10 text-primary-300 border-primary-500/20 hover:bg-primary-500/20",
        size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1"
      )}
    >
      {verified && <span className="text-emerald-400">✓</span>}
      {skill}
      {proficiency !== undefined && (
        <span className="text-primary-400/70">{proficiency}%</span>
      )}
    </span>
  );
}
