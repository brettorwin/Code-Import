import { useState } from "react";
import { MetricCard } from "@/components/MetricCard";
import { SecurityPostureChart } from "@/components/SecurityPostureChart";
import { ComplianceDonut } from "@/components/ComplianceDonut";
import { ControlAccordion, type ControlCategory } from "@/components/ControlAccordion";
import { ScoreCircle } from "@/components/ScoreCircle";
import { RiskBadge, type RiskLevel } from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, AlertTriangle, Activity, Download, Lock as LockIcon, Loader2 } from "lucide-react";
import { PremiumPaywall } from "@/components/PremiumPaywall";
import { useQuery } from "@tanstack/react-query";
import type { Assessment, ControlFramework, ControlCategory as DBCategory, Question, AssessmentResponse, QuestionOption } from "@shared/schema";
import { Link } from "wouter";

export default function DashboardPage() {
  const [showPaywall, setShowPaywall] = useState(false);

  const { data: assessments, isLoading: loadingAssessments } = useQuery<Assessment[]>({
    queryKey: ["/api/assessments"],
  });

  const { data: frameworks } = useQuery<ControlFramework[]>({
    queryKey: ["/api/frameworks"],
  });

  const latestAssessment = assessments?.find(a => a.status === "completed");
  const frameworkId = latestAssessment?.frameworkId || frameworks?.[0]?.id;

  const { data: categories } = useQuery<DBCategory[]>({
    queryKey: ["/api/frameworks", frameworkId, "categories"],
    enabled: !!frameworkId,
  });

  const { data: questions } = useQuery<Question[]>({
    queryKey: ["/api/frameworks", frameworkId, "questions"],
    enabled: !!frameworkId,
  });

  const { data: responses } = useQuery<AssessmentResponse[]>({
    queryKey: ["/api/assessments", latestAssessment?.id, "responses"],
    enabled: !!latestAssessment?.id,
  });

  if (loadingAssessments) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!latestAssessment) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="max-w-md text-center">
          <CardContent className="p-8">
            <Shield className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Assessments Yet</h2>
            <p className="text-muted-foreground mb-6">
              Complete your first security assessment to see your dashboard.
            </p>
            <Link href="/">
              <Button data-testid="button-start-first-assessment">Start Assessment</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const overallScore = latestAssessment.overallScore || 0;
  const riskLevel = (latestAssessment.riskLevel || "medium") as RiskLevel;

  const categoryScores: Record<string, { total: number; max: number }> = {};
  if (categories && questions && responses) {
    for (const cat of categories) {
      categoryScores[cat.id] = { total: 0, max: 0 };
    }

    for (const q of questions) {
      const opts = q.options as QuestionOption[];
      const maxScore = Math.max(...opts.map(o => o.score));
      if (categoryScores[q.categoryId]) {
        categoryScores[q.categoryId].max += maxScore;
      }

      const resp = responses.find(r => r.questionId === q.id);
      if (resp && categoryScores[q.categoryId]) {
        categoryScores[q.categoryId].total += resp.score || 0;
      }
    }
  }

  const postureData = (categories || []).map(cat => {
    const scores = categoryScores[cat.id] || { total: 0, max: 100 };
    const score = scores.max > 0 ? Math.round((scores.total / scores.max) * 100) : 0;
    return {
      name: cat.name.split(" ").slice(0, 2).join(" "),
      score,
      fullMark: 100,
    };
  });

  const passedCount = responses?.filter(r => (r.score || 0) > 50).length || 0;
  const totalQuestions = questions?.length || 0;

  const compliantCount = Math.round(totalQuestions * (overallScore / 100) * 0.8);
  const partialCount = Math.round(totalQuestions * 0.15);
  const nonCompliantCount = totalQuestions - compliantCount - partialCount;

  const complianceData = [
    { name: "Compliant", value: Math.max(0, compliantCount), color: "hsl(142 76% 36%)" },
    { name: "Partial", value: Math.max(0, partialCount), color: "hsl(48 96% 53%)" },
    { name: "Non-Compliant", value: Math.max(0, nonCompliantCount), color: "hsl(0 84% 60%)" },
  ];

  const controlCategoriesData: ControlCategory[] = (categories || []).map(cat => {
    const catQuestions = (questions || []).filter(q => q.categoryId === cat.id);
    const scores = categoryScores[cat.id] || { total: 0, max: 100 };
    const score = scores.max > 0 ? Math.round((scores.total / scores.max) * 100) : 0;

    return {
      id: cat.controlId,
      name: cat.name,
      description: cat.description || "",
      score,
      subControls: catQuestions.map(q => {
        const resp = responses?.find(r => r.questionId === q.id);
        const opts = q.options as QuestionOption[];
        const maxScore = Math.max(...opts.map(o => o.score));
        const respScore = resp?.score || 0;
        const status = respScore >= maxScore * 0.7 ? "pass" : respScore > 0 ? "fail" : "na";
        return {
          id: q.controlId || q.id.slice(0, 4),
          name: q.text.slice(0, 50) + (q.text.length > 50 ? "..." : ""),
          status: status as "pass" | "fail" | "na",
        };
      }),
    };
  });

  const completedAssessments = assessments?.filter(a => a.status === "completed").length || 0;
  const criticalIssues = responses?.filter(r => (r.score || 0) === 0).length || 0;

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Security Dashboard</h1>
            <p className="text-muted-foreground">
              Last assessment: {new Date(latestAssessment.updatedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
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
              <ScoreCircle score={overallScore} riskLevel={riskLevel} size="lg" label="Overall Score" />
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <h2 className="text-2xl font-bold capitalize">{riskLevel} Risk</h2>
                  <RiskBadge level={riskLevel} />
                </div>
                <p className="text-muted-foreground max-w-prose">
                  {overallScore >= 80
                    ? "Your organization has a strong security posture. Continue maintaining your security controls and consider addressing any remaining gaps."
                    : overallScore >= 60
                    ? "Your organization has a moderate security posture. Focus on addressing the identified gaps to improve your overall score."
                    : "Your organization has significant security gaps. Prioritize addressing critical controls to improve your security posture."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Overall Score"
            value={`${overallScore}%`}
            riskLevel={riskLevel}
            icon={<Shield className="h-6 w-6" />}
          />
          <MetricCard
            label="Controls Passed"
            value={`${passedCount}/${totalQuestions}`}
            riskLevel={passedCount > totalQuestions / 2 ? "low" : "medium"}
            icon={<Lock className="h-6 w-6" />}
          />
          <MetricCard
            label="Critical Issues"
            value={criticalIssues}
            riskLevel={criticalIssues > 3 ? "critical" : criticalIssues > 0 ? "high" : "minimal"}
            icon={<AlertTriangle className="h-6 w-6" />}
          />
          <MetricCard
            label="Assessments"
            value={completedAssessments}
            riskLevel="minimal"
            icon={<Activity className="h-6 w-6" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SecurityPostureChart data={postureData} />
          <ComplianceDonut
            data={complianceData}
            centerLabel="Overall"
            centerValue={`${overallScore}%`}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Control Framework Details</CardTitle>
          </CardHeader>
          <CardContent>
            <ControlAccordion categories={controlCategoriesData} />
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
