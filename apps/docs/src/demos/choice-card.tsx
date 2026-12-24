import { RadioCard, RadioGroup } from '@mate-ui/react';

export default function ChoiceCardDemo() {
  return (
    <RadioGroup defaultValue="team" aria-label="Plan" className="w-full max-w-md">
      <RadioCard value="solo" title="Solo" description="One person, three projects." aside="Free" />
      <RadioCard value="team" title="Team" description="Up to ten people, no project limit." aside="$12" />
      <RadioCard value="company" title="Company" description="Single sign-on and audit log." aside="$48" />
    </RadioGroup>
  );
}
