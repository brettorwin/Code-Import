import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard, type Question as UIQuestion } from "@/components/QuestionCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Save, Play, CheckCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";
import type { ControlFramework, Question, Assessment, QuestionOption } from "@shared/schema";

export default function AssessmentPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [currentAssessmentId, setCurrentAssessmentId] = useState<string | null>(null);
  const [isStarted, setIsStarted] = useState(false);
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const { data: frameworks, isLoading: loadingFrameworks } = useQuery<ControlFramework[]>({
    queryKey: ["/api/frameworks"],
  });

  const { data: questionsData, isLoading: loadingQuestions } = useQuery<Question[]>({
    queryKey: ["/api/frameworks", frameworks?.[0]?.id, "questions"],
    enabled: !!frameworks?.[0]?.id,
  });

  const seedMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/seed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/frameworks"] });
    },
  });

  const createAssessmentMutation = useMutation({
    mutationFn: async (frameworkId: string) => {
      const res = await apiRequest("POST", "/api/assessments", { frameworkId });
      return res.json();
    },
    onSuccess: (data: Assessment) => {
      setCurrentAssessmentId(data.id);
      setIsStarted(true);
      queryClient.invalidateQueries({ queryKey: ["/api/assessments"] });
    },
  });

  const saveResponseMutation = useMutation({
    mutationFn: async ({ questionId, selectedOptions, score }: { questionId: string; selectedOptions: string[]; score: number }) => {
      if (!currentAssessmentId) throw new Error("No assessment");
      const res = await apiRequest("POST", `/api/assessments/${currentAssessmentId}/responses`, {
        questionId,
        selectedOptions,
        score,
      });
      return res.json();
    },
  });

  const completeAssessmentMutation = useMutation({
    mutationFn: async () => {
      if (!currentAssessmentId) throw new Error("No assessment");
      const res = await apiRequest("POST", `/api/assessments/${currentAssessmentId}/complete`);
      return res.json();
    },
    onSuccess: (data: Assessment) => {
      queryClient.invalidateQueries({ queryKey: ["/api/assessments"] });
      toast({
        title: "Assessment Complete!",
        description: `Your security score is ${data.overallScore}% (${data.riskLevel} risk)`,
      });
      navigate("/dashboard");
    },
  });

  useEffect(() => {
    if (frameworks && frameworks.length === 0) {
      seedMutation.mutate();
    }
  }, [frameworks]);

  const questions: UIQuestion[] = (questionsData || []).map((q, idx) => ({
    id: q.id,
    number: idx + 1,
    text: q.text,
    helpText: q.helpText || undefined,
    controlId: q.controlId || undefined,
    type: q.type as "single" | "multiple",
    options: (q.options as QuestionOption[]).map(opt => ({
      id: opt.id,
      label: opt.label,
      score: opt.score,
    })),
  }));

  const currentQuestion = questions[currentIndex];
  const selectedValues = currentQuestion ? (answers[currentQuestion.id] || []) : [];

  const handleSelect = (values: string[]) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: values,
    }));
  };

  const calculateScore = (question: UIQuestion, selectedOptions: string[]): number => {
    return question.options
      .filter(opt => selectedOptions.includes(opt.id))
      .reduce((sum, opt) => sum + (opt.score || 0), 0);
  };

  const handleNext = async () => {
    if (currentQuestion && selectedValues.length > 0) {
      const score = calculateScore(currentQuestion, selectedValues);
      await saveResponseMutation.mutateAsync({
        questionId: currentQuestion.id,
        selectedOptions: selectedValues,
        score,
      });
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      completeAssessmentMutation.mutate();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSaveDraft = async () => {
    if (currentQuestion && selectedValues.length > 0) {
      const score = calculateScore(currentQuestion, selectedValues);
      await saveResponseMutation.mutateAsync({
        questionId: currentQuestion.id,
        selectedOptions: selectedValues,
        score,
      });
    }
    toast({
      title: "Draft Saved",
      description: "Your progress has been saved.",
    });
  };

  const handleStartAssessment = () => {
    if (frameworks && frameworks.length > 0) {
      createAssessmentMutation.mutate(frameworks[0].id);
    }
  };

  if (loadingFrameworks || seedMutation.isPending) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!isStarted) {
    const framework = frameworks?.[0];
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="max-w-xl w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">
              {framework?.name || "CIS Controls"} Assessment
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-muted-foreground">
              This assessment will evaluate your organization's security posture against the{" "}
              {framework?.name || "CIS Controls"} {framework?.version || "v8"} framework. 
              Answer each question honestly for the most accurate results.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-muted rounded-lg">
                <p className="font-semibold text-lg" data-testid="text-question-count">
                  {loadingQuestions ? "..." : questions.length}
                </p>
                <p className="text-muted-foreground">Questions</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="font-semibold text-lg">~15 min</p>
                <p className="text-muted-foreground">Estimated Time</p>
              </div>
            </div>
            <Button
              size="lg"
              onClick={handleStartAssessment}
              disabled={createAssessmentMutation.isPending || loadingQuestions}
              data-testid="button-start-assessment"
            >
              {createAssessmentMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Play className="h-4 w-4 mr-2" />
              )}
              Start Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loadingQuestions || !currentQuestion) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="flex-1 flex flex-col">
      <div className="sticky top-16 z-40 bg-background border-b p-4">
        <div className="max-w-3xl mx-auto">
          <ProgressBar current={currentIndex + 1} total={questions.length} />
        </div>
      </div>

      <div className="flex-1 p-6">
        <div className="max-w-3xl mx-auto">
          <QuestionCard
            question={currentQuestion}
            selectedValues={selectedValues}
            onSelect={handleSelect}
            status={selectedValues.length > 0 ? "answered" : "current"}
          />
        </div>
      </div>

      <div className="sticky bottom-0 bg-background border-t p-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            data-testid="button-previous"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>
          <Button
            variant="secondary"
            onClick={handleSaveDraft}
            disabled={saveResponseMutation.isPending}
            data-testid="button-save-draft"
          >
            <Save className="h-4 w-4 mr-1" />
            Save Draft
          </Button>
          <Button
            onClick={handleNext}
            disabled={selectedValues.length === 0 || saveResponseMutation.isPending || completeAssessmentMutation.isPending}
            data-testid="button-next"
          >
            {completeAssessmentMutation.isPending || saveResponseMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isLastQuestion ? (
              <>
                Complete
                <CheckCircle className="h-4 w-4 ml-1" />
              </>
            ) : (
              <>
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
