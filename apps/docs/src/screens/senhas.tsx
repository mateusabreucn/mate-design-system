import {
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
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
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EmptyState,
  Field,
  Heading,
  Input,
  Label,
  PasswordInput,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetTitle,
  Slider,
  SliderLabel,
  SliderValue,
  Switch,
  Text,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  cn,
  toast,
  type PasswordStrength,
} from '@mate-ui/react';
import {
  ArrowLeftIcon,
  ArrowSquareOutIcon,
  ArrowsClockwiseIcon,
  BriefcaseIcon,
  DotsThreeIcon,
  FolderSimpleIcon,
  HardDrivesIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  RecycleIcon,
  SidebarSimpleIcon,
  SquaresFourIcon,
  StarIcon,
  TrashIcon,
  UserIcon,
  UsersThreeIcon,
  WalletIcon,
  WarningIcon,
} from '@phosphor-icons/react';
import * as React from 'react';
import { ExampleFrame } from '../examples/example-frame';

type Folder = 'pessoal' | 'trabalho' | 'financas' | 'social' | 'servidores';
type View = 'todos' | 'favoritos' | 'fracas' | 'reutilizadas' | Folder;

interface Entry {
  id: string;
  name: string;
  url: string;
  username: string;
  password: string;
  folder: Folder;
  favorite: boolean;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const FOLDERS: { value: Folder; label: string; icon: React.ReactNode }[] = [
  { value: 'pessoal', label: 'Pessoal', icon: <UserIcon /> },
  { value: 'trabalho', label: 'Trabalho', icon: <BriefcaseIcon /> },
  { value: 'financas', label: 'Finanças', icon: <WalletIcon /> },
  { value: 'social', label: 'Redes sociais', icon: <UsersThreeIcon /> },
  { value: 'servidores', label: 'Servidores', icon: <HardDrivesIcon /> },
];

const folderLabel = (folder: Folder) => FOLDERS.find((item) => item.value === folder)!.label;

function daysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

const INITIAL_ENTRIES: Entry[] = [
  {
    id: 'nubank',
    name: 'Nubank',
    url: 'https://app.nubank.com.br',
    username: '123.456.789-09',
    password: 'v7#Qm2!rTz9@Lp4wXe',
    folder: 'financas',
    favorite: true,
    notes: 'Cartão final 4021. Limite revisado em agosto.',
    createdAt: daysAgo(812),
    updatedAt: daysAgo(34),
  },
  {
    id: 'gmail',
    name: 'Gmail',
    url: 'https://mail.google.com',
    username: 'marina.costa@email.example',
    password: 'Barco-Ladeira-Jasmim-71',
    folder: 'pessoal',
    favorite: true,
    notes: 'Recuperação pelo celular (11) 98123-4567.',
    createdAt: daysAgo(2210),
    updatedAt: daysAgo(120),
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/login',
    username: 'marinacosta',
    password: 'gH$4nP!x82kQ#mWz',
    folder: 'trabalho',
    favorite: true,
    notes: 'Códigos de recuperação impressos, na pasta azul do escritório.',
    createdAt: daysAgo(1630),
    updatedAt: daysAgo(12),
  },
  {
    id: 'figma',
    name: 'Figma',
    url: 'https://www.figma.com/login',
    username: 'marina@estudio.example',
    password: 'Fg!93kLmQ2#zrT',
    folder: 'trabalho',
    favorite: false,
    notes: '',
    createdAt: daysAgo(980),
    updatedAt: daysAgo(210),
  },
  {
    id: 'linear',
    name: 'Linear',
    url: 'https://linear.app/login',
    username: 'marina@estudio.example',
    password: 'Ln@7Qw!4xZp9#Rt2',
    folder: 'trabalho',
    favorite: false,
    notes: 'Login também pelo Google Workspace do estúdio.',
    createdAt: daysAgo(420),
    updatedAt: daysAgo(420),
  },
  {
    id: 'itau',
    name: 'Itaú',
    url: 'https://www.itau.com.br',
    username: 'Ag. 0341 / CC 12345-6',
    password: 'It4u#Pf8!mQ2zW',
    folder: 'financas',
    favorite: false,
    notes: 'Senha eletrônica de 6 dígitos fica só no app.',
    createdAt: daysAgo(3100),
    updatedAt: daysAgo(64),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    username: '@marinacosta.example',
    password: 'marina2019',
    folder: 'social',
    favorite: false,
    notes: '',
    createdAt: daysAgo(2400),
    updatedAt: daysAgo(1900),
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/login',
    username: 'marina.costa@email.example',
    password: 'marina2019',
    folder: 'social',
    favorite: false,
    notes: '',
    createdAt: daysAgo(2600),
    updatedAt: daysAgo(1500),
  },
  {
    id: 'hetzner',
    name: 'Hetzner Cloud',
    url: 'https://console.hetzner.cloud',
    username: 'marina@estudio.example',
    password: 'Hz#29!vKq@7mLp3xRt',
    folder: 'servidores',
    favorite: false,
    notes: 'Projeto “mate-prod”. VPS cx22 em Nuremberg.',
    createdAt: daysAgo(300),
    updatedAt: daysAgo(90),
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    url: 'https://dash.cloudflare.com',
    username: 'marina@estudio.example',
    password: 'Cf!8zQm#2Lw7pX4r',
    folder: 'servidores',
    favorite: false,
    notes: 'DNS de mate.example e estudio.example.',
    createdAt: daysAgo(700),
    updatedAt: daysAgo(150),
  },
  {
    id: 'govbr',
    name: 'gov.br',
    url: 'https://sso.acesso.gov.br',
    username: '123.456.789-09',
    password: 'Gv#5mQ!82pLz',
    folder: 'pessoal',
    favorite: false,
    notes: 'Conta nível ouro.',
    createdAt: daysAgo(1100),
    updatedAt: daysAgo(400),
  },
  {
    id: 'netflix',
    name: 'Netflix',
    url: 'https://www.netflix.com/login',
    username: 'marina.costa@email.example',
    password: 'filmes123',
    folder: 'pessoal',
    favorite: false,
    notes: 'Plano compartilhado com a Júlia.',
    createdAt: daysAgo(1800),
    updatedAt: daysAgo(1800),
  },
];

const longDate = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });

/** Demo scoring only, same as the PasswordInput docs. */
function score(value: string): PasswordStrength {
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 14) points += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1;
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) points += 1;
  return points as PasswordStrength;
}

interface GeneratorOptions {
  length: number;
  upper: boolean;
  digits: boolean;
  symbols: boolean;
}

function generatePassword({ length, upper, digits, symbols }: GeneratorOptions) {
  const sets = ['abcdefghijkmnopqrstuvwxyz'];
  if (upper) sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
  if (digits) sets.push('23456789');
  if (symbols) sets.push('!@#$%&*-_=+?');
  const all = sets.join('');
  const random = crypto.getRandomValues(new Uint32Array(length * 2));
  const chars = Array.from({ length }, (_, index) => all[random[index]! % all.length]!);
  sets.forEach((set, index) => {
    chars[index] = set[random[index]! % set.length]!;
  });
  for (let index = length - 1; index > 0; index -= 1) {
    const swap = random[length + index]! % (index + 1);
    [chars[index], chars[swap]] = [chars[swap]!, chars[index]!];
  }
  return chars.join('');
}

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function SiteMark({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-sm font-semibold text-foreground',
        className,
      )}
    >
      {name.replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase()}
    </span>
  );
}

/* -------------------------------------------------------------------------- */

function useVaultStats(entries: Entry[]) {
  return React.useMemo(() => {
    const counts = new Map<string, number>();
    entries.forEach((entry) => counts.set(entry.password, (counts.get(entry.password) ?? 0) + 1));
    const weak = new Set(entries.filter((entry) => score(entry.password) <= 1).map((entry) => entry.id));
    const reused = new Set(entries.filter((entry) => counts.get(entry.password)! > 1).map((entry) => entry.id));
    return { weak, reused };
  }, [entries]);
}

function matchesView(entry: Entry, view: View, stats: ReturnType<typeof useVaultStats>) {
  if (view === 'todos') return true;
  if (view === 'favoritos') return entry.favorite;
  if (view === 'fracas') return stats.weak.has(entry.id);
  if (view === 'reutilizadas') return stats.reused.has(entry.id);
  return entry.folder === view;
}

function viewLabel(view: View) {
  if (view === 'todos') return 'Todos os itens';
  if (view === 'favoritos') return 'Favoritos';
  if (view === 'fracas') return 'Senhas fracas';
  if (view === 'reutilizadas') return 'Senhas reutilizadas';
  return folderLabel(view);
}

function NavItem({
  icon,
  label,
  count,
  active,
  tone,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  count: number;
  active: boolean;
  tone?: 'warning';
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'focus-ring flex h-8 w-full items-center gap-2.5 rounded-md px-2 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
        "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        active && 'bg-accent font-medium text-foreground',
      )}
    >
      <span className={tone === 'warning' && count > 0 ? 'text-warning' : undefined}>{icon}</span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span
        className={cn(
          'text-xs tabular-nums',
          tone === 'warning' && count > 0 ? 'font-medium text-warning' : 'text-muted-foreground',
        )}
      >
        {count}
      </span>
    </button>
  );
}

function Sidebar({
  entries,
  view,
  onViewChange,
  onAdd,
  onLock,
}: {
  entries: Entry[];
  view: View;
  onViewChange: (view: View) => void;
  onAdd: () => void;
  onLock: () => void;
}) {
  const stats = useVaultStats(entries);
  const count = (target: View) => entries.filter((entry) => matchesView(entry, target, stats)).length;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-4 pt-4 pb-3">
        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <LockSimpleIcon weight="bold" className="size-4" />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-semibold leading-tight">Cofre</span>
          <span className="truncate text-xs text-muted-foreground">Marina Costa</span>
        </div>
      </div>
      <div className="px-3 pb-3">
        <Button className="w-full" onClick={onAdd}>
          <PlusIcon />
          Nova senha
        </Button>
      </div>
      <ScrollArea className="min-h-0 flex-1">
        <nav aria-label="Pastas" className="flex flex-col gap-5 px-3 pb-4">
          <div className="flex flex-col gap-0.5">
            <NavItem
              icon={<SquaresFourIcon />}
              label="Todos os itens"
              count={entries.length}
              active={view === 'todos'}
              onClick={() => onViewChange('todos')}
            />
            <NavItem
              icon={<StarIcon />}
              label="Favoritos"
              count={count('favoritos')}
              active={view === 'favoritos'}
              onClick={() => onViewChange('favoritos')}
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="px-2 pb-1 text-xs font-medium text-muted-foreground">Pastas</span>
            {FOLDERS.map((folder) => (
              <NavItem
                key={folder.value}
                icon={folder.icon}
                label={folder.label}
                count={count(folder.value)}
                active={view === folder.value}
                onClick={() => onViewChange(folder.value)}
              />
            ))}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="px-2 pb-1 text-xs font-medium text-muted-foreground">Saúde do cofre</span>
            <NavItem
              icon={<WarningIcon />}
              label="Senhas fracas"
              count={stats.weak.size}
              tone="warning"
              active={view === 'fracas'}
              onClick={() => onViewChange('fracas')}
            />
            <NavItem
              icon={<RecycleIcon />}
              label="Reutilizadas"
              count={stats.reused.size}
              tone="warning"
              active={view === 'reutilizadas'}
              onClick={() => onViewChange('reutilizadas')}
            />
          </div>
        </nav>
      </ScrollArea>
      <div className="flex items-center gap-2 border-t border-border p-3">
        <Text size="xs" tone="muted" className="flex-1">
          Bloqueia após 15 min sem uso.
        </Text>
        <Button variant="outline" size="sm" onClick={onLock}>
          <LockSimpleIcon />
          Bloquear
        </Button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function PasswordGenerator({ onUse }: { onUse: (password: string) => void }) {
  const [options, setOptions] = React.useState<GeneratorOptions>({
    length: 20,
    upper: true,
    digits: true,
    symbols: true,
  });
  const [password, setPassword] = React.useState(() => generatePassword(options));
  const [visible, setVisible] = React.useState(true);

  function change(patch: Partial<GeneratorOptions>) {
    const next = { ...options, ...patch };
    setOptions(next);
    setPassword(generatePassword(next));
  }

  const toggles: { key: 'upper' | 'digits' | 'symbols'; label: string; sample: string }[] = [
    { key: 'upper', label: 'Letras maiúsculas', sample: 'A–Z' },
    { key: 'digits', label: 'Números', sample: '0–9' },
    { key: 'symbols', label: 'Símbolos', sample: '!@#$' },
  ];

  return (
    <section aria-labelledby="gerador" className="flex flex-col gap-5 rounded-xl border border-border p-4 sm:p-5">
      <div className="flex flex-col gap-1">
        <Heading level={2} size="h4" id="gerador" className="text-lg">
          Gerar nova senha
        </Heading>
        <Text size="sm" tone="muted">
          Troque a senha no site primeiro e depois salve a nova aqui.
        </Text>
      </div>
      <PasswordInput
        readOnly
        value={password}
        aria-label="Senha gerada"
        visible={visible}
        onVisibleChange={setVisible}
        autoComplete="off"
        className="font-mono"
        strength={score(password)}
        actions={
          <>
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    aria-label="Gerar outra"
                    onClick={() => setPassword(generatePassword(options))}
                    className="focus-ring flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  />
                }
              >
                <ArrowsClockwiseIcon />
              </TooltipTrigger>
              <TooltipContent>Gerar outra</TooltipContent>
            </Tooltip>
            <CopyButton value={() => password} clearAfter={30_000} className="size-7" />
          </>
        }
      />
      <Slider
        value={options.length}
        min={8}
        max={64}
        onValueChange={(value) => change({ length: Array.isArray(value) ? value[0]! : value })}
      >
        <SliderLabel>Comprimento</SliderLabel>
        <SliderValue />
      </Slider>
      <div className="flex flex-col divide-y divide-border">
        {toggles.map((toggle) => (
          <Label key={toggle.key} className="justify-between py-2.5 font-normal first:pt-0 last:pb-0">
            <span className="flex items-baseline gap-2">
              {toggle.label}
              <span className="font-mono text-xs text-muted-foreground">{toggle.sample}</span>
            </span>
            <Switch
              checked={options[toggle.key]}
              onCheckedChange={(checked) => change({ [toggle.key]: checked })}
            />
          </Label>
        ))}
      </div>
      <div className="flex justify-end">
        <Button variant="outline" onClick={() => onUse(password)}>
          Usar esta senha
        </Button>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function EntryDetail({
  entry,
  stats,
  onBack,
  onChange,
  onDelete,
}: {
  entry: Entry;
  stats: ReturnType<typeof useVaultStats>;
  onBack: () => void;
  onChange: (patch: Partial<Entry>) => void;
  onDelete: () => void;
}) {
  const weak = stats.weak.has(entry.id);
  const reused = stats.reused.has(entry.id);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 pt-4 pb-24 sm:px-8 sm:pt-8">
      <Button variant="ghost" size="sm" className="-ml-2 self-start md:hidden" onClick={onBack}>
        <ArrowLeftIcon />
        Voltar
      </Button>

      <div className="flex items-start gap-4">
        <SiteMark name={entry.name} className="size-12 rounded-lg text-lg" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Heading level={1} size="h3" className="truncate">
            {entry.name}
          </Heading>
          <div className="flex flex-wrap items-center gap-2 text-[0.8125rem] text-muted-foreground">
            <Badge variant="outline">
              <FolderSimpleIcon />
              {folderLabel(entry.folder)}
            </Badge>
            <span>Alterada em {longDate.format(entry.updatedAt)}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-pressed={entry.favorite}
                  aria-label={entry.favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  onClick={() => onChange({ favorite: !entry.favorite })}
                />
              }
            >
              <StarIcon weight={entry.favorite ? 'fill' : 'regular'} />
            </TooltipTrigger>
            <TooltipContent>{entry.favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}</TooltipContent>
          </Tooltip>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Mais ações" />}>
              <DotsThreeIcon weight="bold" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem onClick={() => window.open(entry.url, '_blank', 'noopener')}>
                <ArrowSquareOutIcon />
                Abrir site
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <FolderSimpleIcon />
                  Mover para
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup
                    value={entry.folder}
                    onValueChange={(folder: Folder) => {
                      onChange({ folder });
                      toast(`Movida para ${folderLabel(folder)}`);
                    }}
                  >
                    {FOLDERS.map((folder) => (
                      <DropdownMenuRadioItem key={folder.value} value={folder.value}>
                        {folder.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem destructive onClick={onDelete}>
                <TrashIcon />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {(weak || reused) && (
        <Alert variant="warning">
          <WarningIcon />
          <AlertTitle>{weak ? 'Senha fraca' : 'Senha reutilizada'}</AlertTitle>
          <AlertDescription>
            {weak && reused
              ? 'Ela é curta, previsível e também é usada em outra conta. Gere uma nova abaixo.'
              : weak
                ? 'Ela é curta e previsível. Gere uma nova abaixo.'
                : 'A mesma senha protege outra conta: se uma vazar, as duas ficam expostas.'}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col gap-4">
        <Field label="Usuário">
          <Input
            readOnly
            value={entry.username}
            end={<CopyButton value={entry.username} className="size-7" />}
          />
        </Field>
        <Field label="Senha">
          <PasswordInput
            key={entry.id}
            readOnly
            value={entry.password}
            className="font-mono"
            strength={score(entry.password)}
            actions={<CopyButton value={() => entry.password} clearAfter={30_000} className="size-7" />}
          />
        </Field>
        <Field label="Site">
          <Input
            readOnly
            value={entry.url}
            end={
              <>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="size-7"
                  aria-label={`Abrir ${hostOf(entry.url)}`}
                  render={<a href={entry.url} target="_blank" rel="noreferrer" />}
                >
                  <ArrowSquareOutIcon />
                </Button>
                <CopyButton value={entry.url} className="size-7" />
              </>
            }
          />
        </Field>
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">Notas</span>
          {entry.notes ? (
            <p className="rounded-md bg-muted px-3 py-2.5 text-sm leading-relaxed whitespace-pre-line">{entry.notes}</p>
          ) : (
            <Text size="sm" tone="muted">
              Sem notas.
            </Text>
          )}
        </div>
      </div>

      <PasswordGenerator
        key={entry.id}
        onUse={(password) => {
          onChange({ password, updatedAt: new Date() });
          toast.success('Senha atualizada', {
            description: `Confirme que você também trocou em ${hostOf(entry.url)}.`,
          });
        }}
      />

      <Separator />
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[0.8125rem]">
        <dt className="text-muted-foreground">Criada em</dt>
        <dd>{longDate.format(entry.createdAt)}</dd>
        <dt className="text-muted-foreground">Última alteração</dt>
        <dd>{longDate.format(entry.updatedAt)}</dd>
      </dl>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function AddEntryDialog({
  open,
  onOpenChange,
  defaultFolder,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultFolder: Folder;
  onSave: (entry: Entry) => void;
}) {
  const [password, setPassword] = React.useState('');
  const [visible, setVisible] = React.useState(false);
  const [folder, setFolder] = React.useState<Folder>(defaultFolder);
  const [errors, setErrors] = React.useState<{ name?: string; password?: string }>({});

  React.useEffect(() => {
    if (!open) return;
    setPassword('');
    setVisible(false);
    setFolder(defaultFolder);
    setErrors({});
  }, [open, defaultFolder]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const next: typeof errors = {};
    if (!name) next.name = 'Dê um nome para encontrar depois.';
    if (!password) next.password = 'Digite ou gere uma senha.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    let url = String(data.get('url') ?? '').trim();
    if (url && !/^https?:\/\//.test(url)) url = `https://${url}`;
    onSave({
      id: crypto.randomUUID(),
      name,
      url,
      username: String(data.get('username') ?? '').trim(),
      password,
      folder,
      favorite: false,
      notes: String(data.get('notes') ?? '').trim(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nova senha</DialogTitle>
          <DialogDescription>Fica criptografada no seu cofre e só abre com a senha mestra.</DialogDescription>
        </DialogHeader>
        <form id="nova-senha" noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Nome" error={errors.name}>
            <Input name="name" placeholder="Ex.: Mercado Livre" autoComplete="off" />
          </Field>
          <Field label="Pasta">
            <Select items={FOLDERS} value={folder} onValueChange={(value) => value && setFolder(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FOLDERS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Site" optional className="sm:col-span-2">
            <Input name="url" type="url" inputMode="url" placeholder="mercadolivre.com.br" autoComplete="off" />
          </Field>
          <Field label="Usuário" className="sm:col-span-2">
            <Input name="username" placeholder="E-mail, CPF ou nome de usuário" autoComplete="off" />
          </Field>
          <Field label="Senha" error={errors.password} className="sm:col-span-2">
            <PasswordInput
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              visible={visible}
              onVisibleChange={setVisible}
              autoComplete="new-password"
              className="font-mono"
              strength={password ? score(password) : undefined}
              actions={
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <button
                        type="button"
                        aria-label="Gerar senha forte"
                        onClick={() => {
                          setPassword(generatePassword({ length: 20, upper: true, digits: true, symbols: true }));
                          setVisible(true);
                        }}
                        className="focus-ring flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      />
                    }
                  >
                    <ArrowsClockwiseIcon />
                  </TooltipTrigger>
                  <TooltipContent>Gerar senha forte</TooltipContent>
                </Tooltip>
              }
            />
          </Field>
          <Field label="Notas" optional className="sm:col-span-2">
            <Textarea name="notes" placeholder="Perguntas de segurança, PIN do app, quem mais usa a conta…" />
          </Field>
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancelar</DialogClose>
          <Button type="submit" form="nova-senha">
            Salvar senha
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = React.useState('');
  const [error, setError] = React.useState<string>();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <form
        noValidate
        className="flex w-full max-w-sm flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!value) {
            setError('Digite a senha mestra para abrir o cofre.');
            return;
          }
          onUnlock();
        }}
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <Avatar size="lg">
            <AvatarFallback>MC</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <Heading level={1} size="h3">
              Cofre bloqueado
            </Heading>
            <Text size="sm" tone="muted">
              marina.costa@email.example
            </Text>
          </div>
        </div>
        <Field label="Senha mestra" error={error}>
          <PasswordInput autoFocus value={value} onChange={(event) => setValue(event.target.value)} />
        </Field>
        <Button type="submit" size="lg">
          Desbloquear
        </Button>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function SenhasScreen() {
  const [entries, setEntries] = React.useState(INITIAL_ENTRIES);
  const [view, setView] = React.useState<View>('todos');
  const [query, setQuery] = React.useState('');
  const [selectedId, setSelectedId] = React.useState<string | null>('github');
  const [mobilePane, setMobilePane] = React.useState<'list' | 'detail'>('list');
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [addOpen, setAddOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<Entry | null>(null);
  const [locked, setLocked] = React.useState(false);
  const stats = useVaultStats(entries);

  const term = query.trim().toLowerCase();
  const visible = entries
    .filter((entry) => matchesView(entry, view, stats))
    .filter((entry) => !term || `${entry.name} ${entry.username} ${entry.url}`.toLowerCase().includes(term))
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  const selected = entries.find((entry) => entry.id === selectedId) ?? null;

  function changeView(next: View) {
    setView(next);
    setSheetOpen(false);
    setMobilePane('list');
    const first = entries
      .filter((entry) => matchesView(entry, next, stats))
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))[0];
    if (!selected || !matchesView(selected, next, stats)) setSelectedId(first?.id ?? null);
  }

  function update(id: string, patch: Partial<Entry>) {
    setEntries((current) => current.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  }

  function remove() {
    if (!deleteTarget) return;
    const index = visible.findIndex((entry) => entry.id === deleteTarget.id);
    const neighbor = visible[index + 1] ?? visible[index - 1];
    setEntries((current) => current.filter((entry) => entry.id !== deleteTarget.id));
    if (selectedId === deleteTarget.id) setSelectedId(neighbor?.id ?? null);
    setMobilePane('list');
    toast(`${deleteTarget.name} foi para a lixeira`, { description: 'Itens ficam lá por 30 dias.' });
  }

  if (locked) return <LockScreen onUnlock={() => setLocked(false)} />;

  const sidebar = (
    <Sidebar
      entries={entries}
      view={view}
      onViewChange={changeView}
      onAdd={() => {
        setSheetOpen(false);
        setAddOpen(true);
      }}
      onLock={() => setLocked(true)}
    />
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground">
      <aside className="hidden w-60 shrink-0 bg-surface lg:block">{sidebar}</aside>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="left" className="w-72 gap-0 p-0">
          <SheetTitle className="sr-only">Pastas</SheetTitle>
          {sidebar}
        </SheetContent>
      </Sheet>

      <section
        aria-label={viewLabel(view)}
        className={cn(
          'flex w-full min-w-0 flex-col border-border md:w-80 md:shrink-0 md:border-r xl:w-96',
          mobilePane === 'detail' && 'hidden md:flex',
        )}
      >
        <div className="flex flex-col gap-3 border-b border-border p-3">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label="Abrir pastas"
              onClick={() => setSheetOpen(true)}
            >
              <SidebarSimpleIcon />
            </Button>
            <h2 className="min-w-0 flex-1 truncate px-1 font-sans text-sm font-semibold tracking-normal">
              {viewLabel(view)}
              <span className="ml-2 font-normal text-muted-foreground tabular-nums">{visible.length}</span>
            </h2>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="lg:hidden"
                    aria-label="Nova senha"
                    onClick={() => setAddOpen(true)}
                  />
                }
              >
                <PlusIcon />
              </TooltipTrigger>
              <TooltipContent>Nova senha</TooltipContent>
            </Tooltip>
          </div>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar no cofre"
            aria-label="Buscar no cofre"
            start={<MagnifyingGlassIcon />}
          />
        </div>
        <ScrollArea className="min-h-0 flex-1">
          {visible.length > 0 ? (
            <ul className="flex flex-col gap-0.5 p-2 pb-20">
              {visible.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(entry.id);
                      setMobilePane('detail');
                    }}
                    aria-current={entry.id === selectedId ? 'true' : undefined}
                    className={cn(
                      'focus-ring flex w-full items-center gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-accent',
                      entry.id === selectedId && 'md:bg-accent',
                    )}
                  >
                    <SiteMark name={entry.name} />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium">{entry.name}</span>
                      <span className="truncate text-[0.8125rem] text-muted-foreground">{entry.username}</span>
                    </span>
                    {stats.weak.has(entry.id) || stats.reused.has(entry.id) ? (
                      <WarningIcon className="size-4 shrink-0 text-warning" aria-label="Precisa de atenção" />
                    ) : entry.favorite ? (
                      <StarIcon weight="fill" className="size-3.5 shrink-0 text-muted-foreground" aria-label="Favorito" />
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              className="m-3 border-0 py-16"
              icon={term ? <MagnifyingGlassIcon /> : <FolderSimpleIcon />}
              title={term ? 'Nada encontrado' : 'Pasta vazia'}
              description={
                term
                  ? `Nenhum item de ${viewLabel(view).toLowerCase()} corresponde a “${query.trim()}”.`
                  : view === 'fracas' || view === 'reutilizadas'
                    ? 'Tudo certo por aqui.'
                    : 'As senhas que você salvar nesta pasta aparecem aqui.'
              }
            >
              {term && (
                <Button variant="outline" size="sm" onClick={() => setQuery('')}>
                  Limpar busca
                </Button>
              )}
            </EmptyState>
          )}
        </ScrollArea>
      </section>

      <main className={cn('min-w-0 flex-1', mobilePane === 'list' && 'hidden md:block')}>
        <ScrollArea className="h-full">
          {selected ? (
            <EntryDetail
              entry={selected}
              stats={stats}
              onBack={() => setMobilePane('list')}
              onChange={(patch) => update(selected.id, patch)}
              onDelete={() => {
                setDeleteTarget(selected);
                setDeleteOpen(true);
              }}
            />
          ) : (
            <div className="flex h-dvh items-center justify-center p-6">
              <EmptyState
                className="border-0"
                icon={<LockSimpleIcon />}
                title="Nenhum item selecionado"
                description="Escolha um item na lista para ver usuário, senha e notas."
              />
            </div>
          )}
        </ScrollArea>
      </main>

      <AddEntryDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        defaultFolder={FOLDERS.some((folder) => folder.value === view) ? (view as Folder) : 'pessoal'}
        onSave={(entry) => {
          setEntries((current) => [...current, entry]);
          if (!matchesView(entry, view, stats)) setView(entry.folder);
          setQuery('');
          setSelectedId(entry.id);
          setMobilePane('detail');
          toast.success('Senha salva', { description: `${entry.name} está em ${folderLabel(entry.folder)}.` });
        }}
      />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Mover {deleteTarget?.name} para a lixeira?</AlertDialogTitle>
            <AlertDialogDescription>
              Você pode restaurar o item em até 30 dias. Depois disso, a senha é apagada de vez.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Cancelar</AlertDialogClose>
            <AlertDialogClose render={<Button variant="destructive" />} onClick={remove}>
              Mover para a lixeira
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default function Senhas() {
  return (
    <ExampleFrame current="cofre">
      <SenhasScreen />
    </ExampleFrame>
  );
}
