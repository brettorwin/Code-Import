import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { RiskLevel } from "./RiskBadge";

const borderColors: Record<RiskLevel, string> = {
  critical: "border-l-red-500",
  high: "border-l-orange-500",
  medium: "border-l-yellow-500",
  low: "border-l-green-500",
  minimal: "border-l-blue-500",
};

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: number;
  riskLevel?: RiskLevel;
  icon?: React.ReactNode;
}

export function MetricCard({ label, value, trend, riskLevel, icon }: MetricCardProps) {
  const TrendIcon = trend === undefined ? null : trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
  const trendColor = trend === undefined ? "" : trend > 0 ? "text-green-600" : trend < 0 ? "text-red-600" : "text-muted-foreground";

  return (
    <Card
      className={cn(
        "border-l-4",
        riskLevel ? borderColors[riskLevel] : "border-l-primary"
      )}
      data-testid={`card-metric-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              {label}
            </p>
            <p className="text-3xl font-bold mt-1" data-testid="text-metric-value">
              {value}
            </p>
            {trend !== undefined && TrendIcon && (
              <div className={cn("flex items-center gap-1 mt-2", trendColor)}>
                <TrendIcon className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {Math.abs(trend)}%
                </span>
              </div>
            )}
          </div>
          {icon && (
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
