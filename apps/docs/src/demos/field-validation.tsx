import { Button, Field, FieldError, FieldLabel, Input, toast } from '@mate-ui/react';

/** Native constraints do the validating. FieldError shows the browser's message. */
export default function FieldValidationDemo() {
  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        toast.success('Invite sent');
      }}
    >
      <Field name="email">
        <FieldLabel>Invite by email</FieldLabel>
        <Input type="email" required placeholder="name@company.example" />
        <FieldError />
      </Field>
      <Button type="submit" className="self-start">
        Send invite
      </Button>
    </form>
  );
}
