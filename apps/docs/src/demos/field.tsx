import { Field, Input } from '@mate-ui/react';

export default function FieldDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Field label="Workspace name" description="Shown in the sidebar and in invites.">
        <Input defaultValue="Mate Studio" />
      </Field>
      <Field label="Website" optional>
        <Input type="url" placeholder="https://example.com" />
      </Field>
      <Field label="Email" error="This email is already in use.">
        <Input type="email" defaultValue="marina@mate.example" />
      </Field>
    </div>
  );
}
