import { MetricCard } from "../MetricCard";
import { Shield, Lock, Activity, AlertTriangle } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        label="Overall Score"
        value="78%"
        trend={5}
        riskLevel="medium"
        icon={<Shield className="h-6 w-6" />}
      />
      <MetricCard
        label="Controls Passed"
        value="45/58"
        trend={-2}
        riskLevel="low"
        icon={<Lock className="h-6 w-6" />}
      />
      <MetricCard
        label="Critical Issues"
        value={3}
        riskLevel="critical"
        icon={<AlertTriangle className="h-6 w-6" />}
      />
      <MetricCard
        label="Assessments"
        value={12}
        trend={8}
        riskLevel="minimal"
        icon={<Activity className="h-6 w-6" />}
      />
    </div>
  );
}
