import { CheckboxCard } from '@mate-ui/react';

export default function ChoiceCardCheckboxDemo() {
  return (
    <div role="group" aria-label="Notify me about" className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <CheckboxCard name="topics" value="orders" defaultChecked title="New orders" description="As they arrive." />
      <CheckboxCard name="topics" value="stock" defaultChecked title="Low stock" description="Once a day, at 8 am." />
      <CheckboxCard name="topics" value="reviews" title="Reviews" description="Weekly summary." />
      <CheckboxCard name="topics" value="payouts" disabled title="Payouts" description="Connect a bank account first." />
    </div>
  );
}
