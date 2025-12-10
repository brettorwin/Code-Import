import { useState } from "react";
import { MetricCard } from "@/components/MetricCard";
import { SecurityPostureChart } from "@/components/SecurityPostureChart";
import { ComplianceDonut } from "@/components/ComplianceDonut";
import { ControlAccordion, type ControlCategory } from "@/components/ControlAccordion";
import { ScoreCircle } from "@/components/ScoreCircle";
import { RiskBadge } from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, AlertTriangle, Activity, Download, Lock as LockIcon } from "lucide-react";
import { PremiumPaywall } from "@/components/PremiumPaywall";

// todo: remove mock functionality
const postureData = [
  { name: "Asset Mgmt", score: 85, fullMark: 100 },
  { name: "Access Control", score: 72, fullMark: 100 },
  { name: "Data Protection", score: 68, fullMark: 100 },
  { name: "Network Security", score: 78, fullMark: 100 },
  { name: "Incident Response", score: 55, fullMark: 100 },
  { name: "Vulnerability Mgmt", score: 82, fullMark: 100 },
];

const complianceData = [
  { name: "Compliant", value: 45, color: "hsl(142 76% 36%)" },
  { name: "Partial", value: 8, color: "hsl(48 96% 53%)" },
  { name: "Non-Compliant", value: 5, color: "hsl(0 84% 60%)" },
];

const controlCategories: ControlCategory[] = [
  {
    id: "CIS-1",
    name: "Inventory and Control of Enterprise Assets",
    description: "Actively manage all enterprise assets to minimize unauthorized access.",
    score: 85,
    subControls: [
      { id: "1.1", name: "Establish hardware asset inventory", status: "pass" },
      { id: "1.2", name: "Address unauthorized assets", status: "pass" },
      { id: "1.3", name: "Utilize DHCP logging", status: "fail" },
      { id: "1.4", name: "Use automated discovery", status: "pass" },
    ],
  },
  {
    id: "CIS-2",
    name: "Inventory and Control of Software Assets",
    description: "Manage software to minimize security gaps.",
    score: 72,
    subControls: [
      { id: "2.1", name: "Establish software inventory", status: "pass" },
      { id: "2.2", name: "Ensure authorized software", status: "fail" },
      { id: "2.3", name: "Address unauthorized software", status: "fail" },
    ],
  },
  {
    id: "CIS-3",
    name: "Data Protection",
    description: "Develop processes to identify and classify data.",
    score: 55,
    subControls: [
      { id: "3.1", name: "Establish data management", status: "pass" },
      { id: "3.2", name: "Establish data inventory", status: "fail" },
      { id: "3.3", name: "Configure data access", status: "na" },
    ],
  },
];

export default function DashboardPage() {
  const [showPaywall, setShowPaywall] = useState(false);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Security Dashboard</h1>
            <p className="text-muted-foreground">
              Last assessment: December 10, 2025
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="outline"
              onClick={() => setShowPaywall(true)}
              data-testid="button-export-report"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Report
              <LockIcon className="h-3 w-3 ml-2 text-muted-foreground" />
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <ScoreCircle score={78} riskLevel="medium" size="lg" label="Overall Score" />
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <h2 className="text-2xl font-bold">Medium Risk</h2>
                  <RiskBadge level="medium" />
                </div>
                <p className="text-muted-foreground max-w-prose">
                  Your organization has a moderate security posture. Key areas requiring attention 
                  include incident response procedures and data protection measures. Focus on 
                  addressing the 5 non-compliant controls to improve your score.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SecurityPostureChart data={postureData} />
          <ComplianceDonut
            data={complianceData}
            centerLabel="Overall"
            centerValue="78%"
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Control Framework Details</CardTitle>
          </CardHeader>
          <CardContent>
            <ControlAccordion categories={controlCategories} />
          </CardContent>
        </Card>

        <Card className="border-dashed">
          <CardContent className="p-8 text-center">
            <LockIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Unlock Detailed Recommendations</h3>
            <p className="text-muted-foreground mb-4 max-w-md mx-auto">
              Get step-by-step remediation guidance, executive summary reports, 
              and framework comparisons with Premium.
            </p>
            <Button onClick={() => setShowPaywall(true)} data-testid="button-unlock-premium">
              Upgrade to Premium
            </Button>
          </CardContent>
        </Card>
      </div>

      <PremiumPaywall
        open={showPaywall}
        onOpenChange={setShowPaywall}
        onUpgrade={() => {
          console.log("Premium upgrade initiated");
          setShowPaywall(false);
        }}
      />
    </div>
  );
}
