import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { RiskBadge, type RiskLevel } from "./RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, GitCompare, Download, ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface AssessmentRecord {
  id: string;
  date: string;
  framework: string;
  score: number;
  riskLevel: RiskLevel;
  status: "completed" | "in-progress" | "draft";
}

interface AssessmentHistoryTableProps {
  records: AssessmentRecord[];
  onView?: (id: string) => void;
  onCompare?: (id: string) => void;
  onExport?: (id: string) => void;
}

const statusConfig = {
  completed: { label: "Completed", variant: "default" as const },
  "in-progress": { label: "In Progress", variant: "secondary" as const },
  draft: { label: "Draft", variant: "outline" as const },
};

export function AssessmentHistoryTable({
  records,
  onView,
  onCompare,
  onExport,
}: AssessmentHistoryTableProps) {
  return (
    <Card data-testid="card-assessment-history">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Assessment History</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer">
                <div className="flex items-center gap-1">
                  Date
                  <ArrowUpDown className="h-4 w-4" />
                </div>
              </TableHead>
              <TableHead>Framework</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Risk Level</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => (
              <TableRow key={record.id} data-testid={`row-assessment-${record.id}`}>
                <TableCell className="font-medium">{record.date}</TableCell>
                <TableCell>
                  <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                    {record.framework}
                  </code>
                </TableCell>
                <TableCell className="font-semibold">{record.score}%</TableCell>
                <TableCell>
                  <RiskBadge level={record.riskLevel} />
                </TableCell>
                <TableCell>
                  <Badge variant={statusConfig[record.status].variant}>
                    {statusConfig[record.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView?.(record.id)}
                      data-testid={`button-view-${record.id}`}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onCompare?.(record.id)}
                      data-testid={`button-compare-${record.id}`}
                    >
                      <GitCompare className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onExport?.(record.id)}
                      data-testid={`button-export-${record.id}`}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
