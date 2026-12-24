'use client';

import * as React from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { RadioCard } from '@/components/ui/choice-card';
import { RadioGroup } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Heading, Text } from '@/components/ui/typography';

const roles = [
  { value: 'admin', label: 'Administra', description: 'Muda tudo, inclusive pagamentos e pessoas.' },
  { value: 'editor', label: 'Edita', description: 'Cuida de produtos e pedidos.' },
  { value: 'viewer', label: 'Consulta', description: 'Vê relatórios, sem mudar nada.' },
];

interface Member {
  name: string;
  email: string;
  role: string;
  pending?: boolean;
}

const initial: Member[] = [
  { name: 'Vera Barreto', email: 'vera@barreto.example', role: 'admin' },
  { name: 'Otávio Lemos', email: 'otavio@barreto.example', role: 'editor' },
  { name: 'Hana Sato', email: 'hana@barreto.example', role: 'viewer' },
];

const initials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

/** Pessoas com acesso, papel de cada uma e convite por e-mail. */
export function Team() {
  const [members, setMembers] = React.useState(initial);
  const [open, setOpen] = React.useState(false);
  const [error, setError] = React.useState<string>();

  function invite(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email')).trim();
    if (members.some((member) => member.email === email)) {
      setError('Essa pessoa já tem acesso.');
      return;
    }
    setMembers((current) => [
      ...current,
      { name: email.split('@')[0]!, email, role: String(data.get('role')), pending: true },
    ]);
    setError(undefined);
    setOpen(false);
  }

  return (
    <main className="min-h-dvh bg-background px-4 py-8 text-foreground sm:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <Heading level={1} size="h2">
              Equipe
            </Heading>
            <Text size="sm" tone="muted">
              {members.length} de 10 pessoas no plano atual.
            </Text>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button>Convidar pessoa</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Convidar pessoa</DialogTitle>
                <DialogDescription>O convite chega por e-mail e vale por 7 dias.</DialogDescription>
              </DialogHeader>
              <form onSubmit={invite} className="flex flex-col gap-5">
                <Field label="E-mail" error={error}>
                  <Input type="email" name="email" required placeholder="nome@empresa.example" />
                </Field>
                <RadioGroup name="role" defaultValue="editor" aria-label="Papel" className="gap-2">
                  {roles.map((role) => (
                    <RadioCard
                      key={role.value}
                      value={role.value}
                      title={role.label}
                      description={role.description}
                      className="p-3"
                    />
                  ))}
                </RadioGroup>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline">Cancelar</Button>} />
                  <Button type="submit">Enviar convite</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </header>

        <ul className="divide-y divide-border border-y border-border">
          {members.map((member) => (
            <li key={member.email} className="flex items-center gap-3 py-3 text-sm">
              <Avatar>
                <AvatarFallback>{initials(member.name)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-medium">
                  <span className="truncate">{member.name}</span>
                  {member.pending && <Badge>Convite enviado</Badge>}
                </p>
                <p className="truncate text-muted-foreground">{member.email}</p>
              </div>
              <Select items={roles} defaultValue={member.role}>
                <SelectTrigger size="sm" className="w-32" aria-label={`Papel de ${member.name}`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
