import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  Input,
  Progress,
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toggle,
  ToggleGroup,
  cn,
  toast,
} from '@mate-ui/react';
import { CheckIcon, MinusIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Link, NavLink, Outlet, Route, Routes } from 'react-router';
import { ExampleFrame } from './example-frame';

const HOME = '/examples/prumo';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const container = 'mx-auto w-full max-w-6xl px-4 sm:px-6';

/** A plumb line: the name of the product, and its logo. */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 24" className={cn('h-6 w-4 fill-current', className)} aria-hidden="true">
      <path d="M7.25 0h1.5v9h-1.5zM3 9h10l-1 6-4 9-4-9z" />
    </svg>
  );
}

function Layout() {
  const link = ({ isActive }: { isActive: boolean }) =>
    cn(
      'focus-ring rounded-xs text-sm text-muted-foreground transition-colors hover:text-foreground',
      isActive && 'font-medium text-foreground',
    );
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className={cn(container, 'flex h-14 items-center gap-6')}>
          <Link to={HOME} className="type-display focus-ring flex items-center gap-2 rounded-xs text-lg text-brand">
            <Mark />
            Prumo
          </Link>
          <nav aria-label="Principal" className="ml-auto flex items-center gap-5">
            <NavLink to={HOME} end className={(state) => cn(link(state), 'max-sm:hidden')}>
              Produto
            </NavLink>
            <NavLink to={`${HOME}/precos`} className={link}>
              Preços
            </NavLink>
            <NavLink to={`${HOME}/contato`} className={link}>
              Contato
            </NavLink>
          </nav>
          <Button size="sm" className="max-sm:hidden" render={<Link to={`${HOME}/precos`} />}>
            Testar grátis
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border">
        <div className={cn(container, 'flex flex-wrap justify-between gap-x-10 gap-y-2 pt-8 pb-20 text-sm text-muted-foreground')}>
          <p>Prumo Tecnologia, Joinville, SC</p>
          <p>Feito por quem já foi mestre de obras.</p>
        </div>
      </footer>
    </div>
  );
}

/* The product, live --------------------------------------------------------- */

const initialTasks = [
  { id: 1, label: 'Concretar laje do 3º pavimento', team: 'Estrutura', done: true },
  { id: 2, label: 'Passar conduítes do 2º pavimento', team: 'Elétrica', done: true },
  { id: 3, label: 'Assentar alvenaria, fachada norte', team: 'Alvenaria', done: false },
  { id: 4, label: 'Conferir entrega de aço', team: 'Compras', done: false },
  { id: 5, label: 'Fotografar escoramento', team: 'Segurança', done: false },
];

const crew = [
  { name: 'Alvenaria', people: 9, expected: 9 },
  { name: 'Elétrica', people: 3, expected: 4 },
  { name: 'Estrutura', people: 11, expected: 11 },
];

function Diary() {
  const [tasks, setTasks] = React.useState(initialTasks);
  const done = tasks.filter((task) => task.done).length;
  return (
    <div className="rounded-xl bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="text-lg">Residencial Ipê</h2>
        <p className="text-sm text-muted-foreground">Quarta-feira, sol, 24 graus</p>
      </div>
      <Tabs defaultValue="tarefas" className="mt-4">
        <TabsList>
          <TabsTrigger value="tarefas">Tarefas</TabsTrigger>
          <TabsTrigger value="equipe">Equipe</TabsTrigger>
          <TabsTrigger value="custos">Custos</TabsTrigger>
        </TabsList>
        <TabsContent value="tarefas" className="min-h-72 pt-4">
          <div className="mb-3 flex items-center gap-4 text-sm">
            <Progress value={(done / tasks.length) * 100} aria-label="Tarefas do dia" className="flex-1" />
            <span aria-live="polite">
              {done} de {tasks.length}
            </span>
          </div>
          <ul className="divide-y divide-border">
            {tasks.map((task) => (
              <li key={task.id}>
                <label className="flex cursor-pointer items-center gap-3 py-2.5 text-sm">
                  <Checkbox
                    checked={task.done}
                    onCheckedChange={(checked) =>
                      setTasks((all) => all.map((item) => (item.id === task.id ? { ...item, done: checked } : item)))
                    }
                  />
                  <span className={cn('min-w-0 flex-1', task.done && 'text-muted-foreground line-through')}>
                    {task.label}
                  </span>
                  <span className="shrink-0 text-muted-foreground max-sm:hidden">{task.team}</span>
                </label>
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="equipe" className="min-h-72 pt-4">
          <ul className="divide-y divide-border text-sm">
            {crew.map((team) => (
              <li key={team.name} className="flex items-center justify-between gap-4 py-3">
                <span className="font-medium">{team.name}</span>
                <span className="flex items-center gap-4">
                  {team.people} de {team.expected}
                  <Badge marker variant={team.people < team.expected ? 'warning' : 'success'} className="w-20">
                    {team.people < team.expected ? 'Falta 1' : 'Completa'}
                  </Badge>
                </span>
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="custos" className="min-h-72 pt-4">
          <StatGroup>
            <Stat
              label="Gasto no mês"
              value="R$ 184 mil"
              hint={
                <>
                  <StatChange direction="down" tone="positive">
                    6%
                  </StatChange>{' '}
                  do previsto
                </>
              }
            />
            <Stat label="A pagar esta semana" value="R$ 31 mil" hint="4 notas" />
          </StatGroup>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const features = [
  {
    title: 'O diário se escreve sozinho',
    text: 'Quem está na obra marca o que fez e tira a foto. O Prumo junta clima, equipe e horário, e fecha o diário às 18h.',
  },
  {
    title: 'Funciona sem sinal',
    text: 'No subsolo ou na estrada, tudo fica guardado no celular e sobe quando a internet volta. Nada se perde.',
  },
  {
    title: 'A nota bate com a entrega',
    text: 'Fotografe a nota fiscal no recebimento. Se a quantidade não confere com o pedido, você sabe antes de pagar.',
  },
];

function Product() {
  return (
    <>
      <title>Prumo</title>
      <div className={cn(container, 'grid items-center gap-x-14 gap-y-12 py-14 lg:grid-cols-[1fr_1.15fr] lg:py-24')}>
        <div>
          <h1 className="text-4xl leading-[1.04] sm:text-5xl">Saiba o que aconteceu na obra hoje</h1>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-pretty text-muted-foreground">
            O Prumo é o diário de obra que a equipe preenche em dois minutos, e que você lê sem precisar ligar para
            ninguém.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button size="lg" render={<Link to={`${HOME}/precos`} />}>
              Testar grátis
            </Button>
            <Button size="lg" variant="outline" render={<Link to={`${HOME}/contato`} />}>
              Falar com a gente
            </Button>
          </div>
        </div>
        <Diary />
      </div>

      <section className="bg-surface" aria-label="Recursos">
        <div className={cn(container, 'divide-y divide-border py-10 md:py-16')}>
          {features.map((feature) => (
            <div key={feature.title} className="grid gap-x-14 gap-y-2 py-8 md:grid-cols-2">
              <h2 className="text-2xl">{feature.title}</h2>
              <p className="max-w-[52ch] text-lg leading-relaxed text-pretty text-muted-foreground">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground" aria-label="Depoimento">
        <figure className={cn(container, 'py-20 md:py-28')}>
          <blockquote className="type-display max-w-3xl text-3xl leading-snug text-balance">
            Eu tinha sete grupos de mensagem para três obras. Hoje abro o Prumo com o café e já sei onde preciso ir.
          </blockquote>
          <figcaption className="mt-6">Dalva Kruger, engenheira na Kruger e Filhos</figcaption>
        </figure>
      </section>
    </>
  );
}

/* Prices -------------------------------------------------------------------- */

const plans = [
  { id: 'solo', name: 'Uma obra', month: 89, text: 'Para quem toca uma por vez.' },
  { id: 'construtora', name: 'Construtora', month: 249, text: 'Até dez obras e equipe sem limite.' },
  { id: 'grupo', name: 'Grupo', month: 690, text: 'Obras sem limite, com suporte por telefone.' },
] as const;

const compare: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: 'Obras ativas', values: ['1', '10', 'Sem limite'] },
  { label: 'Diário e fotos', values: [true, true, true] },
  { label: 'Uso sem internet', values: [true, true, true] },
  { label: 'Conferência de notas', values: [false, true, true] },
  { label: 'Relatório para o cliente', values: [false, true, true] },
  { label: 'Integração com ERP', values: [false, false, true] },
];

function Prices() {
  const [period, setPeriod] = React.useState('ano');
  const yearly = period === 'ano';
  return (
    <div className={cn(container, 'py-14 md:py-20')}>
      <title>Preços - Prumo</title>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl sm:text-5xl">Preços</h1>
          <p className="mt-3 text-lg text-muted-foreground">Trinta dias grátis em qualquer plano, sem cartão.</p>
        </div>
        <ToggleGroup
          aria-label="Cobrança"
          value={[period]}
          onValueChange={(next) => next[0] && setPeriod(next[0] as string)}
        >
          <Toggle value="mes">Por mês</Toggle>
          <Toggle value="ano">Por ano, 2 meses grátis</Toggle>
        </ToggleGroup>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => {
          const main = plan.id === 'construtora';
          return (
            <Card key={plan.id} className={cn('justify-between', main && 'bg-primary text-primary-foreground')}>
              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription className={cn(main && 'text-primary-foreground')}>{plan.text}</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  <span className="type-display text-4xl">
                    {money.format(yearly ? (plan.month * 10) / 12 : plan.month)}
                  </span>{' '}
                  por mês
                </p>
                <p className="mt-1 text-sm">
                  {yearly ? `${money.format(plan.month * 10)} cobrados uma vez por ano` : 'Cancele quando quiser'}
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={main ? 'outline' : 'primary'}
                  onClick={() => toast('Este site é um exemplo', { description: 'Nenhum teste é iniciado.' })}
                >
                  <span className={cn(main && 'text-foreground')}>Testar {plan.name}</span>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <h2 className="mt-20 mb-5 text-2xl">O que cada plano inclui</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Recurso</TableHead>
            {plans.map((plan) => (
              <TableHead key={plan.id}>{plan.name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {compare.map((row) => (
            <TableRow key={row.label}>
              <TableCell className="font-medium">{row.label}</TableCell>
              {row.values.map((value, index) => (
                <TableCell key={plans[index]!.id}>
                  {typeof value === 'string' ? (
                    value
                  ) : value ? (
                    <CheckIcon aria-label="Incluído" weight="bold" className="size-4" />
                  ) : (
                    <MinusIcon aria-label="Não incluído" className="size-4 text-muted-foreground" />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/* Contact ------------------------------------------------------------------- */

const sizes = { '1': 'Uma obra', '2-10': 'De 2 a 10 obras', '10+': 'Mais de 10 obras' };

function Contact() {
  const [sending, setSending] = React.useState(false);
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSending(false);
    form.reset();
    toast.success('Mensagem simulada', { description: 'Este site é um exemplo do Mate. Nada foi enviado.' });
  }
  return (
    <div className={cn(container, 'grid gap-x-16 gap-y-10 py-14 md:grid-cols-2 md:py-20')}>
      <title>Contato - Prumo</title>
      <div>
        <h1 className="text-4xl leading-[1.05] sm:text-5xl">Conte sobre a sua obra</h1>
        <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-pretty text-muted-foreground">
          Quem responde é alguém que já trabalhou em canteiro. Em geral, no mesmo dia.
        </p>
      </div>
      <form onSubmit={send} className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nome">
            <Input name="name" autoComplete="name" required />
          </Field>
          <Field label="E-mail">
            <Input name="email" type="email" autoComplete="email" required />
          </Field>
        </div>
        <Field label="Tamanho">
          <Select name="size" items={sizes} defaultValue="1">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(sizes).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="O que mais dá trabalho hoje?">
          <Textarea name="message" rows={5} required />
        </Field>
        <Button type="submit" size="lg" loading={sending} className="self-start">
          Enviar mensagem
        </Button>
      </form>
    </div>
  );
}

export default function Prumo() {
  return (
    <ExampleFrame current="prumo">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Product />} />
          <Route path="precos" element={<Prices />} />
          <Route path="contato" element={<Contact />} />
          <Route path="*" element={<Product />} />
        </Route>
      </Routes>
    </ExampleFrame>
  );
}
