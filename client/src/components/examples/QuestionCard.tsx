import { useState } from "react";
import { QuestionCard, type Question } from "../QuestionCard";

const sampleQuestion: Question = {
  id: "q1",
  number: 1,
  text: "Does your organization have a documented inventory of all hardware assets?",
  helpText: "This includes servers, workstations, laptops, mobile devices, and network equipment.",
  controlId: "CIS 1.1",
  type: "single",
  options: [
    { id: "yes-full", label: "Yes, we maintain a complete and up-to-date inventory" },
    { id: "yes-partial", label: "Yes, but the inventory is not complete or regularly updated" },
    { id: "no-planned", label: "No, but we plan to implement this" },
    { id: "no", label: "No" },
  ],
};

export default function QuestionCardExample() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <QuestionCard
        question={sampleQuestion}
        selectedValues={selected}
        onSelect={setSelected}
        status="current"
      />
    </div>
  );
}
