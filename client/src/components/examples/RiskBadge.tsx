import { RiskBadge } from "../RiskBadge";

export default function RiskBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <RiskBadge level="critical" />
      <RiskBadge level="high" />
      <RiskBadge level="medium" />
      <RiskBadge level="low" />
      <RiskBadge level="minimal" />
    </div>
  );
}
