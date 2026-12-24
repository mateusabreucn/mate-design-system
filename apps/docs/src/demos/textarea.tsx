import { Field, Textarea } from '@mate-ui/react';

export default function TextareaDemo() {
  return (
    <Field label="Note" description="Grows as you type." className="max-w-sm">
      <Textarea placeholder="What is this link for?" />
    </Field>
  );
}
