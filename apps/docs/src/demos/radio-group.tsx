import { Label, Radio, RadioGroup } from '@mate-ui/react';

const plans = [
  { value: 'free', label: 'Free', hint: '100 links a month' },
  { value: 'pro', label: 'Pro', hint: 'Unlimited links, custom domains' },
  { value: 'team', label: 'Team', hint: 'Shared workspaces and roles' },
];

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="pro" aria-label="Plan">
      {plans.map((plan) => (
        <Label key={plan.value} className="flex items-start gap-2.5">
          <Radio value={plan.value} className="mt-0.5" />
          <span className="flex flex-col">
            {plan.label}
            <span className="font-normal text-muted-foreground">{plan.hint}</span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  );
}
