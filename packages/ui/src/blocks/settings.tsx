'use client';

import * as React from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Heading, Text } from '@/components/ui/typography';

const timezones = [
  { value: 'America/Sao_Paulo', label: 'Brasília (GMT-3)' },
  { value: 'America/Manaus', label: 'Manaus (GMT-4)' },
  { value: 'America/Rio_Branco', label: 'Rio Branco (GMT-5)' },
];

const notifications = [
  { id: 'orders', title: 'Pedidos novos', description: 'Na hora em que entram.', on: true },
  { id: 'stock', title: 'Estoque baixo', description: 'Quando um item passa do mínimo.', on: true },
  { id: 'digest', title: 'Resumo da semana', description: 'Toda segunda, às 8h.', on: false },
];

interface SectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

function Section({ title, description, children }: SectionProps) {
  const id = React.useId();
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-12 gap-y-5 border-t border-border py-8 md:grid-cols-[14rem_minmax(0,1fr)]"
    >
      <div className="flex flex-col gap-1">
        <Heading id={id} size="h4">
          {title}
        </Heading>
        <Text size="sm" tone="muted">
          {description}
        </Text>
      </div>
      <div className="flex min-w-0 flex-col gap-5">{children}</div>
    </section>
  );
}

/** Ajustes em seções. A barra de salvar só aparece quando algo mudou. */
export function Settings() {
  const [dirty, setDirty] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [version, setVersion] = React.useState(0);

  return (
    <main className="min-h-dvh bg-background px-4 pt-8 pb-28 text-foreground sm:px-8">
      <form
        key={version}
        className="mx-auto max-w-4xl"
        onChange={() => setDirty(true)}
        onSubmit={async (event) => {
          event.preventDefault();
          setSaving(true);
          await new Promise((resolve) => setTimeout(resolve, 700));
          setSaving(false);
          setDirty(false);
        }}
      >
        <Heading level={1} size="h2" className="mb-8">
          Ajustes da loja
        </Heading>

        <Section title="Perfil" description="Aparece na vitrine e nos recibos.">
          <Field label="Nome da loja">
            <Input name="name" defaultValue="Papelaria Barreto" required />
          </Field>
          <Field label="Endereço da vitrine" description="Mudar o endereço quebra os links antigos.">
            <Input name="slug" defaultValue="barreto" end={<span>.loja.example</span>} />
          </Field>
          <Field label="Sobre" optional>
            <Textarea name="about" defaultValue="Cadernos costurados à mão no centro de Curitiba desde 1974." />
          </Field>
        </Section>

        <Section title="Região" description="Vale para datas, horários e relatórios.">
          <Field label="Fuso horário">
            <Select
              items={timezones}
              defaultValue="America/Sao_Paulo"
              onValueChange={() => setDirty(true)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {timezones.map((zone) => (
                  <SelectItem key={zone.value} value={zone.value}>
                    {zone.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </Section>

        <Section title="Avisos" description="Enviados para o e-mail da conta.">
          <ul className="divide-y divide-border">
            {notifications.map((item) => (
              <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                <label className="flex cursor-pointer items-center justify-between gap-6 text-sm">
                  <span className="flex flex-col">
                    <span className="font-medium">{item.title}</span>
                    <span className="text-muted-foreground">{item.description}</span>
                  </span>
                  <Switch
                    name={item.id}
                    defaultChecked={item.on}
                    onCheckedChange={() => setDirty(true)}
                  />
                </label>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Encerrar a loja" description="Apaga produtos, pedidos e clientes.">
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button variant="outline" className="self-start text-destructive">
                  Encerrar a loja
                </Button>
              }
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Encerrar a Papelaria Barreto?</AlertDialogTitle>
                <AlertDialogDescription>
                  Os 1.048 pedidos e a vitrine somem na hora. Não dá para desfazer.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button variant="outline">Manter a loja</Button>} />
                <AlertDialogClose render={<Button variant="destructive">Encerrar a loja</Button>} />
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Section>

        <div
          inert={!dirty}
          className="fixed inset-x-4 bottom-4 z-10 mx-auto flex max-w-xl items-center gap-2 rounded-lg bg-popover py-2.5 pr-2.5 pl-4 text-sm shadow-popup transition-[translate,opacity] duration-250 ease-out inert:translate-y-4 inert:opacity-0"
        >
          <p className="flex-1 font-medium">Há mudanças não salvas</p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setVersion((current) => current + 1);
              setDirty(false);
            }}
          >
            Descartar
          </Button>
          <Button type="submit" size="sm" loading={saving}>
            Salvar
          </Button>
        </div>
      </form>
    </main>
  );
}
