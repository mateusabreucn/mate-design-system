'use client';

import {
  DotsThreeIcon,
  DownloadSimpleIcon,
  MagnifyingGlassIcon,
  XIcon,
} from '@phosphor-icons/react';
import * as React from 'react';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { Pagination } from '@/components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type SortDirection,
} from '@/components/ui/table';
import { Toggle, ToggleGroup } from '@/components/ui/toggle-group';
import { Heading } from '@/components/ui/typography';

type Status = 'paid' | 'pending' | 'late';

interface Invoice {
  id: string;
  customer: string;
  due: string;
  amount: number;
  status: Status;
}

const statusInfo: Record<Status, { label: string; tone: BadgeProps['variant'] }> = {
  paid: { label: 'Paga', tone: 'success' },
  pending: { label: 'Em aberto', tone: 'info' },
  late: { label: 'Vencida', tone: 'destructive' },
};

const customers = [
  'Empório Dois Irmãos',
  'Bar do Porto',
  'Joana Prates',
  'Mercado São Bento',
  'Lúcia Hoffmann',
  'Casa Colonial Weber',
  'Rafael Teixeira',
];

const invoices: Invoice[] = Array.from({ length: 23 }, (_, index) => ({
  id: String(2050 - index),
  customer: customers[(index * 3) % customers.length]!,
  due: new Date(Date.UTC(2027, 0, 28 - index)).toISOString(),
  amount: 74.9 + ((index * 7919) % 1800),
  status: (['pending', 'paid', 'paid', 'late', 'paid'] as const)[index % 5]!,
}));

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const day = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const PAGE_SIZE = 8;

/** Tabela com busca, filtro, ordenação, seleção e páginas. Troque `invoices` pelos seus dados. */
export function DataTable() {
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState<Status | 'all'>('all');
  const [sort, setSort] = React.useState<{ key: 'due' | 'amount'; direction: SortDirection }>({
    key: 'due',
    direction: 'desc',
  });
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(new Set());

  const rows = React.useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('pt-BR');
    const sign = sort.direction === 'asc' ? 1 : -1;
    return invoices
      .filter((row) => status === 'all' || row.status === status)
      .filter((row) => !needle || `${row.customer} ${row.id}`.toLocaleLowerCase('pt-BR').includes(needle))
      .sort((a, b) =>
        sort.key === 'amount' ? (a.amount - b.amount) * sign : a.due.localeCompare(b.due) * sign,
      );
  }, [query, status, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const checkedHere = visible.filter((row) => selected.has(row.id)).length;

  function toggle(ids: string[], on: boolean) {
    setSelected((current) => {
      const next = new Set(current);
      for (const id of ids) {
        if (on) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }

  function sortBy(key: 'due' | 'amount') {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'desc' ? 'asc' : 'desc',
    }));
    setPage(1);
  }

  const directionOf = (key: 'due' | 'amount') => (sort.key === key ? sort.direction : 'none');

  return (
    <main className="min-h-dvh bg-background px-4 py-8 text-foreground sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-5">
        <Heading level={1} size="h2">
          Faturas
        </Heading>

        <div className="flex flex-wrap items-center gap-2">
          <Input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            start={<MagnifyingGlassIcon />}
            placeholder="Cliente ou número"
            aria-label="Buscar faturas"
            wrapperClassName="w-full sm:w-64"
          />
          <ToggleGroup
            aria-label="Situação"
            value={[status]}
            onValueChange={(next) => {
              if (!next[0]) return;
              setStatus(next[0] as Status | 'all');
              setPage(1);
            }}
          >
            <Toggle value="all">Todas</Toggle>
            <Toggle value="pending">Em aberto</Toggle>
            <Toggle value="late">Vencidas</Toggle>
          </ToggleGroup>
          <Button variant="outline" className="sm:ml-auto">
            <DownloadSimpleIcon />
            Exportar
          </Button>
        </div>

        {rows.length === 0 ? (
          <EmptyState
            icon={<MagnifyingGlassIcon />}
            title="Nenhuma fatura encontrada"
            description="Confira a busca ou volte para todas as situações."
          >
            <Button
              variant="outline"
              onClick={() => {
                setQuery('');
                setStatus('all');
              }}
            >
              Limpar filtros
            </Button>
          </EmptyState>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-0 pl-0">
                  <Checkbox
                    aria-label="Selecionar esta página"
                    checked={checkedHere > 0 && checkedHere === visible.length}
                    indeterminate={checkedHere > 0 && checkedHere < visible.length}
                    onCheckedChange={(on) => toggle(visible.map((row) => row.id), on)}
                  />
                </TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Situação</TableHead>
                <TableHead sort={directionOf('due')} onSort={() => sortBy('due')}>
                  Vencimento
                </TableHead>
                <TableHead
                  className="text-right"
                  sort={directionOf('amount')}
                  onSort={() => sortBy('amount')}
                >
                  Valor
                </TableHead>
                <TableHead className="w-0 pr-0">
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((row) => (
                <TableRow key={row.id} data-state={selected.has(row.id) ? 'selected' : undefined}>
                  <TableCell className="pl-0">
                    <Checkbox
                      aria-label={`Selecionar fatura ${row.id}`}
                      checked={selected.has(row.id)}
                      onCheckedChange={(on) => toggle([row.id], on)}
                    />
                  </TableCell>
                  <TableCell className="min-w-40">
                    <span className="font-medium">{row.customer}</span>
                    <span className="block text-[0.8125rem] text-muted-foreground">nº {row.id}</span>
                  </TableCell>
                  <TableCell>
                    <Badge marker variant={statusInfo[row.status].tone}>
                      {statusInfo[row.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{day.format(new Date(row.due))}</TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    {money.format(row.amount)}
                  </TableCell>
                  <TableCell className="pr-0">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button variant="ghost" size="icon-sm" aria-label={`Ações da fatura ${row.id}`}>
                            <DotsThreeIcon weight="bold" />
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Abrir fatura</DropdownMenuItem>
                        <DropdownMenuItem>Enviar lembrete</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem destructive>Cancelar fatura</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        <div className="flex min-h-9 flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          {selected.size > 0 ? (
            <div className="flex items-center gap-2">
              <span>
                {selected.size} {selected.size === 1 ? 'selecionada' : 'selecionadas'}
              </span>
              <Button size="sm">Enviar lembrete</Button>
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label="Limpar seleção"
                onClick={() => setSelected(new Set())}
              >
                <XIcon />
              </Button>
            </div>
          ) : (
            <span>
              {rows.length} {rows.length === 1 ? 'fatura' : 'faturas'}
            </span>
          )}
          {pageCount > 1 && <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />}
        </div>
      </div>
    </main>
  );
}
