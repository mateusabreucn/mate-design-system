import { Field, NumberInput } from '@mate-ui/react';

export default function NumberInputDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field label="Seats">
        <NumberInput defaultValue={3} min={1} max={50} />
      </Field>
      <Field label="Monthly budget" description="Formatted with Intl in the active locale.">
        <NumberInput
          defaultValue={1250}
          min={0}
          step={50}
          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
        />
      </Field>
    </div>
  );
}
