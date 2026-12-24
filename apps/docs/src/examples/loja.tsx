import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  DescriptionItem,
  DescriptionList,
  EmptyState,
  Field,
  NumberInput,
  RadioCard,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Toggle,
  ToggleGroup,
  cn,
  toast,
} from '@mate-ui/react';
import { HandbagIcon, TrashIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Link, Outlet, Route, Routes, useParams } from 'react-router';
import { ExampleFrame } from './example-frame';

const HOME = '/examples/loja';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const FREE_SHIPPING = 150;

type Pattern = 'lines' | 'dots' | 'waves' | 'checks' | 'bricks' | 'diagonal';

interface Coffee {
  slug: string;
  name: string;
  origin: string;
  notes: string;
  use: 'filtrado' | 'espresso';
  price: number;
  pattern: Pattern;
  isNew?: boolean;
  text: string;
  variety: string;
  process: string;
  altitude: string;
  roast: string;
}

const coffees: Coffee[] = [
  {
    slug: 'seis-da-manha',
    name: 'Seis da manhã',
    origin: 'Sul de Minas',
    notes: 'chocolate ao leite, castanha, caramelo',
    use: 'filtrado',
    price: 46,
    pattern: 'lines',
    text: 'O café de todo dia. Doce, encorpado e difícil de errar: aguenta água quente demais, moagem torta e pressa.',
    variety: 'Catuaí amarelo',
    process: 'Natural',
    altitude: '1.050 m',
    roast: 'Média',
  },
  {
    slug: 'vizinha',
    name: 'Vizinha',
    origin: 'Caparaó',
    notes: 'laranja, mel, chá preto',
    use: 'filtrado',
    price: 58,
    pattern: 'waves',
    isNew: true,
    text: 'Vem de um terreiro a duas curvas da nossa torrefação. É leve e cítrico, melhor sem açúcar e sem conversa nos primeiros goles.',
    variety: 'Catucaí 785',
    process: 'Cereja descascado',
    altitude: '1.280 m',
    roast: 'Clara',
  },
  {
    slug: 'canto-escuro',
    name: 'Canto escuro',
    origin: 'Cerrado Mineiro',
    notes: 'cacau 70%, melaço, nozes',
    use: 'espresso',
    price: 49,
    pattern: 'checks',
    text: 'Feito para a máquina. Crema alta, corpo de xarope e um amargor que termina doce. Fica muito bom com leite.',
    variety: 'Mundo Novo',
    process: 'Natural',
    altitude: '1.100 m',
    roast: 'Média escura',
  },
  {
    slug: 'primeira-agua',
    name: 'Primeira água',
    origin: 'Chapada Diamantina',
    notes: 'frutas amarelas, jasmim, cana',
    use: 'filtrado',
    price: 72,
    pattern: 'dots',
    text: 'Microlote de uma colheita curta, com 40 kg no total. Floral e muito limpo. Use água entre 90 e 92 graus.',
    variety: 'Catuaí vermelho',
    process: 'Lavado',
    altitude: '1.320 m',
    roast: 'Clara',
  },
  {
    slug: 'domingo',
    name: 'Domingo',
    origin: 'Norte Pioneiro',
    notes: 'doce de leite, ameixa, baunilha',
    use: 'espresso',
    price: 54,
    pattern: 'bricks',
    text: 'Um blend que descansa quinze dias antes de sair daqui. Redondo no espresso e bem-vindo na prensa francesa.',
    variety: 'Obatã e Bourbon',
    process: 'Natural e lavado',
    altitude: '780 m',
    roast: 'Média',
  },
  {
    slug: 'quintal',
    name: 'Quintal',
    origin: 'Montanhas do Espírito Santo',
    notes: 'limão-cravo, rapadura, ervas',
    use: 'filtrado',
    price: 61,
    pattern: 'diagonal',
    text: 'Plantado na sombra, entre bananeiras. Tem acidez alta e um fundo de rapadura que aparece quando esfria.',
    variety: 'Arara',
    process: 'Fermentado 48 h',
    altitude: '1.150 m',
    roast: 'Média clara',
  },
];

/** The label art. Ink on paper, from the theme tokens, so dark mode prints the negative. */
function LabelArt({ pattern, id }: { pattern: Pattern; id: string }) {
  // Every tile divides the 112 by 96 label, so no repeat is ever cut.
  const [width, height, shape] = {
    lines: [16, 12, <path d="M0 6h16" strokeWidth="5" />],
    dots: [16, 16, <circle cx="8" cy="8" r="4" fill="currentColor" stroke="none" />],
    waves: [28, 16, <path d="M-14 8c5 8 9 8 14 0s9-8 14 0 9 8 14 0 9-8 14 0" strokeWidth="3" fill="none" />],
    checks: [16, 16, <path d="M0 0h8v8H0zM8 8h8v8H8z" fill="currentColor" stroke="none" />],
    bricks: [28, 24, <path d="M0 6h28M0 18h28M7 6v12M21-6V6M21 18v12" strokeWidth="2.5" fill="none" />],
    diagonal: [16, 16, <path d="M-4 4l8-8M-4 20L20-4M12 20l8-8" strokeWidth="5" />],
  }[pattern] as [number, number, React.ReactNode];
  return (
    <>
      <defs>
        <pattern id={id} x="24" y="74" width={width} height={height} patternUnits="userSpaceOnUse">
          <g stroke="currentColor">{shape}</g>
        </pattern>
      </defs>
      <rect x="24" y="74" width="112" height="96" fill={`url(#${id})`} />
    </>
  );
}

function Bag({ coffee, className }: { coffee: Coffee; className?: string }) {
  const id = React.useId();
  return (
    <svg viewBox="0 0 160 220" className={cn('text-primary-foreground', className)} aria-hidden="true">
      <path d="M16 12h128l4 26v168a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V38z" className="fill-primary" />
      <path d="M12 38h136" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity=".5" />
      <LabelArt pattern={coffee.pattern} id={id} />
      <text
        x="24"
        y="62"
        fill="currentColor"
        fontSize={coffee.name.length > 11 ? 14 : 17}
        style={{ fontFamily: 'var(--typeface-display)', fontWeight: 600 }}
      >
        {coffee.name}
      </text>
      <text x="24" y="192" fill="currentColor" fontSize="9" opacity=".75">
        250 g
      </text>
    </svg>
  );
}

/* Cart ---------------------------------------------------------------------- */

interface Line {
  id: string;
  coffee: Coffee;
  weight: '250' | '1000';
  grind: string;
  quantity: number;
}

const grinds = {
  grao: 'Em grão',
  coado: 'Moído para coador',
  prensa: 'Moído para prensa',
  espresso: 'Moído para espresso',
};

/** A kilo is four bags at the price of three and a half. */
const unitPrice = (coffee: Coffee, weight: Line['weight']) => (weight === '250' ? coffee.price : coffee.price * 3.5);

interface CartValue {
  lines: Line[];
  setLines: React.Dispatch<React.SetStateAction<Line[]>>;
  setOpen: (open: boolean) => void;
}
const CartContext = React.createContext<CartValue | null>(null);
const useCart = () => React.useContext(CartContext)!;

function CartSheet({ open, setOpen, lines, setLines }: CartValue & { open: boolean }) {
  const subtotal = lines.reduce((sum, line) => sum + unitPrice(line.coffee, line.weight) * line.quantity, 0);
  const missing = FREE_SHIPPING - subtotal;
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Sacola</SheetTitle>
          <SheetDescription>
            {lines.length === 0
              ? 'Ainda não há nada aqui.'
              : missing > 0
                ? `Faltam ${money.format(missing)} para o frete grátis.`
                : 'O frete é por nossa conta.'}
          </SheetDescription>
        </SheetHeader>
        {lines.length === 0 ? (
          <EmptyState icon={<HandbagIcon />} title="Sacola vazia" description="Escolha um café da prateleira.">
            <Button onClick={() => setOpen(false)}>Ver os cafés</Button>
          </EmptyState>
        ) : (
          <>
            <ul className="-mx-1 min-h-0 flex-1 divide-y divide-border overflow-y-auto px-1">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-4">
                  <Bag coffee={line.coffee} className="h-20 shrink-0" />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{line.coffee.name}</p>
                        <p className="text-muted-foreground">
                          {line.weight === '250' ? '250 g' : '1 kg'}, {grinds[line.grind as keyof typeof grinds].toLowerCase()}
                        </p>
                      </div>
                      <p className="whitespace-nowrap">
                        {money.format(unitPrice(line.coffee, line.weight) * line.quantity)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <NumberInput
                        size="sm"
                        className="w-28"
                        aria-label={`Quantidade de ${line.coffee.name}`}
                        min={1}
                        max={20}
                        value={line.quantity}
                        onValueChange={(quantity) =>
                          setLines((all) =>
                            all.map((item) => (item.id === line.id ? { ...item, quantity: quantity ?? 1 } : item)),
                          )
                        }
                      />
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Remover ${line.coffee.name}`}
                        onClick={() => setLines((all) => all.filter((item) => item.id !== line.id))}
                      >
                        <TrashIcon />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <SheetFooter className="flex-col items-stretch gap-3 sm:flex-col">
              <p className="flex justify-between font-medium">
                <span>Subtotal</span>
                <span>{money.format(subtotal)}</span>
              </p>
              <Button
                size="lg"
                onClick={() =>
                  toast('Esta loja é um exemplo', { description: 'Nenhum pedido é feito e nada é cobrado.' })
                }
              >
                Fechar pedido
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* Pages --------------------------------------------------------------------- */

function Layout() {
  const [lines, setLines] = React.useState<Line[]>([]);
  const [open, setOpen] = React.useState(false);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const link = 'focus-ring rounded-xs text-sm text-muted-foreground transition-colors hover:text-foreground';

  return (
    <CartContext value={{ lines, setLines, setOpen }}>
      <div className="flex min-h-dvh flex-col">
        <header className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-5 sm:px-6">
          <nav aria-label="Principal" className="flex gap-5">
            <Link to={`${HOME}#cafes`} className={link}>
              Cafés
            </Link>
            <Link to={`${HOME}#duvidas`} className={cn(link, 'max-sm:hidden')}>
              Entrega
            </Link>
          </nav>
          <Link to={HOME} className="type-display focus-ring rounded-xs text-xl whitespace-nowrap">
            Torra Norte
          </Link>
          <Button variant="ghost" size="sm" className="-mr-3 justify-self-end" onClick={() => setOpen(true)}>
            <HandbagIcon />
            <span>
              Sacola{count > 0 && <span className="text-muted-foreground"> ({count})</span>}
            </span>
          </Button>
        </header>
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="bg-primary pb-14 text-primary-foreground">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-x-10 gap-y-3 px-4 py-8 text-sm sm:px-6">
            <p>Torramos às terças. Enviamos às quartas.</p>
            <p>Rua do Porto 48, Guaçuí, ES</p>
          </div>
        </footer>
      </div>
      <CartSheet open={open} setOpen={setOpen} lines={lines} setLines={setLines} />
    </CartContext>
  );
}

const questions = [
  {
    question: 'Quando o café chega?',
    answer: 'A torra sai na terça e o envio na quarta. Sudeste recebe em até 3 dias úteis; as outras regiões, em até 7.',
  },
  {
    question: 'Por quanto tempo ele fica bom?',
    answer: 'Em grão, 60 dias depois da torra. Moído, 15. Guarde no próprio pacote, fechado e longe do fogão.',
  },
  {
    question: 'E se eu não gostar?',
    answer: 'Escreva contando o que não funcionou. Mandamos outro café, sem pedir o primeiro de volta.',
  },
];

function Shop() {
  const [use, setUse] = React.useState('todos');
  const visible = coffees.filter((coffee) => use === 'todos' || coffee.use === use);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <title>Torra Norte</title>
      <div className="flex flex-col gap-6 pt-6 pb-8 sm:pt-12 md:flex-row md:items-end md:justify-between">
        <h1 className="max-w-[17ch] text-4xl leading-[1.05] sm:text-5xl">Seis cafés, torrados esta semana</h1>
        <ToggleGroup
          id="cafes"
          aria-label="Preparo"
          value={[use]}
          onValueChange={(next) => next[0] && setUse(next[0] as string)}
          className="self-start scroll-mt-6 md:self-auto"
        >
          <Toggle value="todos">Todos</Toggle>
          <Toggle value="filtrado">Filtrado</Toggle>
          <Toggle value="espresso">Espresso</Toggle>
        </ToggleGroup>
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-3">
        {visible.map((coffee) => (
          <li key={coffee.slug} className="group relative">
            <div className="relative grid aspect-[4/5] place-items-center rounded-xl bg-surface sm:aspect-square">
              <Bag
                coffee={coffee}
                className="h-3/4 transition-transform duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:-translate-y-1.5"
              />
              {coffee.isNew && (
                <Badge variant="outline" className="absolute top-3 left-3 bg-background">
                  Novo
                </Badge>
              )}
            </div>
            <div className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
              <h2 className="text-base sm:text-lg">
                <Link
                  to={`${HOME}/${coffee.slug}`}
                  className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
                >
                  {coffee.name}
                </Link>
              </h2>
              <p className="text-sm sm:text-base">{money.format(coffee.price)}</p>
            </div>
            <p className="mt-0.5 text-sm text-pretty text-muted-foreground">{coffee.notes}</p>
          </li>
        ))}
      </ul>

      <section id="duvidas" className="grid scroll-mt-6 gap-x-16 gap-y-6 py-20 md:grid-cols-[1fr_2fr] md:py-28">
        <h2 className="text-2xl">Entrega e validade</h2>
        <Accordion defaultValue={[questions[0]!.question]}>
          {questions.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}

function Product() {
  const { slug } = useParams();
  const { setLines, setOpen } = useCart();
  const coffee = coffees.find((item) => item.slug === slug);
  const [weight, setWeight] = React.useState<Line['weight']>('250');
  const [grind, setGrind] = React.useState('grao');
  const [quantity, setQuantity] = React.useState(1);

  if (!coffee) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <title>Torra Norte</title>
        <EmptyState icon={<HandbagIcon />} title="Este café acabou" description="Ou nunca existiu. Veja os que temos.">
          <Button render={<Link to={HOME} />}>Ver os cafés</Button>
        </EmptyState>
      </div>
    );
  }

  function add(event: React.FormEvent) {
    event.preventDefault();
    const id = `${coffee!.slug}-${weight}-${grind}`;
    setLines((all) =>
      all.some((line) => line.id === id)
        ? all.map((line) => (line.id === id ? { ...line, quantity: Math.min(20, line.quantity + quantity) } : line))
        : [...all, { id, coffee: coffee!, weight, grind, quantity }],
    );
    setOpen(true);
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
      <title>{`${coffee.name} - Torra Norte`}</title>
      <Breadcrumb className="py-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to={HOME} />}>Cafés</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{coffee.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-14">
        <div className="grid aspect-square place-items-center rounded-xl bg-surface md:sticky md:top-6">
          <Bag coffee={coffee} className="h-4/5" />
        </div>
        <div>
          <p className="text-muted-foreground">{coffee.origin}</p>
          <h1 className="mt-1 text-4xl leading-[1.05]">{coffee.name}</h1>
          <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-pretty">{coffee.text}</p>

          <form onSubmit={add} className="mt-8 flex flex-col gap-5">
            <RadioGroup
              aria-label="Peso"
              value={weight}
              onValueChange={(value) => setWeight(value as Line['weight'])}
              className="grid gap-3 sm:grid-cols-2"
            >
              <RadioCard value="250" title="250 g" aside={money.format(unitPrice(coffee, '250'))} description="Duas semanas para uma pessoa." />
              <RadioCard value="1000" title="1 kg" aside={money.format(unitPrice(coffee, '1000'))} description="Meio pacote sai de graça." />
            </RadioGroup>
            <div className="grid grid-cols-[1fr_8rem] gap-3">
              <Field label="Moagem">
                <Select items={grinds} value={grind} onValueChange={(value) => value && setGrind(value as string)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(grinds).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Quantidade">
                <NumberInput min={1} max={20} value={quantity} onValueChange={(value) => setQuantity(value ?? 1)} />
              </Field>
            </div>
            <Button type="submit" size="lg">
              Pôr na sacola por {money.format(unitPrice(coffee, weight) * quantity)}
            </Button>
          </form>

          <h2 className="mt-12 mb-1 text-lg">Ficha do café</h2>
          <DescriptionList>
            <DescriptionItem term="Notas">{coffee.notes}</DescriptionItem>
            <DescriptionItem term="Variedade">{coffee.variety}</DescriptionItem>
            <DescriptionItem term="Processo">{coffee.process}</DescriptionItem>
            <DescriptionItem term="Altitude">{coffee.altitude}</DescriptionItem>
            <DescriptionItem term="Torra">{coffee.roast}</DescriptionItem>
          </DescriptionList>
        </div>
      </div>
    </div>
  );
}

export default function Loja() {
  return (
    <ExampleFrame current="loja">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Shop />} />
          <Route path=":slug" element={<Product />} />
        </Route>
      </Routes>
    </ExampleFrame>
  );
}
