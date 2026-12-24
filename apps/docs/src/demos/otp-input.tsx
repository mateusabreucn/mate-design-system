import { Field, OtpInput } from '@mate-ui/react';

export default function OtpInputDemo() {
  return (
    <Field label="Verification code" description="Enter the 6 digits from your authenticator app.">
      <OtpInput groupSize={3} />
    </Field>
  );
}
