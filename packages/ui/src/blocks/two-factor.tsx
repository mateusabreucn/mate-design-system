'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { OtpInput } from '@/components/ui/otp-input';
import { Heading, Text } from '@/components/ui/typography';

const RESEND_AFTER = 30;

/** Confirmação em duas etapas. Envia sozinho quando o sexto dígito entra. */
export function TwoFactor() {
  const [code, setCode] = React.useState('');
  const [checking, setChecking] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const [wait, setWait] = React.useState(RESEND_AFTER);

  React.useEffect(() => {
    if (wait === 0) return;
    const id = setTimeout(() => setWait((seconds) => seconds - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  async function verify(value: string) {
    setChecking(true);
    setError(undefined);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setChecking(false);
    setCode('');
    setError(`O código ${value} não vale mais. Use o mais recente do seu aplicativo.`);
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-12 text-foreground">
      <form
        className="flex w-full max-w-sm flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (code.length === 6) void verify(code);
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Heading level={1} size="h2">
            Confirme que é você
          </Heading>
          <Text size="sm" tone="muted">
            Abra o aplicativo autenticador e digite o código de seis dígitos.
          </Text>
        </div>
        <Field label="Código" error={error}>
          <OtpInput
            groupSize={3}
            value={code}
            onValueChange={(value) => setCode(value)}
            onValueComplete={(value) => void verify(value)}
            disabled={checking}
          />
        </Field>
        <div className="flex flex-col gap-3">
          <Button type="submit" size="lg" loading={checking} disabled={code.length < 6}>
            Confirmar
          </Button>
          <Button variant="ghost" disabled={wait > 0} onClick={() => setWait(RESEND_AFTER)}>
            <span className="tabular-nums">
              {wait > 0 ? `Receber por SMS em ${wait} s` : 'Receber por SMS'}
            </span>
          </Button>
        </div>
      </form>
    </main>
  );
}
