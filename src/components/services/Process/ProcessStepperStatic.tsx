import { StepItems, stepTrackClass, type Step } from "./StepItems";

/** Plain stepper for phones and tablets: a line and numbered steps, no JS. */
export function ProcessStepperStatic({ steps }: { steps: Step[] }) {
  return (
    <div className="relative">
      <div aria-hidden className={stepTrackClass} />
      <StepItems steps={steps} />
    </div>
  );
}
