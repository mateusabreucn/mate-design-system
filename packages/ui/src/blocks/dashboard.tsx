'use client';

import {
  ChartBarIcon,
  GearIcon,
  HouseIcon,
  PackageIcon,
  PlusIcon,
  ReceiptIcon,
  TruckIcon,
  UsersIcon,
} from '@phosphor-icons/react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Stat, StatChange, StatGroup } from '@/components/ui/stat';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Heading } from '@/components/ui/typography';

const orders: { id: string; customer: string; total: string; status: string; tone: BadgeProps['variant'] }[] = [
  { id: '1048', customer: 'Joana Prates', total: 'R$ 186,00', status: 'Separando', tone: 'warning' },
  { id: '1047', customer: 'Empório Dois Irmãos', total: 'R$ 1.240,00', status: 'Enviado', tone: 'info' },
  { id: '1046', customer: 'Rafael Teixeira', total: 'R$ 74,90', status: 'Entregue', tone: 'success' },
  { id: '1045', customer: 'Lúcia Hoffmann', total: 'R$ 312,50', status: 'Entregue', tone: 'success' },
  { id: '1044', customer: 'Bar do Porto', total: 'R$ 890,00', status: 'Cancelado', tone: 'destructive' },
];

const stock = [
  { name: 'Caderno pautado A5', left: 18, max: 120 },
  { name: 'Envelope kraft', left: 64, max: 80 },
  { name: 'Caneta nanquim', left: 41, max: 100 },
];

/** Painel com navegação lateral. No celular a lateral vira um painel deslizante. */
export function Dashboard() {
  return (
    <SidebarLayout>
      <Sidebar>
        <SidebarHeader>
          <Avatar size="sm">
            <AvatarFallback className="bg-primary text-primary-foreground">PB</AvatarFallback>
          </Avatar>
          <span className="truncate text-sm font-medium">Papelaria Barreto</span>
        </SidebarHeader>
        <SidebarContent aria-label="Principal">
          <SidebarGroup>
            <SidebarItem href="#inicio" active icon={<HouseIcon />}>
              Início
            </SidebarItem>
            <SidebarItem href="#pedidos" icon={<ReceiptIcon />} badge={12}>
              Pedidos
            </SidebarItem>
            <SidebarItem href="#entregas" icon={<TruckIcon />} badge={3}>
              Entregas
            </SidebarItem>
          </SidebarGroup>
          <SidebarGroup label="Loja">
            <SidebarItem href="#produtos" icon={<PackageIcon />}>
              Produtos
            </SidebarItem>
            <SidebarItem href="#clientes" icon={<UsersIcon />}>
              Clientes
            </SidebarItem>
            <SidebarItem href="#relatorios" icon={<ChartBarIcon />}>
              Relatórios
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="px-2">
          <ul className="w-full">
            <SidebarItem href="#ajustes" icon={<GearIcon />}>
              Ajustes da loja
            </SidebarItem>
          </ul>
        </SidebarFooter>
      </Sidebar>

      <main className="mx-auto flex w-full max-w-5xl min-w-0 flex-1 flex-col gap-8 px-4 py-5 sm:px-8 sm:py-8">
        <header className="flex items-center gap-2">
          <SidebarTrigger className="-ml-2" />
          <Heading level={1} size="h3" className="flex-1">
            Hoje na loja
          </Heading>
          <Button>
            <PlusIcon />
            Novo pedido
          </Button>
        </header>

        <StatGroup>
          <Stat
            label="Vendas"
            value="R$ 2.703"
            hint={
              <>
                <StatChange direction="up" tone="positive">
                  12%
                </StatChange>{' '}
                que ontem
              </>
            }
          />
          <Stat label="Pedidos" value="23" hint="12 para separar" />
          <Stat
            label="Tempo até o envio"
            value="4 h 10"
            hint={
              <>
                <StatChange direction="down" tone="positive">
                  35 min
                </StatChange>{' '}
                na semana
              </>
            }
          />
        </StatGroup>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <section aria-labelledby="ultimos-pedidos" className="min-w-0">
            <div className="mb-1 flex items-center justify-between">
              <Heading id="ultimos-pedidos" size="h4">
                Últimos pedidos
              </Heading>
              <Button variant="ghost" size="sm" render={<a href="#pedidos" />}>
                Ver todos
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-0">Pedido</TableHead>
                  <TableHead>Situação</TableHead>
                  <TableHead className="pr-0 text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="pl-0">
                      <span className="font-medium">{order.customer}</span>
                      <span className="block text-[0.8125rem] text-muted-foreground">
                        nº {order.id}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge marker variant={order.tone}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-0 text-right whitespace-nowrap">
                      {order.total}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>

          <section
            aria-labelledby="estoque"
            className="flex h-fit flex-col gap-5 rounded-xl bg-surface p-5"
          >
            <Heading id="estoque" size="h4">
              Estoque
            </Heading>
            {stock.map((product) => (
              <Progress
                key={product.name}
                value={product.left}
                max={product.max}
                getAriaValueText={() => `${product.left} de ${product.max}`}
                className="grid-cols-[1fr_auto]"
              >
                <ProgressLabel className="font-normal">{product.name}</ProgressLabel>
                <ProgressValue>{() => `${product.left} un.`}</ProgressValue>
              </Progress>
            ))}
            <Button variant="outline" size="sm" className="self-start">
              Repor estoque
            </Button>
          </section>
        </div>
      </main>
    </SidebarLayout>
  );
}
