import { SecurityPostureChart } from "../SecurityPostureChart";

// todo: remove mock functionality
const mockData = [
  { name: "Asset Mgmt", score: 85, fullMark: 100 },
  { name: "Access Control", score: 72, fullMark: 100 },
  { name: "Data Protection", score: 68, fullMark: 100 },
  { name: "Network Security", score: 78, fullMark: 100 },
  { name: "Incident Response", score: 55, fullMark: 100 },
  { name: "Vulnerability Mgmt", score: 82, fullMark: 100 },
];

export default function SecurityPostureChartExample() {
  return (
    <div className="p-4 max-w-2xl">
      <SecurityPostureChart data={mockData} />
    </div>
  );
}
