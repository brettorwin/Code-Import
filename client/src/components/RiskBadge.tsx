import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type RiskLevel = "critical" | "high" | "medium" | "low" | "minimal";

const riskConfig: Record<RiskLevel, { label: string; className: string }> = {
  critical: {
    label: "Critical",
    className: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30",
  },
  high: {
    label: "High",
    className: "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/30",
  },
  medium: {
    label: "Medium",
    className: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
  },
  low: {
    label: "Low",
    className: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30",
  },
  minimal: {
    label: "Minimal",
    className: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
  },
};

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
}

export function RiskBadge({ level, className }: RiskBadgeProps) {
  const config = riskConfig[level];
  return (
    <Badge
      variant="outline"
      className={cn(config.className, className)}
      data-testid={`badge-risk-${level}`}
    >
      {config.label}
    </Badge>
  );
}
