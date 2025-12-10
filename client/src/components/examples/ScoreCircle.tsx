import { ScoreCircle } from "../ScoreCircle";

export default function ScoreCircleExample() {
  return (
    <div className="p-8 flex flex-wrap gap-8 items-center">
      <ScoreCircle score={78} riskLevel="medium" size="lg" label="Overall Score" />
      <ScoreCircle score={92} riskLevel="low" size="md" label="Access Control" />
      <ScoreCircle score={45} riskLevel="high" size="sm" label="Incident Resp" />
    </div>
  );
}
