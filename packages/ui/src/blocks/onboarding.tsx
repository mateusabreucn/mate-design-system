'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CheckboxCard } from '@/components/ui/choice-card';
import { DescriptionItem, DescriptionList } from '@/components/ui/description-list';
import { Field } from '@/components/ui/field';
import { FileUpload } from '@/components/ui/file-upload';
import { Input } from '@/components/ui/input';
import { Stepper } from '@/components/ui/stepper';
import { Heading, Text } from '@/components/ui/typography';

const steps = [{ title: 'Loja' }, { title: 'Canais' }, { title: 'Revisão' }];

const channels = [
  { id: 'site', title: 'Site próprio', description: 'Uma vitrine com o seu endereço.' },
  { id: 'counter', title: 'Balcão', description: 'Registre vendas feitas na loja.' },
  { id: 'wholesale', title: 'Atacado', description: 'Preço por volume e pedido mínimo.' },
];

const headings = [
  { title: 'Conte sobre a loja', text: 'Dá para mudar tudo depois, nos ajustes.' },
  { title: 'Onde você vende?', text: 'Escolha um ou mais. Cada canal tem o próprio estoque.' },
  { title: 'Tudo certo?', text: 'Confira antes de criar a loja.' },
];

/** Primeiro acesso em três etapas. O que foi digitado continua lá ao voltar. */
export function Onboarding() {
  const [step, setStep] = React.useState(0);
  const [name, setName] = React.useState('');
  const [logo, setLogo] = React.useState<File[]>([]);
  const [picked, setPicked] = React.useState<string[]>(['site']);
  const headingRef = React.useRef<HTMLHeadingElement>(null);

  function go(next: number) {
    setStep(next);
    // Quem usa leitor de tela precisa saber que a etapa mudou.
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground sm:px-8 sm:py-16">
      <div className="mx-auto flex max-w-lg flex-col gap-10">
        <Stepper steps={steps} current={step} />
        <form
          className="flex flex-col gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            go(step === 2 ? 0 : step + 1);
          }}
        >
          <div className="flex flex-col gap-1">
            <Heading ref={headingRef} tabIndex={-1} level={1} size="h2" className="outline-none">
              {headings[step]!.title}
            </Heading>
            <Text size="sm" tone="muted">
              {headings[step]!.text}
            </Text>
          </div>

          {step === 0 && (
            <>
              <Field label="Nome da loja">
                <Input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  placeholder="Papelaria Barreto"
                />
              </Field>
              <Field label="Logo" optional>
                <FileUpload
                  accept="image/png,image/svg+xml,image/webp"
                  maxSize={2_000_000}
                  files={logo}
                  onFilesChange={setLogo}
                  hint="PNG, SVG ou WebP, até 2 MB"
                />
              </Field>
            </>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-2">
              {channels.map((channel) => (
                <CheckboxCard
                  key={channel.id}
                  title={channel.title}
                  description={channel.description}
                  checked={picked.includes(channel.id)}
                  onCheckedChange={(on) =>
                    setPicked((current) =>
                      on ? [...current, channel.id] : current.filter((id) => id !== channel.id),
                    )
                  }
                />
              ))}
            </div>
          )}

          {step === 2 && (
            <DescriptionList className="border-y border-border">
              <DescriptionItem
                term="Nome"
                action={
                  <Button variant="link" size="sm" onClick={() => go(0)}>
                    Mudar
                  </Button>
                }
              >
                {name}
              </DescriptionItem>
              <DescriptionItem term="Logo">{logo[0]?.name ?? 'Sem logo por enquanto'}</DescriptionItem>
              <DescriptionItem
                term="Canais"
                action={
                  <Button variant="link" size="sm" onClick={() => go(1)}>
                    Mudar
                  </Button>
                }
              >
                {channels
                  .filter((channel) => picked.includes(channel.id))
                  .map((channel) => channel.title)
                  .join(', ')}
              </DescriptionItem>
            </DescriptionList>
          )}

          <div className="flex justify-between gap-2">
            {step > 0 ? (
              <Button variant="ghost" onClick={() => go(step - 1)}>
                Voltar
              </Button>
            ) : (
              <span />
            )}
            <Button type="submit" disabled={step === 1 && picked.length === 0}>
              {step === 2 ? 'Criar loja' : 'Continuar'}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
