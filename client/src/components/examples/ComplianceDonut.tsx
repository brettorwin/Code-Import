import { ComplianceDonut } from "../ComplianceDonut";

// todo: remove mock functionality
const mockData = [
  { name: "Compliant", value: 45, color: "hsl(142 76% 36%)" },
  { name: "Partial", value: 8, color: "hsl(48 96% 53%)" },
  { name: "Non-Compliant", value: 5, color: "hsl(0 84% 60%)" },
];

export default function ComplianceDonutExample() {
  return (
    <div className="p-4 max-w-md">
      <ComplianceDonut
        data={mockData}
        centerLabel="Overall"
        centerValue="78%"
      />
    </div>
  );
}
