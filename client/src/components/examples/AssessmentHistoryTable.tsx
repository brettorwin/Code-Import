import { AssessmentHistoryTable, type AssessmentRecord } from "../AssessmentHistoryTable";

// todo: remove mock functionality
const mockRecords: AssessmentRecord[] = [
  { id: "1", date: "Dec 10, 2025", framework: "CIS v8", score: 78, riskLevel: "medium", status: "completed" },
  { id: "2", date: "Nov 15, 2025", framework: "CIS v8", score: 72, riskLevel: "medium", status: "completed" },
  { id: "3", date: "Oct 20, 2025", framework: "CIS v8", score: 65, riskLevel: "high", status: "completed" },
  { id: "4", date: "Dec 8, 2025", framework: "NIST CSF", score: 45, riskLevel: "high", status: "in-progress" },
];

export default function AssessmentHistoryTableExample() {
  return (
    <div className="p-4">
      <AssessmentHistoryTable
        records={mockRecords}
        onView={(id) => console.log("View", id)}
        onCompare={(id) => console.log("Compare", id)}
        onExport={(id) => console.log("Export", id)}
      />
    </div>
  );
}
