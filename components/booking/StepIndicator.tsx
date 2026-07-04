import { cn } from "@/lib/cn";

const STEP_LABELS = [
  "Service",
  "Garment",
  "Schedule",
  "Contact",
  "Confirm",
];

interface StepIndicatorProps {
  currentStep: number; // 1-based
}

// Horizontal progress indicator for the 5-step booking flow.
export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <ol className="flex items-center justify-between gap-1">
      {STEP_LABELS.map((label, index) => {
        const stepNumber = index + 1;
        const isComplete = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <li key={label} className="flex flex-1 flex-col items-center gap-1">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold",
                isComplete || isCurrent
                  ? "bg-navy-900 text-cream-50"
                  : "bg-cream-200 text-ink-700"
              )}
              aria-current={isCurrent ? "step" : undefined}
            >
              {isComplete ? "✓" : stepNumber}
            </div>
            <span
              className={cn(
                "hidden text-xs sm:block",
                isCurrent ? "font-semibold text-navy-900" : "text-ink-700"
              )}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
