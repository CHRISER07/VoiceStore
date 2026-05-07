"use client";

import { useMemo, useState } from "react";
import { OnboardingShell, type StepMeta } from "@/components/onboarding/OnboardingShell";
import { StepWelcome }    from "@/components/onboarding/steps/StepWelcome";
import { StepLanguage }   from "@/components/onboarding/steps/StepLanguage";
import { StepMicCheck }   from "@/components/onboarding/steps/StepMicCheck";
import { StepRecord }     from "@/components/onboarding/steps/StepRecord";
import { StepTranscript } from "@/components/onboarding/steps/StepTranscript";
import { StepConfirm }    from "@/components/onboarding/steps/StepConfirm";
import { StepPhotos }     from "@/components/onboarding/steps/StepPhotos";
import { StepTemplate }   from "@/components/onboarding/steps/StepTemplate";
import { StepPublish }    from "@/components/onboarding/steps/StepPublish";
import { StepLive }       from "@/components/onboarding/steps/StepLive";

const STEPS = [
  { id: "welcome",    label: "Welcome",    Component: StepWelcome },
  { id: "language",   label: "Language",   Component: StepLanguage },
  { id: "mic",        label: "Mic check",  Component: StepMicCheck },
  { id: "record",     label: "Record",     Component: StepRecord },
  { id: "transcript", label: "Transcript", Component: StepTranscript },
  { id: "confirm",    label: "Confirm",    Component: StepConfirm },
  { id: "photos",     label: "Photos",     Component: StepPhotos },
  { id: "template",   label: "Template",   Component: StepTemplate },
  { id: "publish",    label: "Publish",    Component: StepPublish },
  { id: "live",       label: "Live",       Component: StepLive },
] as const;

export default function OnboardingPage() {
  const [i, setI] = useState(0);
  const total = STEPS.length;
  const Current = STEPS[i].Component;

  const meta: StepMeta = useMemo(
    () => ({ id: STEPS[i].id, index: i + 1, total, label: STEPS[i].label }),
    [i, total]
  );

  return (
    <Current
      step={meta}
      onPrev={i > 0 ? () => setI((v) => v - 1) : undefined}
      onNext={i < total - 1 ? () => setI((v) => v + 1) : undefined}
      Shell={OnboardingShell}
    />
  );
}
