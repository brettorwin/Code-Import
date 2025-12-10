import { cn } from "@/lib/utils";
import type { RiskLevel } from "./RiskBadge";

const riskColors: Record<RiskLevel, string> = {
  critical: "text-red-500",
  high: "text-orange-500",
  medium: "text-yellow-500",
  low: "text-green-500",
  minimal: "text-blue-500",
};

const riskStroke: Record<RiskLevel, string> = {
  critical: "stroke-red-500",
  high: "stroke-orange-500",
  medium: "stroke-yellow-500",
  low: "stroke-green-500",
  minimal: "stroke-blue-500",
};

interface ScoreCircleProps {
  score: number;
  riskLevel: RiskLevel;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizes = {
  sm: { container: "w-24 h-24", text: "text-2xl", label: "text-xs", strokeWidth: 6 },
  md: { container: "w-36 h-36", text: "text-4xl", label: "text-sm", strokeWidth: 8 },
  lg: { container: "w-48 h-48", text: "text-6xl", label: "text-base", strokeWidth: 10 },
};

export function ScoreCircle({ score, riskLevel, size = "md", label }: ScoreCircleProps) {
  const sizeConfig = sizes[size];
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div
      className={cn("relative", sizeConfig.container)}
      data-testid="score-circle"
    >
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={sizeConfig.strokeWidth}
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          className={riskStroke[riskLevel]}
          strokeWidth={sizeConfig.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.5s ease-in-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn("font-bold", sizeConfig.text, riskColors[riskLevel])}
          data-testid="text-score-value"
        >
          {score}%
        </span>
        {label && (
          <span className={cn("text-muted-foreground", sizeConfig.label)}>
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
