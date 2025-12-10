import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard, type Question } from "@/components/QuestionCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Save, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const mockQuestions: Question[] = [
  {
    id: "q1",
    number: 1,
    text: "Does your organization have a documented inventory of all hardware assets?",
    helpText: "This includes servers, workstations, laptops, mobile devices, and network equipment.",
    controlId: "CIS 1.1",
    type: "single",
    options: [
      { id: "yes-full", label: "Yes, we maintain a complete and up-to-date inventory", score: 100 },
      { id: "yes-partial", label: "Yes, but the inventory is not complete or regularly updated", score: 60 },
      { id: "no-planned", label: "No, but we plan to implement this", score: 20 },
      { id: "no", label: "No", score: 0 },
    ],
  },
  {
    id: "q2",
    number: 2,
    text: "How does your organization discover new devices on the network?",
    helpText: "Automated discovery helps identify unauthorized devices.",
    controlId: "CIS 1.4",
    type: "single",
    options: [
      { id: "automated", label: "We use automated network scanning tools", score: 100 },
      { id: "dhcp", label: "We review DHCP logs periodically", score: 60 },
      { id: "manual", label: "Manual review only", score: 30 },
      { id: "none", label: "We don't actively discover new devices", score: 0 },
    ],
  },
  {
    id: "q3",
    number: 3,
    text: "Which access control measures are implemented in your organization?",
    helpText: "Select all that apply.",
    controlId: "CIS 6.1",
    type: "multiple",
    options: [
      { id: "mfa", label: "Multi-factor authentication (MFA)", score: 25 },
      { id: "rbac", label: "Role-based access control (RBAC)", score: 25 },
      { id: "least-priv", label: "Least privilege principle enforced", score: 25 },
      { id: "review", label: "Regular access reviews", score: 25 },
    ],
  },
  {
    id: "q4",
    number: 4,
    text: "How frequently do you perform vulnerability scans on your systems?",
    controlId: "CIS 7.1",
    type: "single",
    options: [
      { id: "continuous", label: "Continuous / Daily", score: 100 },
      { id: "weekly", label: "Weekly", score: 80 },
      { id: "monthly", label: "Monthly", score: 60 },
      { id: "quarterly", label: "Quarterly or less frequently", score: 30 },
      { id: "never", label: "We don't perform regular vulnerability scans", score: 0 },
    ],
  },
  {
    id: "q5",
    number: 5,
    text: "Does your organization have a documented incident response plan?",
    helpText: "A formal plan helps ensure consistent and effective response to security incidents.",
    controlId: "CIS 17.1",
    type: "single",
    options: [
      { id: "yes-tested", label: "Yes, and we test it regularly", score: 100 },
      { id: "yes-not-tested", label: "Yes, but it hasn't been tested", score: 60 },
      { id: "in-progress", label: "We're currently developing one", score: 30 },
      { id: "no", label: "No", score: 0 },
    ],
  },
];

export default function AssessmentPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [isStarted, setIsStarted] = useState(false);
  const { toast } = useToast();

  const currentQuestion = mockQuestions[currentIndex];
  const selectedValues = answers[currentQuestion?.id] || [];

  const handleSelect = (values: string[]) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: values,
    }));
  };

  const handleNext = () => {
    if (currentIndex < mockQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSaveDraft = () => {
    toast({
      title: "Draft Saved",
      description: "Your progress has been saved.",
    });
  };

  if (!isStarted) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="max-w-xl w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">CIS Controls Assessment</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-muted-foreground">
              This assessment will evaluate your organization's security posture against the 
              CIS Controls v8 framework. Answer each question honestly for the most accurate results.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-muted rounded-lg">
                <p className="font-semibold text-lg">{mockQuestions.length}</p>
                <p className="text-muted-foreground">Questions</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="font-semibold text-lg">~15 min</p>
                <p className="text-muted-foreground">Estimated Time</p>
              </div>
            </div>
            <Button
              size="lg"
              onClick={() => setIsStarted(true)}
              data-testid="button-start-assessment"
            >
              <Play className="h-4 w-4 mr-2" />
              Start Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="sticky top-16 z-40 bg-background border-b p-4">
        <div className="max-w-3xl mx-auto">
          <ProgressBar current={currentIndex + 1} total={mockQuestions.length} />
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
            data-testid="button-save-draft"
          >
            <Save className="h-4 w-4 mr-1" />
            Save Draft
          </Button>
          <Button
            onClick={handleNext}
            disabled={currentIndex === mockQuestions.length - 1}
            data-testid="button-next"
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
