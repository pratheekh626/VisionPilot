import { cn } from "@/lib/utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "elevated" | "bordered";
  padding?: "none" | "sm" | "md" | "lg";
}

export function Card({
  className,
  variant = "default",
  padding = "md",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-200",
        {
          "bg-white/4 border border-white/8 hover:border-white/14": variant === "default",
          "glass": variant === "glass",
          "bg-surface-card border border-white/6 shadow-xl shadow-black/20": variant === "elevated",
          "bg-transparent border border-white/10": variant === "bordered",
          "p-0": padding === "none",
          "p-4": padding === "sm",
          "p-6": padding === "md",
          "p-8": padding === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: { value: number; label: string };
  color?: "indigo" | "cyan" | "green" | "amber" | "red";
  className?: string;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = "indigo",
  className,
}: MetricCardProps) {
  const colorMap = {
    indigo: {
      icon: "bg-primary-500/15 text-primary-400",
      value: "text-primary-300",
      badge: "bg-primary-500/15 text-primary-400",
    },
    cyan: {
      icon: "bg-cyan-500/15 text-cyan-400",
      value: "text-cyan-300",
      badge: "bg-cyan-500/15 text-cyan-400",
    },
    green: {
      icon: "bg-emerald-500/15 text-emerald-400",
      value: "text-emerald-300",
      badge: "bg-emerald-500/15 text-emerald-400",
    },
    amber: {
      icon: "bg-amber-500/15 text-amber-400",
      value: "text-amber-300",
      badge: "bg-amber-500/15 text-amber-400",
    },
    red: {
      icon: "bg-red-500/15 text-red-400",
      value: "text-red-300",
      badge: "bg-red-500/15 text-red-400",
    },
  };

  const c = colorMap[color];

  return (
    <Card
      className={cn(
        "flex flex-col gap-3 hover:scale-[1.01] cursor-default",
        className
      )}
    >
      <div className="flex items-center justify-between">
        {icon && (
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-xl", c.icon)}>
            {icon}
          </div>
        )}
        {trend && (
          <span className={cn("text-xs font-medium px-2 py-1 rounded-full", c.badge)}>
            {trend.value > 0 ? "+" : ""}{trend.value}% {trend.label}
          </span>
        )}
      </div>
      <div>
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <p className={cn("text-3xl font-bold mt-1", c.value)}>{value}</p>
        {subtitle && <p className="text-slate-500 text-xs mt-1">{subtitle}</p>}
      </div>
    </Card>
  );
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({ icon, title, description, className }: FeatureCardProps) {
  return (
    <Card
      className={cn(
        "group hover:border-primary-500/30 hover:bg-primary-500/5 cursor-default",
        className
      )}
    >
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-primary-300 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </Card>
  );
}
