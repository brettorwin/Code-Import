import { AssessmentHistoryTable, type AssessmentRecord } from "@/components/AssessmentHistoryTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Loader2, ClipboardList } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import type { Assessment, ControlFramework } from "@shared/schema";
import type { RiskLevel } from "@/components/RiskBadge";

export default function HistoryPage() {
  const { toast } = useToast();

  const { data: assessments, isLoading } = useQuery<Assessment[]>({
    queryKey: ["/api/assessments"],
  });

  const { data: frameworks } = useQuery<ControlFramework[]>({
    queryKey: ["/api/frameworks"],
  });

  const getFrameworkName = (id: string) => {
    const framework = frameworks?.find(f => f.id === id);
    return framework ? `${framework.name} ${framework.version}` : "Unknown";
  };

  const records: AssessmentRecord[] = (assessments || []).map(a => ({
    id: a.id,
    date: new Date(a.createdAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    framework: getFrameworkName(a.frameworkId),
    score: a.overallScore || 0,
    riskLevel: (a.riskLevel || "medium") as RiskLevel,
    status: a.status as "completed" | "in-progress" | "draft",
  }));

  const handleView = (id: string) => {
    toast({
      title: "View Assessment",
      description: `Viewing assessment details`,
    });
  };

  const handleCompare = (id: string) => {
    toast({
      title: "Compare Assessment",
      description: `Premium feature - Upgrade to compare assessments`,
    });
  };

  const handleExport = (id: string) => {
    toast({
      title: "Export Assessment",
      description: `Premium feature - Upgrade to export PDF reports`,
    });
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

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

        {records.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <ClipboardList className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">No Assessments Yet</h2>
              <p className="text-muted-foreground mb-6">
                Complete your first security assessment to start tracking your progress.
              </p>
              <Link href="/">
                <Button data-testid="button-start-first-assessment-history">
                  <Plus className="h-4 w-4 mr-2" />
                  Start Your First Assessment
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <AssessmentHistoryTable
            records={records}
            onView={handleView}
            onCompare={handleCompare}
            onExport={handleExport}
          />
        )}
      </div>
    </div>
  );
}
