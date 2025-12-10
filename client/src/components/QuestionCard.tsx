import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

export type QuestionType = "single" | "multiple";

export interface QuestionOption {
  id: string;
  label: string;
  score?: number;
}

export interface Question {
  id: string;
  number: number;
  text: string;
  helpText?: string;
  controlId?: string;
  type: QuestionType;
  options: QuestionOption[];
}

interface QuestionCardProps {
  question: Question;
  selectedValues: string[];
  onSelect: (values: string[]) => void;
  status?: "answered" | "current" | "upcoming";
}

const statusBorder = {
  answered: "border-l-green-500",
  current: "border-l-primary",
  upcoming: "border-l-muted",
};

export function QuestionCard({
  question,
  selectedValues,
  onSelect,
  status = "current",
}: QuestionCardProps) {
  const handleRadioChange = (value: string) => {
    onSelect([value]);
  };

  const handleCheckboxChange = (optionId: string, checked: boolean) => {
    if (checked) {
      onSelect([...selectedValues, optionId]);
    } else {
      onSelect(selectedValues.filter((v) => v !== optionId));
    }
  };

  return (
    <Card
      className={cn("border-l-4", statusBorder[status])}
      data-testid={`card-question-${question.id}`}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
        <div className="flex-1">
          {question.controlId && (
            <code className="text-xs font-mono text-muted-foreground">
              {question.controlId}
            </code>
          )}
          <p className="text-lg font-medium mt-1">{question.text}</p>
          {question.helpText && (
            <p className="text-sm text-muted-foreground mt-2">
              {question.helpText}
            </p>
          )}
        </div>
        <Badge variant="secondary" className="shrink-0">
          {question.number}
        </Badge>
      </CardHeader>
      <CardContent className="pt-4">
        {question.type === "single" ? (
          <RadioGroup
            value={selectedValues[0] || ""}
            onValueChange={handleRadioChange}
            className="space-y-3"
          >
            {question.options.map((option) => (
              <div
                key={option.id}
                className="flex items-center space-x-3"
              >
                <RadioGroupItem
                  value={option.id}
                  id={`${question.id}-${option.id}`}
                  data-testid={`radio-option-${option.id}`}
                />
                <Label
                  htmlFor={`${question.id}-${option.id}`}
                  className="cursor-pointer font-normal"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        ) : (
          <div className="space-y-3">
            {question.options.map((option) => (
              <div
                key={option.id}
                className="flex items-center space-x-3"
              >
                <Checkbox
                  id={`${question.id}-${option.id}`}
                  checked={selectedValues.includes(option.id)}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange(option.id, checked === true)
                  }
                  data-testid={`checkbox-option-${option.id}`}
                />
                <Label
                  htmlFor={`${question.id}-${option.id}`}
                  className="cursor-pointer font-normal"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
