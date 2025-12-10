import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ComplianceData {
  name: string;
  value: number;
  color: string;
}

interface ComplianceDonutProps {
  data: ComplianceData[];
  title?: string;
  centerLabel?: string;
  centerValue?: string;
}

export function ComplianceDonut({
  data,
  title = "Compliance Status",
  centerLabel,
  centerValue,
}: ComplianceDonutProps) {
  return (
    <Card data-testid="card-compliance-donut">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 md:h-80 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => (
                  <span style={{ color: "hsl(var(--foreground))" }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
          {centerLabel && centerValue && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold" data-testid="text-center-value">
                {centerValue}
              </span>
              <span className="text-sm text-muted-foreground">{centerLabel}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
