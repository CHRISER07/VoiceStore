import { OnboardingShell, StepMeta } from "../OnboardingShell";

export type StepProps = {
  step: StepMeta;
  onPrev?: () => void;
  onNext?: () => void;
  Shell: typeof OnboardingShell;
};
