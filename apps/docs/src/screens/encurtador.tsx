import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CopyButton,
  DatePicker,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  Field,
  Heading,
  Input,
  Kbd,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Stat,
  StatChange,
  StatGroup,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  Toggle,
  ToggleGroup,
  cn,
  toast,
} from '@mate-ui/react';
import {
  ArrowSquareOutIcon,
  ArrowsClockwiseIcon,
  CopyIcon,
  DotsThreeIcon,
  GlobeSimpleIcon,
  LinkSimpleIcon,
  MagnifyingGlassIcon,
  PauseIcon,
  PlayIcon,
  TrashIcon,
} from '@phosphor-icons/react';
import * as React from 'react';
import { ExampleFrame } from '../examples/example-frame';

type Status = 'ativo' | 'pausado' | 'expirado';

interface ShortLink {
  id: string;
  domain: string;
  slug: string;
  destination: string;
  clicks: number;
  createdAt: Date;
  expiresAt: Date | null;
  status: Status;
}

const DOMAINS = [
  { value: 'mate.example', label: 'mate.example' },
  { value: 'go.mate.example', label: 'go.mate.example' },
  { value: 'mrn.link', label: 'mrn.link' },
];

const STATUS: Record<Status, { label: string; variant: 'success' | 'warning' | 'neutral' }> = {
  ativo: { label: 'Ativo', variant: 'success' },
  pausado: { label: 'Pausado', variant: 'warning' },
  expirado: { label: 'Expirado', variant: 'neutral' },
};

const FILTERS = [
  { value: 'todos', label: 'Todos' },
  { value: 'ativo', label: 'Ativos' },
  { value: 'pausado', label: 'Pausados' },
  { value: 'expirado', label: 'Expirados' },
];

const CLICKS_7D = [212, 348, 301, 276, 402, 455, 437];

function daysFromNow(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

const INITIAL_LINKS: ShortLink[] = [
  {
    id: '1',
    domain: 'go.mate.example',
    slug: 'workshop-figma',
    destination: 'https://docs.google.com/forms/d/e/1FAIpQLSc8kW2/viewform',
    clicks: 412,
    createdAt: daysFromNow(-1),
    expiresAt: daysFromNow(5),
    status: 'ativo',
  },
  {
    id: '2',
    domain: 'mate.example',
    slug: 'cv',
    destination: 'https://marinacosta.example/curriculo-2026.pdf',
    clicks: 1284,
    createdAt: daysFromNow(-3),
    expiresAt: null,
    status: 'ativo',
  },
  {
    id: '3',
    domain: 'mrn.link',
    slug: 'palestra-tdc',
    destination: 'https://speakerdeck.com/marinacosta/design-systems-na-pratica',
    clicks: 857,
    createdAt: daysFromNow(-9),
    expiresAt: null,
    status: 'ativo',
  },
  {
    id: '4',
    domain: 'mate.example',
    slug: 'agenda',
    destination: 'https://cal.com/marinacosta/conversa-30min',
    clicks: 236,
    createdAt: daysFromNow(-14),
    expiresAt: daysFromNow(3),
    status: 'ativo',
  },
  {
    id: '5',
    domain: 'mate.example',
    slug: 'portfolio',
    destination: 'https://marinacosta.example/projetos',
    clicks: 3920,
    createdAt: daysFromNow(-41),
    expiresAt: null,
    status: 'ativo',
  },
  {
    id: '6',
    domain: 'mate.example',
    slug: 'newsletter',
    destination: 'https://blog.marinacosta.example/p/edicao-12',
    clicks: 64,
    createdAt: daysFromNow(-52),
    expiresAt: null,
    status: 'pausado',
  },
  {
    id: '7',
    domain: 'go.mate.example',
    slug: 'black-friday',
    destination: 'https://loja.estudio.example/colecao/black-friday-2025',
    clicks: 2310,
    createdAt: daysFromNow(-370),
    expiresAt: daysFromNow(-360),
    status: 'expirado',
  },
];

const numberFormat = new Intl.NumberFormat('pt-BR');
const shortDate = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });
const longDate = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });

function formatDate(date: Date) {
  return date.getFullYear() === new Date().getFullYear() ? shortDate.format(date) : longDate.format(date);
}

function splitUrl(value: string) {
  try {
    const url = new URL(value);
    return { host: url.host.replace(/^www\./, ''), path: `${url.pathname}${url.search}`.replace(/\/$/, '') };
  } catch {
    return { host: value, path: '' };
  }
}

function randomSlug() {
  const alphabet = 'abcdefghijkmnpqrstuvwxyz23456789';
  return Array.from(crypto.getRandomValues(new Uint8Array(6)), (byte) => alphabet[byte % alphabet.length]).join('');
}

function shortUrl(link: Pick<ShortLink, 'domain' | 'slug'>) {
  return `https://${link.domain}/${link.slug}`;
}

/* -------------------------------------------------------------------------- */

function ClicksChart() {
  const max = Math.max(...CLICKS_7D);
  const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' });
  return (
    <div className="flex h-7 items-end gap-1 max-sm:hidden" aria-hidden="true">
      {CLICKS_7D.map((clicks, index) => (
        <span
          key={index}
          title={`${weekday.format(daysFromNow(index - 6))}: ${numberFormat.format(clicks)} cliques`}
          className={cn('w-1.5 rounded-[2px]', index === CLICKS_7D.length - 1 ? 'bg-primary' : 'bg-primary/25')}
          style={{ height: `${Math.max(12, (clicks / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}

function Stats({ links }: { links: ShortLink[] }) {
  const active = links.filter((link) => link.status === 'ativo');
  const top = [...links].sort((a, b) => b.clicks - a.clicks)[0];
  const soon = daysFromNow(7);
  const expiring = active.filter((link) => link.expiresAt && link.expiresAt <= soon);
  const total7d = CLICKS_7D.reduce((sum, clicks) => sum + clicks, 0);

  return (
    <section aria-label="Resumo">
      <StatGroup>
        <Stat label="Links ativos" value={active.length} hint={`de ${links.length} criados`} />
        <Stat
          label="Cliques em 7 dias"
          value={
            <span className="flex items-end justify-between gap-3">
              {numberFormat.format(total7d)}
              <ClicksChart />
            </span>
          }
          hint={
            <>
              <StatChange direction="up" tone="positive">
                12%
              </StatChange>{' '}
              na semana
            </>
          }
        />
        <Stat
          label="Mais acessado"
          value={<span className="font-mono text-[0.9375rem]">{top ? `${top.domain}/${top.slug}` : 'Nenhum'}</span>}
          hint={top ? `${numberFormat.format(top.clicks)} cliques` : 'Nenhum clique ainda'}
        />
        <Stat
          label="Expiram em breve"
          value={<span className={cn(expiring.length > 0 && 'text-warning')}>{expiring.length}</span>}
          hint={expiring.length > 0 ? expiring.map((link) => link.slug).join(', ') : 'Nos próximos 7 dias'}
        />
      </StatGroup>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function ShortenForm({ links, onCreate }: { links: ShortLink[]; onCreate: (link: ShortLink) => void }) {
  const [destination, setDestination] = React.useState('');
  const [domain, setDomain] = React.useState('mate.example');
  const [slug, setSlug] = React.useState('');
  const [expiresAt, setExpiresAt] = React.useState<Date | null>(null);
  const [errors, setErrors] = React.useState<{ destination?: string; slug?: string }>({});
  const [pending, setPending] = React.useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};

    let url: URL | null = null;
    try {
      url = new URL(destination.trim());
    } catch {
      url = null;
    }
    if (!destination.trim()) next.destination = 'Cole o endereço para onde o link deve levar.';
    else if (!url || !/^https?:$/.test(url.protocol)) next.destination = 'Use um endereço completo, começando com https://';

    const cleanSlug = slug.trim().toLowerCase();
    if (cleanSlug && !/^[a-z0-9-]+$/.test(cleanSlug)) next.slug = 'Use só letras, números e hífen.';
    else if (cleanSlug && links.some((link) => link.domain === domain && link.slug === cleanSlug))
      next.slug = `${domain}/${cleanSlug} já está em uso.`;

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPending(true);
    window.setTimeout(() => {
      const link: ShortLink = {
        id: crypto.randomUUID(),
        domain,
        slug: cleanSlug || randomSlug(),
        destination: url!.toString(),
        clicks: 0,
        createdAt: new Date(),
        expiresAt,
        status: 'ativo',
      };
      onCreate(link);
      setPending(false);
      setDestination('');
      setSlug('');
      setExpiresAt(null);
      toast.success('Link criado', {
        description: `${link.domain}/${link.slug} já está no ar.`,
        actionProps: {
          children: 'Copiar link',
          onClick: () => navigator.clipboard?.writeText(shortUrl(link)),
        },
      });
    }, 700);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Encurtar link</CardTitle>
        <CardDescription>Cole um endereço longo e compartilhe uma versão curta.</CardDescription>
      </CardHeader>
      <CardContent>
        <form noValidate onSubmit={submit} className="grid gap-4 md:grid-cols-12">
          <Field label="URL de destino" error={errors.destination} className="md:col-span-12">
            <Input
              type="url"
              inputMode="url"
              autoComplete="off"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              placeholder="https://exemplo.com.br/um-endereco-bem-longo"
              start={<GlobeSimpleIcon />}
            />
          </Field>
          <Field label="Domínio" className="md:col-span-3">
            <Select items={DOMAINS} value={domain} onValueChange={(value) => value && setDomain(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DOMAINS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Apelido" optional error={errors.slug} className="md:col-span-5">
            <Input
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              placeholder="gerado se vazio"
              autoComplete="off"
              start={<span>{domain}/</span>}
            />
          </Field>
          <Field label="Expira em" optional className="md:col-span-4">
            <DatePicker value={expiresAt} onValueChange={setExpiresAt} min={new Date()} presets />
          </Field>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between md:col-span-12">
            <Text size="sm" tone="muted">
              Sem data de expiração, o link fica ativo até você pausar.
            </Text>
            <Button type="submit" loading={pending} className="sm:min-w-32">
              <LinkSimpleIcon />
              Encurtar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */

function LinkActions({
  link,
  onToggle,
  onRenew,
  onDelete,
}: {
  link: ShortLink;
  onToggle: () => void;
  onRenew: () => void;
  onDelete: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon-sm" aria-label={`Ações de ${link.domain}/${link.slug}`} />}
      >
        <DotsThreeIcon weight="bold" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem
          onClick={() => {
            navigator.clipboard?.writeText(shortUrl(link));
            toast('Link copiado', { description: shortUrl(link) });
          }}
        >
          <CopyIcon />
          Copiar link curto
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => window.open(link.destination, '_blank', 'noopener')}>
          <ArrowSquareOutIcon />
          Abrir destino
        </DropdownMenuItem>
        {link.status === 'expirado' ? (
          <DropdownMenuItem onClick={onRenew}>
            <ArrowsClockwiseIcon />
            Renovar por 30 dias
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={onToggle}>
            {link.status === 'ativo' ? <PauseIcon /> : <PlayIcon />}
            {link.status === 'ativo' ? 'Pausar' : 'Reativar'}
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive onClick={onDelete}>
          <TrashIcon />
          Excluir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function LinksTable({
  links,
  onChange,
  onDelete,
}: {
  links: ShortLink[];
  onChange: (id: string, patch: Partial<ShortLink>) => void;
  onDelete: (link: ShortLink) => void;
}) {
  return (
    <div className="overflow-hidden rounded-xl bg-surface">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-4">Link</TableHead>
            <TableHead className="hidden md:table-cell">Destino</TableHead>
            <TableHead className="text-right">Cliques</TableHead>
            <TableHead className="hidden sm:table-cell">Criado em</TableHead>
            <TableHead className="hidden sm:table-cell">Status</TableHead>
            <TableHead className="w-12 pr-3">
              <span className="sr-only">Ações</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {links.map((link) => {
            const { host, path } = splitUrl(link.destination);
            const status = STATUS[link.status];
            return (
              <TableRow key={link.id}>
                <TableCell className="max-w-56 pl-4">
                  <div className="flex items-center gap-0.5">
                    <a
                      href={shortUrl(link)}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate rounded-xs font-mono text-[0.8125rem] font-medium underline-offset-4 hover:underline"
                    >
                      {link.domain}/{link.slug}
                    </a>
                    <CopyButton value={shortUrl(link)} className="size-7 shrink-0 text-muted-foreground" />
                  </div>
                  <div className="truncate text-xs text-muted-foreground md:hidden">
                    {host}
                    {path}
                  </div>
                  {link.status !== 'ativo' && (
                    <Badge variant={status.variant} className="mt-1.5 sm:hidden">
                      {status.label}
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="hidden max-w-80 md:table-cell">
                  <div className="truncate" title={link.destination}>
                    <span>{host}</span>
                    <span className="text-muted-foreground">{path}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">{numberFormat.format(link.clicks)}</TableCell>
                <TableCell className="hidden whitespace-nowrap sm:table-cell">
                  <div>{formatDate(link.createdAt)}</div>
                  {link.expiresAt && link.status !== 'expirado' && (
                    <div className="text-xs text-muted-foreground">Expira {formatDate(link.expiresAt)}</div>
                  )}
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant={status.variant}>{status.label}</Badge>
                </TableCell>
                <TableCell className="pr-3 text-right">
                  <LinkActions
                    link={link}
                    onToggle={() => {
                      const status = link.status === 'ativo' ? 'pausado' : 'ativo';
                      onChange(link.id, { status });
                      toast(status === 'pausado' ? 'Link pausado' : 'Link reativado', {
                        description:
                          status === 'pausado'
                            ? `Quem abrir ${link.domain}/${link.slug} verá uma página de link indisponível.`
                            : `${link.domain}/${link.slug} voltou a redirecionar.`,
                      });
                    }}
                    onRenew={() => {
                      onChange(link.id, { status: 'ativo', expiresAt: daysFromNow(30) });
                      toast.success('Link renovado', { description: `Ativo até ${longDate.format(daysFromNow(30))}.` });
                    }}
                    onDelete={() => onDelete(link)}
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function EncurtadorScreen() {
  const [links, setLinks] = React.useState(INITIAL_LINKS);
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState(['todos']);
  const [pendingDelete, setPendingDelete] = React.useState<ShortLink | null>(null);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const searchRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (event.key !== '/' || target.closest('input, textarea, [contenteditable]')) return;
      event.preventDefault();
      searchRef.current?.focus();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const term = query.trim().toLowerCase();
  const visible = links.filter(
    (link) =>
      (filter[0] === 'todos' || link.status === filter[0]) &&
      (!term || `${link.domain}/${link.slug} ${link.destination}`.toLowerCase().includes(term)),
  );

  function update(id: string, patch: Partial<ShortLink>) {
    setLinks((current) => current.map((link) => (link.id === id ? { ...link, ...patch } : link)));
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    const removed = pendingDelete;
    const index = links.findIndex((link) => link.id === removed.id);
    setLinks((current) => current.filter((link) => link.id !== removed.id));
    toast('Link excluído', {
      description: `${removed.domain}/${removed.slug} parou de funcionar.`,
      actionProps: {
        children: 'Desfazer',
        onClick: () =>
          setLinks((current) => {
            const next = [...current];
            next.splice(index, 0, removed);
            return next;
          }),
      },
    });
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <LinkSimpleIcon weight="bold" className="size-4" />
            </span>
            <span className="text-[0.9375rem] font-semibold tracking-tight">mate.example</span>
          </div>
          <nav className="hidden items-center gap-1 sm:flex" aria-label="Principal">
            {['Links', 'Domínios', 'Configurações'].map((item, index) => (
              <a
                key={item}
                href="#"
                onClick={(event) => event.preventDefault()}
                aria-current={index === 0 ? 'page' : undefined}
                className="focus-ring rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground md:inline">Marina Costa</span>
            <Avatar size="sm">
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pt-8 pb-24 sm:px-6 sm:pt-10">
        <div className="flex flex-col gap-1">
          <Heading level={1} size="h2">
            Links
          </Heading>
          <Text tone="muted">Encurte, acompanhe os cliques e pause o que não deve mais circular.</Text>
        </div>

        <Stats links={links} />

        <ShortenForm links={links} onCreate={(link) => setLinks((current) => [link, ...current])} />

        <section className="flex flex-col gap-4" aria-labelledby="links-recentes">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-baseline gap-2">
              <Heading level={2} size="h4" id="links-recentes">
                Links recentes
              </Heading>
              <span className="text-sm text-muted-foreground">{visible.length}</span>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Input
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar por link ou destino"
                aria-label="Buscar links"
                start={<MagnifyingGlassIcon />}
                end={query ? undefined : <Kbd className="mr-1">/</Kbd>}
                wrapperClassName="sm:w-72"
              />
              <ToggleGroup
                value={filter}
                onValueChange={(next) => next.length > 0 && setFilter(next)}
                aria-label="Filtrar por status"
                className="w-full sm:w-fit max-sm:[&>*]:flex-1"
              >
                {FILTERS.map((item) => (
                  <Toggle key={item.value} value={item.value}>
                    {item.label}
                  </Toggle>
                ))}
              </ToggleGroup>
            </div>
          </div>

          {visible.length > 0 ? (
            <LinksTable
              links={visible}
              onChange={update}
              onDelete={(link) => {
                setPendingDelete(link);
                setDeleteOpen(true);
              }}
            />
          ) : links.length === 0 ? (
            <EmptyState
              icon={<LinkSimpleIcon />}
              title="Nenhum link ainda"
              description="Os links que você encurtar aparecem aqui, com cliques e status."
            />
          ) : (
            <EmptyState
              icon={<MagnifyingGlassIcon />}
              title="Nenhum link encontrado"
              description={
                term
                  ? `Nada corresponde a “${query.trim()}” nesse filtro.`
                  : 'Nenhum link com esse status.'
              }
            >
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('');
                  setFilter(['todos']);
                }}
              >
                Limpar filtros
              </Button>
            </EmptyState>
          )}
        </section>
      </main>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Excluir {pendingDelete?.domain}/{pendingDelete?.slug}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              O link para de funcionar na hora e o histórico de{' '}
              {numberFormat.format(pendingDelete?.clicks ?? 0)} cliques é apagado.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Manter link</AlertDialogClose>
            <AlertDialogClose render={<Button variant="destructive" />} onClick={confirmDelete}>
              Excluir link
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default function Encurtador() {
  return (
    <ExampleFrame current="encurtador">
      <EncurtadorScreen />
    </ExampleFrame>
  );
}
