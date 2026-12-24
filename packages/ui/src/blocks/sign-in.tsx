'use client';

import { GithubLogoIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { Separator } from '@/components/ui/separator';
import { Heading, Text } from '@/components/ui/typography';

/** Entrar na conta. Troque o corpo de `onSubmit` pela sua chamada de login. */
export function SignIn() {
  const [error, setError] = React.useState<string>();
  const [loading, setLoading] = React.useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    // A mesma mensagem para e-mail e senha: não revele quais contas existem.
    setError('E-mail ou senha incorretos. Confira os dois e tente de novo.');
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-12 text-foreground">
      <div className="flex w-full max-w-sm flex-col gap-7">
        <div className="flex flex-col gap-1.5">
          <Heading level={1} size="h2">
            Entre na sua conta
          </Heading>
          <Text size="sm" tone="muted">
            Ainda não tem uma?{' '}
            <Button variant="link" render={<a href="#criar" />}>
              Crie em um minuto
            </Button>
          </Text>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <Field label="E-mail">
            <Input
              type="email"
              name="email"
              autoComplete="username"
              required
              placeholder="voce@email.example"
            />
          </Field>
          <Field label="Senha" error={error}>
            <PasswordInput name="password" autoComplete="current-password" required />
          </Field>
          <div className="flex items-center justify-between gap-4">
            <Label className="font-normal">
              <Checkbox name="remember" />
              Manter conectado
            </Label>
            <Button variant="link" render={<a href="#recuperar" />}>
              Esqueci a senha
            </Button>
          </div>
          <Button type="submit" size="lg" loading={loading} className="mt-1">
            Entrar
          </Button>
        </form>

        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Separator className="flex-1" />
          ou
          <Separator className="flex-1" />
        </div>

        <Button variant="outline" size="lg">
          <GithubLogoIcon />
          Continuar com o GitHub
        </Button>
      </div>
    </main>
  );
}
