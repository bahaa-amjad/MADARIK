import { useState } from "react";

export function useChecklist(stepCount: number): {
  completedSteps: boolean[];
  completedCount: number;
  setStepCompleted: (index: number, isCompleted: boolean) => void;
} {
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(() =>
    Array.from({ length: stepCount }, () => false),
  );

  const setStepCompleted = (index: number, isCompleted: boolean): void => {
    setCompletedSteps((current) =>
      current.map((isComplete, stepIndex) =>
        stepIndex === index ? isCompleted : isComplete,
      ),
    );
  };

  return {
    completedSteps,
    completedCount: completedSteps.filter(Boolean).length,
    setStepCompleted,
  };
}
