import React from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Step {
  step: number;
  title: string;
  description: string;
}

interface ExplanationItemProps {
  steps: Step[];
}

export const ExplanationItem: React.FC<ExplanationItemProps> = ({ steps }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="w-full space-y-2 mt-4 border rounded-lg bg-muted/30 p-2"
    >
      <div className="flex items-center justify-between px-2">
        <h4 className="text-sm font-semibold">Step-by-Step Explanation</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="space-y-2 px-2 pb-2">
        {steps.map((step) => (
          <div key={step.step} className="border-l-2 border-primary pl-3 py-1">
            <span className="text-xs font-bold text-primary uppercase">Step {step.step}: {step.title}</span>
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
};
