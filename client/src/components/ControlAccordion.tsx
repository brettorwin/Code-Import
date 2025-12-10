import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Check, X, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export type ComplianceStatus = "pass" | "fail" | "na";

export interface SubControl {
  id: string;
  name: string;
  status: ComplianceStatus;
}

export interface ControlCategory {
  id: string;
  name: string;
  description: string;
  score: number;
  subControls: SubControl[];
}

interface ControlAccordionProps {
  categories: ControlCategory[];
}

const statusIcon = {
  pass: <Check className="h-4 w-4 text-green-600" />,
  fail: <X className="h-4 w-4 text-red-600" />,
  na: <Minus className="h-4 w-4 text-muted-foreground" />,
};

export function ControlAccordion({ categories }: ControlAccordionProps) {
  return (
    <Accordion type="multiple" className="space-y-2" data-testid="accordion-controls">
      {categories.map((category) => (
        <AccordionItem
          key={category.id}
          value={category.id}
          className="border rounded-lg px-4"
        >
          <AccordionTrigger className="hover:no-underline py-4">
            <div className="flex items-center justify-between w-full pr-4 gap-4">
              <div className="flex items-center gap-3">
                <code className="text-xs font-mono text-muted-foreground">
                  {category.id}
                </code>
                <span className="font-medium text-left">{category.name}</span>
              </div>
              <Badge
                variant={category.score >= 80 ? "default" : category.score >= 60 ? "secondary" : "destructive"}
              >
                {category.score}%
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <p className="text-sm text-muted-foreground mb-4">
              {category.description}
            </p>
            <div className="space-y-2 pl-8">
              {category.subControls.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center gap-3 py-1"
                  data-testid={`control-${sub.id}`}
                >
                  {statusIcon[sub.status]}
                  <code className="text-xs font-mono text-muted-foreground">
                    {sub.id}
                  </code>
                  <span className="text-sm">{sub.name}</span>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
