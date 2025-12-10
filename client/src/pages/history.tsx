import { AssessmentHistoryTable, type AssessmentRecord } from "@/components/AssessmentHistoryTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const mockRecords: AssessmentRecord[] = [
  { id: "1", date: "Dec 10, 2025", framework: "CIS v8", score: 78, riskLevel: "medium", status: "completed" },
  { id: "2", date: "Nov 15, 2025", framework: "CIS v8", score: 72, riskLevel: "medium", status: "completed" },
  { id: "3", date: "Oct 20, 2025", framework: "CIS v8", score: 65, riskLevel: "high", status: "completed" },
  { id: "4", date: "Sep 5, 2025", framework: "CIS v8", score: 58, riskLevel: "high", status: "completed" },
  { id: "5", date: "Dec 8, 2025", framework: "NIST CSF", score: 45, riskLevel: "high", status: "in-progress" },
  { id: "6", date: "Dec 9, 2025", framework: "ISO 27001", score: 0, riskLevel: "critical", status: "draft" },
];

export default function HistoryPage() {
  const { toast } = useToast();

  const handleView = (id: string) => {
    toast({
      title: "View Assessment",
      description: `Viewing assessment ${id}`,
    });
  };

  const handleCompare = (id: string) => {
    toast({
      title: "Compare Assessment",
      description: `Comparing assessment ${id}`,
    });
  };

  const handleExport = (id: string) => {
    toast({
      title: "Export Assessment",
      description: `Exporting assessment ${id} to PDF`,
    });
  };

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Assessment History</h1>
            <p className="text-muted-foreground">
              Track your security posture over time
            </p>
          </div>
          <Link href="/">
            <Button data-testid="button-new-assessment">
              <Plus className="h-4 w-4 mr-2" />
              New Assessment
            </Button>
          </Link>
        </div>

        <AssessmentHistoryTable
          records={mockRecords}
          onView={handleView}
          onCompare={handleCompare}
          onExport={handleExport}
        />
      </div>
    </div>
  );
}
