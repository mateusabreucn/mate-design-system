import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  CopyButton,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  Field,
  Heading,
  Input,
  OtpInput,
  Progress,
  ProgressLabel,
  Skeleton,
  Text,
  cn,
  toast,
} from '@mate-ui/react';
import {
  CopyIcon,
  DotsThreeIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  PushPinIcon,
  PushPinSlashIcon,
  ShieldCheckIcon,
  TrashIcon,
} from '@phosphor-icons/react';
import * as React from 'react';
import { ExampleFrame } from '../examples/example-frame';

const PERIOD = 30;

interface Account {
  id: string;
  service: string;
  account: string;
  secret: string;
  pinned: boolean;
}

const INITIAL_ACCOUNTS: Account[] = [
  { id: 'github', service: 'GitHub', account: 'marinacosta', secret: 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', pinned: true },
  { id: 'google', service: 'Google', account: 'marina.costa@email.example', secret: 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP', pinned: true },
  { id: 'cloudflare', service: 'Cloudflare', account: 'marina@estudio.example', secret: 'MFRGGZDFMZTWQ2LKNNWG23TPOBYXE43U', pinned: false },
  { id: 'aws', service: 'AWS', account: 'root (matestudio)', secret: 'KRSXG5CTMVRXEZLUKN2XAZLSONSWC4TF', pinned: false },
  { id: 'hetzner', service: 'Hetzner Cloud', account: 'marina@estudio.example', secret: 'NBSWY3DPO5XXE3DENBSWY3DPO5XXE3DE', pinned: false },
  { id: 'figma', service: 'Figma', account: 'marina@estudio.example', secret: 'ORUGS4ZANFZSAYJAONSWG4TFOQQGW2LF', pinned: false },
  { id: 'mercadolivre', service: 'Mercado Livre', account: 'marina.costa@email.example', secret: 'MNXW24DMMV2GKIDTMVRXEZLUEBVWK6JA', pinned: false },
  { id: 'discord', service: 'Discord', account: 'marinacosta', secret: 'IFBEGRCFIZDUQSKKJNGE2TSPKBIVEU2U', pinned: false },
];

const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function normalizeSecret(value: string) {
  return value.toUpperCase().replace(/[\s=-]/g, '');
}

function isValidSecret(value: string) {
  const clean = normalizeSecret(value);
  return clean.length >= 16 && [...clean].every((char) => BASE32.includes(char));
}

function base32Decode(value: string) {
  let bits = 0;
  let buffer = 0;
  const bytes: number[] = [];
  for (const char of normalizeSecret(value)) {
    buffer = (buffer << 5) | BASE32.indexOf(char);
    bits += 5;
    if (bits >= 8) {
      bytes.push((buffer >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(bytes);
}

/** RFC 6238 with HMAC-SHA1, as Google Authenticator and friends do. */
async function totp(secret: string, counter: number) {
  if (!crypto.subtle) {
    let hash = counter;
    for (const char of secret) hash = (Math.imul(hash ^ char.charCodeAt(0), 2654435761) >>> 0) % 1_000_000_007;
    return String(hash % 1_000_000).padStart(6, '0');
  }
  const key = await crypto.subtle.importKey('raw', base32Decode(secret), { name: 'HMAC', hash: 'SHA-1' }, false, [
    'sign',
  ]);
  const message = new DataView(new ArrayBuffer(8));
  message.setUint32(0, Math.floor(counter / 2 ** 32));
  message.setUint32(4, counter >>> 0);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, message.buffer));
  const offset = mac[mac.length - 1]! & 0x0f;
  const binary =
    ((mac[offset]! & 0x7f) << 24) | (mac[offset + 1]! << 16) | (mac[offset + 2]! << 8) | mac[offset + 3]!;
  return String(binary % 1_000_000).padStart(6, '0');
}

function useNow(interval: number) {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), interval);
    return () => window.clearInterval(id);
  }, [interval]);
  return now;
}

type Codes = Record<string, { current: string; next: string }>;

function useCodes(accounts: Account[], counter: number) {
  const [codes, setCodes] = React.useState<Codes>({});
  React.useEffect(() => {
    let cancelled = false;
    Promise.all(
      accounts.map(async (account) => {
        const [current, next] = await Promise.all([totp(account.secret, counter), totp(account.secret, counter + 1)]);
        return [account.id, { current, next }] as const;
      }),
    ).then((entries) => {
      if (!cancelled) setCodes(Object.fromEntries(entries));
    });
    return () => {
      cancelled = true;
    };
  }, [accounts, counter]);
  return codes;
}

function groupCode(code: string) {
  return `${code.slice(0, 3)} ${code.slice(3)}`;
}

/* -------------------------------------------------------------------------- */

function Code({ value, ending }: { value: string | undefined; ending: boolean }) {
  if (!value) return <Skeleton className="h-8 w-24 sm:w-32" />;
  return (
    <span
      className={cn(
        'flex gap-1.5 font-mono text-[1.375rem] leading-8 font-medium tabular-nums transition-colors duration-300 select-all sm:gap-2 sm:text-[1.75rem] sm:tracking-wide',
        ending && 'text-warning',
      )}
      aria-label={`Código ${value.split('').join(' ')}`}
    >
      <span>{value.slice(0, 3)}</span>
      <span>{value.slice(3)}</span>
    </span>
  );
}

function AccountRow({
  account,
  code,
  ending,
  onTogglePin,
  onRemove,
}: {
  account: Account;
  code: Codes[string] | undefined;
  ending: boolean;
  onTogglePin: () => void;
  onRemove: () => void;
}) {
  return (
    <li className="flex items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5">
      <span
        aria-hidden="true"
        className="hidden size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-[0.9375rem] font-semibold sm:flex"
      >
        {account.service.charAt(0)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="truncate text-sm font-medium">{account.service}</span>
          {account.pinned && <PushPinIcon weight="fill" className="size-3 shrink-0 text-muted-foreground" aria-label="Fixada" />}
        </div>
        <span className="truncate text-[0.8125rem] text-muted-foreground">{account.account}</span>
      </div>
      <div className="flex flex-col items-end">
        <Code value={code?.current} ending={ending} />
        <span
          className={cn(
            'h-4 text-xs leading-4 text-muted-foreground tabular-nums transition-opacity duration-300',
            ending && code ? 'opacity-100' : 'opacity-0',
          )}
          aria-hidden={!ending}
        >
          próximo {code ? groupCode(code.next) : ''}
        </span>
      </div>
      <div className="flex items-center">
        <CopyButton
          value={() => code?.current ?? ''}
          disabled={!code}
          aria-label={`Copiar código de ${account.service}`}
          className="text-muted-foreground"
        />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground"
                aria-label={`Mais ações para ${account.service}`}
              />
            }
          >
            <DotsThreeIcon weight="bold" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem
              disabled={!code}
              onClick={() => {
                if (!code) return;
                navigator.clipboard?.writeText(code.next);
                toast('Próximo código copiado', { description: `Vale a partir da próxima troca.` });
              }}
            >
              <CopyIcon />
              Copiar próximo
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onTogglePin}>
              {account.pinned ? <PushPinSlashIcon /> : <PushPinIcon />}
              {account.pinned ? 'Desafixar' : 'Fixar no topo'}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive onClick={onRemove}>
              <TrashIcon />
              Remover
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </li>
  );
}

/* -------------------------------------------------------------------------- */

function AddAccountDialog({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (account: Account) => void;
}) {
  const [service, setService] = React.useState('');
  const [account, setAccount] = React.useState('');
  const [secret, setSecret] = React.useState('');
  const [code, setCode] = React.useState('');
  const [errors, setErrors] = React.useState<{ service?: string; secret?: string; code?: string }>({});
  const [pending, setPending] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    setService('');
    setAccount('');
    setSecret('');
    setCode('');
    setErrors({});
    setPending(false);
  }, [open]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    if (!service.trim()) next.service = 'Diga de qual serviço é o código.';
    if (!secret.trim()) next.secret = 'Cole a chave que o serviço mostrou.';
    else if (!isValidSecret(secret)) next.secret = 'A chave tem só letras de A a Z e números de 2 a 7, com 16 ou mais caracteres.';
    if (code.length < 6) next.code = 'Digite os 6 dígitos.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPending(true);
    window.setTimeout(() => {
      onAdd({
        id: crypto.randomUUID(),
        service: service.trim(),
        account: account.trim() || '—',
        secret: normalizeSecret(secret),
        pinned: false,
      });
      onOpenChange(false);
    }, 600);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Adicionar conta</DialogTitle>
          <DialogDescription>
            No serviço, ative a verificação em duas etapas e escolha inserir a chave manualmente.
          </DialogDescription>
        </DialogHeader>
        <form id="nova-conta" noValidate onSubmit={submit} className="flex flex-col gap-4">
          <Field label="Serviço" error={errors.service}>
            <Input value={service} onChange={(event) => setService(event.target.value)} placeholder="Ex.: Mercado Pago" />
          </Field>
          <Field label="Conta" optional>
            <Input
              type="email"
              value={account}
              onChange={(event) => setAccount(event.target.value)}
              placeholder="voce@email.example"
            />
          </Field>
          <Field
            label="Chave secreta"
            error={errors.secret}
            description="Aparece abaixo do QR code, em grupos de 4 letras."
          >
            <Input
              value={secret}
              onChange={(event) =>
                setSecret(
                  normalizeSecret(event.target.value)
                    .replace(/(.{4})(?=.)/g, '$1 ')
                    .slice(0, 64),
                )
              }
              placeholder="JBSW Y3DP EHPK 3PXP"
              autoComplete="off"
              spellCheck={false}
              className="font-mono uppercase"
            />
          </Field>
          <Field
            label="Código de verificação"
            error={errors.code}
            description="Digite o código que o serviço pede para concluir a ativação."
          >
            <OtpInput groupSize={3} value={code} onValueChange={setCode} />
          </Field>
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancelar</DialogClose>
          <Button type="submit" form="nova-conta" loading={pending}>
            Verificar e adicionar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */

function DoisFatoresScreen() {
  const [accounts, setAccounts] = React.useState(INITIAL_ACCOUNTS);
  const [query, setQuery] = React.useState('');
  const [addOpen, setAddOpen] = React.useState(false);
  const [removeOpen, setRemoveOpen] = React.useState(false);
  const [removeTarget, setRemoveTarget] = React.useState<Account | null>(null);

  const now = useNow(250);
  const counter = Math.floor(now / 1000 / PERIOD);
  const remainingMs = PERIOD * 1000 - (now % (PERIOD * 1000));
  const seconds = Math.ceil(remainingMs / 1000);
  const ending = seconds <= 5;
  const codes = useCodes(accounts, counter);

  const term = query.trim().toLowerCase();
  const visible = accounts
    .filter((account) => !term || `${account.service} ${account.account}`.toLowerCase().includes(term))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || a.service.localeCompare(b.service, 'pt-BR'));

  function update(id: string, patch: Partial<Account>) {
    setAccounts((current) => current.map((account) => (account.id === id ? { ...account, ...patch } : account)));
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4 sm:px-6">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheckIcon weight="bold" className="size-4" />
          </span>
          <span className="text-[0.9375rem] font-semibold tracking-tight">Autenticador</span>
          <Button className="ml-auto" size="sm" onClick={() => setAddOpen(true)}>
            <PlusIcon />
            <span className="hidden sm:inline">Adicionar conta</span>
            <span className="sm:hidden">Adicionar</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pt-8 pb-24 sm:px-6 sm:pt-10">
        <div className="flex flex-col gap-1">
          <Heading level={1} size="h2">
            Códigos
          </Heading>
          <Text tone="muted">
            {accounts.length} contas protegidas. Os códigos mudam juntos a cada {PERIOD} segundos.
          </Text>
        </div>

        <div className="sticky top-0 z-10 -mx-4 flex flex-col gap-4 bg-background px-4 pt-2 pb-4 sm:-mx-6 sm:px-6">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar serviço ou conta"
            aria-label="Buscar contas"
            start={<MagnifyingGlassIcon />}
          />
          <Progress
            value={(remainingMs / (PERIOD * 1000)) * 100}
            getAriaValueText={() => `${seconds} segundos`}
            className="gap-y-1.5"
          >
            <ProgressLabel className="font-normal text-muted-foreground">Novos códigos em</ProgressLabel>
            <span
              className={cn(
                'text-right text-sm font-medium tabular-nums transition-colors',
                ending ? 'text-warning' : 'text-foreground',
              )}
            >
              {seconds} s
            </span>
          </Progress>
        </div>

        {visible.length > 0 ? (
          <ul className="divide-y divide-border overflow-hidden rounded-xl bg-surface">
            {visible.map((account) => (
              <AccountRow
                key={account.id}
                account={account}
                code={codes[account.id]}
                ending={ending}
                onTogglePin={() => update(account.id, { pinned: !account.pinned })}
                onRemove={() => {
                  setRemoveTarget(account);
                  setRemoveOpen(true);
                }}
              />
            ))}
          </ul>
        ) : accounts.length === 0 ? (
          <EmptyState
            icon={<ShieldCheckIcon />}
            title="Nenhuma conta ainda"
            description="Adicione a chave de um serviço para começar a gerar códigos aqui."
          >
            <Button onClick={() => setAddOpen(true)}>
              <PlusIcon />
              Adicionar conta
            </Button>
          </EmptyState>
        ) : (
          <EmptyState
            icon={<MagnifyingGlassIcon />}
            title="Nenhuma conta encontrada"
            description={`Nada corresponde a “${query.trim()}”.`}
          >
            <Button variant="outline" onClick={() => setQuery('')}>
              Limpar busca
            </Button>
          </EmptyState>
        )}
      </main>

      <AddAccountDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onAdd={(account) => {
          setAccounts((current) => [...current, account]);
          setQuery('');
          toast.success('Conta adicionada', { description: `${account.service} já está gerando códigos.` });
        }}
      />

      <AlertDialog open={removeOpen} onOpenChange={setRemoveOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remover {removeTarget?.service}?</AlertDialogTitle>
            <AlertDialogDescription>
              Se a verificação em duas etapas continuar ativa no {removeTarget?.service}, você só vai entrar com um
              código de recuperação. Desative lá antes de remover daqui.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Manter conta</AlertDialogClose>
            <AlertDialogClose
              render={<Button variant="destructive" />}
              onClick={() => {
                if (!removeTarget) return;
                setAccounts((current) => current.filter((account) => account.id !== removeTarget.id));
                toast(`${removeTarget.service} removido`);
              }}
            >
              Remover conta
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default function DoisFatores() {
  return (
    <ExampleFrame current="autenticador">
      <DoisFatoresScreen />
    </ExampleFrame>
  );
}
