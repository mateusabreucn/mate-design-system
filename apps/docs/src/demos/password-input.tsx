import { CopyButton, Field, PasswordInput, type PasswordStrength } from '@mate-ui/react';
import * as React from 'react';

/**
 * Demo scoring only. In a real app, compute the score with an estimator
 * such as zxcvbn and pass the result to `strength`.
 */
function score(value: string): PasswordStrength {
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 14) points += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1;
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) points += 1;
  return points as PasswordStrength;
}

export default function PasswordInputDemo() {
  const [value, setValue] = React.useState('');

  return (
    <Field label="Master password" description="Turn on Caps Lock to see the warning." className="max-w-sm">
      <PasswordInput
        value={value}
        onChange={(event) => setValue(event.target.value)}
        autoComplete="new-password"
        strength={value ? score(value) : undefined}
        actions={<CopyButton value={() => value} clearAfter={30_000} size="icon-sm" disabled={!value} />}
      />
    </Field>
  );
}
