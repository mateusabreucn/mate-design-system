import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  DateRangePicker,
  DescriptionItem,
  DescriptionList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  Input,
  NumberInput,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  cn,
  toast,
  type DateRange,
} from '@mate-ui/react';
import { InfoIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { ExampleFrame } from './example-frame';

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const day = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' });
const DAY = 86_400_000;

type View = 'vale' | 'mata' | 'rio';

interface Room {
  id: string;
  name: string;
  view: View;
  text: string;
  guests: number;
  size: string;
  bed: string;
  price: number;
}

const rooms: Room[] = [
  {
    id: 'nascente',
    name: 'Quarto Nascente',
    view: 'vale',
    text: 'O sol entra às seis e não pede licença. Tem uma mesa na janela, boa para quem finge que vai trabalhar.',
    guests: 2,
    size: '22 m²',
    bed: 'Cama de casal',
    price: 380,
  },
  {
    id: 'mata',
    name: 'Quarto da Mata',
    view: 'mata',
    text: 'O mais silencioso. Fica nos fundos, encostado nas árvores, e nele a noite é escura de verdade.',
    guests: 3,
    size: '28 m²',
    bed: 'Casal e solteiro',
    price: 440,
  },
  {
    id: 'rio',
    name: 'Casa do Rio',
    view: 'rio',
    text: 'Uma casa inteira a duzentos metros da principal, com fogão a lenha e o rio passando embaixo da varanda.',
    guests: 5,
    size: '74 m²',
    bed: 'Dois quartos',
    price: 890,
  },
];

/** Same rules as the table on the page: March to June, August to November, and the rest. */
function seasonRate(month: number) {
  if (month >= 2 && month <= 5) return 1;
  if (month >= 7 && month <= 10) return 1.1;
  return 1.3;
}

/** Friday and Saturday nights cost 25% more. */
function quote(room: Room, from: Date, to: Date) {
  let total = 0;
  let nights = 0;
  for (let time = from.getTime(); time < to.getTime() - DAY / 2; time += DAY) {
    // Noon keeps the weekday right across a clock change.
    const night = new Date(time + DAY / 2);
    const isWeekend = night.getDay() === 5 || night.getDay() === 6;
    total += room.price * seasonRate(night.getMonth()) * (isWeekend ? 1.25 : 1);
    nights += 1;
  }
  return { total: Math.round(total), nights };
}

/** Sun by day, moon and stars in dark mode. Hills are the text color in steps. */
function Sky({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} className="fill-primary dark:hidden" />
      <g className="hidden fill-primary dark:block">
        <path d={`M${cx} ${cy - r}a${r} ${r} 0 1 0 ${r} ${r}a${r * 0.8} ${r * 0.8} 0 0 1 ${-r} ${-r}z`} />
        {[
          [-3.4, -0.6],
          [-3.9, 1.6],
          [1.9, 1.7],
          [2.6, -1.2],
          [4.4, 0.9],
        ].map(([dx, dy]) => (
          <circle key={dx} cx={cx + dx! * r} cy={cy + dy! * r} r={r * 0.06} />
        ))}
      </g>
    </>
  );
}

function Landscape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <Sky cx={935} cy={150} r={58} />
      <g className="fill-primary">
        <path opacity=".1" d="M0 330c150-90 260-60 380-10s230-120 400-130 220 110 360 90 200-90 300-60v400H0z" />
        <path opacity=".22" d="M0 410c120-20 240-90 390-60s240 90 400 50 230-110 370-80 190 60 280 30v270H0z" />
        <path opacity=".5" d="M0 500c180-70 330-50 480-10s320 40 480-20 330-70 480-10v160H0z" />
        <path d="M0 570c200-30 420-50 640-20s480 40 800-20v90H0z" />
      </g>
      {/* The house, with its lights on. */}
      <g transform="translate(500 499)">
        <path d="M0 26 46 0l46 26v40H0z" className="fill-primary" />
        <path d="M18 34h14v14H18zM60 34h14v14H60z" className="fill-primary-foreground" />
      </g>
    </svg>
  );
}

const views: Record<View, React.ReactNode> = {
  vale: (
    <>
      <Sky cx={215} cy={92} r={26} />
      <path opacity=".18" d="M0 170c60-40 110-30 160 0s90-20 160-10v120H0z" />
      <path opacity=".5" d="M0 215c70-30 130-20 190 5s90 0 130-15v75H0z" />
      <path d="M0 250c90-25 210-20 320 0v30H0z" />
    </>
  ),
  mata: (
    <>
      <Sky cx={92} cy={70} r={18} />
      <path opacity=".18" d="M-20 280 30 118l50 162zM96 280l58-196 58 196zM208 280l52-172 52 172z" />
      <path opacity=".5" d="M34 280l48-140 48 140zM166 280l46-128 46 128z" />
      <path d="M-34 280 16 176l50 104zM104 280l40-84 40 84zM250 280l54-118 54 118z" />
    </>
  ),
  rio: (
    <>
      <Sky cx={236} cy={78} r={22} />
      <path opacity=".22" d="M0 150c80-50 160-40 320-6v60H0z" />
      <path opacity=".5" d="M0 190c90-16 200-10 320 4v14H0z" />
      <g fill="none" strokeWidth="6" className="stroke-primary">
        <path d="M-10 226c20-12 40-12 60 0s40 12 60 0 40-12 60 0 40 12 60 0 40-12 60 0 40 12 60 0" />
        <path d="M-40 250c20-12 40-12 60 0s40 12 60 0 40-12 60 0 40 12 60 0 40-12 60 0 40 12 60 0" />
        <path d="M-10 274c20-12 40-12 60 0s40 12 60 0 40-12 60 0 40 12 60 0 40-12 60 0 40 12 60 0" />
      </g>
    </>
  ),
};

/** What you see from each room, through its window. */
function WindowView({ view }: { view: View }) {
  return (
    <svg viewBox="0 0 320 280" className="w-full rounded-xl bg-surface fill-primary" aria-hidden="true">
      {views[view]}
      <path d="M160 0v280M0 140h320" className="stroke-background" strokeWidth="10" />
    </svg>
  );
}

const seasons = [
  { name: 'Baixa', months: 'Março a junho', week: 'Preço da página', note: 'Terças com a trilha guiada incluída' },
  { name: 'Média', months: 'Agosto a novembro', week: 'Mais 10%', note: 'Floração dos ipês em agosto' },
  { name: 'Alta', months: 'Julho e dezembro a fevereiro', week: 'Mais 30%', note: 'Reserve com um mês de antecedência' },
];

export default function Pousada() {
  const [today] = React.useState(() => new Date(new Date().setHours(0, 0, 0, 0)));
  const [range, setRange] = React.useState<DateRange | null>(null);
  const [guests, setGuests] = React.useState(2);
  const [booking, setBooking] = React.useState<Room | null>(null);
  const [open, setOpen] = React.useState(false);
  const [sending, setSending] = React.useState(false);

  const from = range?.from;
  const to = range?.to;
  const hasDates = Boolean(from && to && to.getTime() > from.getTime());

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSending(false);
    setOpen(false);
    toast.success('Pedido de reserva simulado', { description: 'Esta pousada é um exemplo do Mate.' });
  }

  return (
    <ExampleFrame current="pousada">
      <title>Casa do Vale</title>
      <div className="relative overflow-hidden bg-surface">
        <Landscape className="absolute inset-x-0 bottom-0 h-[26rem] w-full sm:h-[34rem]" />
        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <p className="type-display text-lg">Casa do Vale</p>
          <nav aria-label="Principal" className="flex gap-5 text-sm">
            <a href="#quartos" className="focus-ring rounded-xs">
              Quartos
            </a>
            <a href="#temporadas" className="focus-ring rounded-xs">
              Temporadas
            </a>
            <a href="#chegar" className="focus-ring rounded-xs max-sm:hidden">
              Como chegar
            </a>
          </nav>
        </header>
        <div className="relative mx-auto h-[38rem] w-full max-w-6xl px-4 pt-10 sm:h-[42rem] sm:px-6 sm:pt-16">
          <h1 className="max-w-[13ch] text-5xl leading-none sm:text-7xl">Três quartos e um vale</h1>
          <p className="mt-5 max-w-[38ch] text-lg text-pretty">
            Uma pousada pequena em São Bento do Sapucaí. Sem televisão, com café até o meio-dia.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <section
          id="datas"
          aria-label="Datas"
          className="relative -mt-14 grid scroll-mt-6 gap-4 rounded-xl bg-popover p-4 shadow-popup sm:grid-cols-[1fr_9rem_auto] sm:items-end sm:p-5"
        >
          <Field label="Chegada e saída">
            <DateRangePicker size="lg" value={range} onValueChange={setRange} min={today} placeholder="Escolha as datas" />
          </Field>
          <Field label="Hóspedes">
            <NumberInput size="lg" min={1} max={5} value={guests} onValueChange={(value) => setGuests(value ?? 1)} />
          </Field>
          <Button size="lg" render={<a href="#quartos" />}>
            Ver quartos
          </Button>
        </section>

        <main>
          <section id="quartos" className="scroll-mt-8 py-20 md:py-28">
            <h2 className="text-3xl">Quartos</h2>
            <p className="mt-2 mb-12 text-muted-foreground" aria-live="polite">
              {hasDates
                ? `De ${day.format(from!)} a ${day.format(to!)}, para ${guests} ${guests === 1 ? 'pessoa' : 'pessoas'}.`
                : 'Preços da baixa temporada, de domingo a quinta. Escolha as datas para ver o total.'}
            </p>
            <ul className="flex flex-col gap-16 md:gap-20">
              {rooms.map((room, index) => {
                const fits = room.guests >= guests;
                const price = hasDates ? quote(room, from!, to!) : null;
                return (
                  <li key={room.id} className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
                    <div className={cn(index % 2 === 1 && 'md:order-2', !fits && 'opacity-40')}>
                      <WindowView view={room.view} />
                    </div>
                    <div>
                      <h3 className="text-2xl">{room.name}</h3>
                      <p className="mt-2 max-w-[46ch] text-pretty text-muted-foreground">{room.text}</p>
                      <DescriptionList className="mt-4 max-w-sm">
                        <DescriptionItem term="Hóspedes">Até {room.guests}</DescriptionItem>
                        <DescriptionItem term="Tamanho">{room.size}</DescriptionItem>
                        <DescriptionItem term="Camas">{room.bed}</DescriptionItem>
                      </DescriptionList>
                      <div className="mt-6 flex items-center gap-5">
                        {hasDates ? (
                          <Button
                            disabled={!fits}
                            onClick={() => {
                              setBooking(room);
                              setOpen(true);
                            }}
                          >
                            Reservar
                          </Button>
                        ) : (
                          <Button variant="outline" render={<a href="#datas" />}>
                            Escolher datas
                          </Button>
                        )}
                        <p>
                          {!fits ? (
                            <span className="text-muted-foreground">Pequeno para {guests} pessoas</span>
                          ) : price ? (
                            <>
                              <span className="font-medium">{money.format(price.total)}</span>{' '}
                              <span className="text-muted-foreground">
                                por {price.nights} {price.nights === 1 ? 'noite' : 'noites'}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="font-medium">{money.format(room.price)}</span>{' '}
                              <span className="text-muted-foreground">por noite</span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="temporadas" className="scroll-mt-8">
            <h2 className="mb-6 text-3xl">Temporadas</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Temporada</TableHead>
                  <TableHead>Meses</TableHead>
                  <TableHead>Preço</TableHead>
                  <TableHead>Bom saber</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {seasons.map((season) => (
                  <TableRow key={season.name}>
                    <TableCell className="font-medium">{season.name}</TableCell>
                    <TableCell className="whitespace-nowrap">{season.months}</TableCell>
                    <TableCell className="whitespace-nowrap">{season.week}</TableCell>
                    <TableCell className="text-muted-foreground">{season.note}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="mt-3 text-sm text-muted-foreground">Sextas e sábados custam 25% a mais o ano todo.</p>
          </section>

          <section id="chegar" className="grid scroll-mt-8 gap-x-16 gap-y-6 py-20 md:grid-cols-[1fr_2fr] md:py-28">
            <h2 className="text-3xl">Como chegar</h2>
            <div className="flex max-w-[60ch] flex-col gap-4 text-lg leading-relaxed">
              <p>
                De São Paulo são três horas. Os últimos nove quilômetros são de terra, bem cuidada, e qualquer carro
                passa. Do ônibus, buscamos na rodoviária se você avisar um dia antes.
              </p>
              <Alert className="text-sm">
                <InfoIcon />
                <AlertTitle>O celular para de funcionar na ponte</AlertTitle>
                <AlertDescription>Baixe o mapa antes de sair. Na casa há wi-fi.</AlertDescription>
              </Alert>
            </div>
          </section>
        </main>
      </div>

      <footer className="bg-primary pb-14 text-primary-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-x-10 gap-y-2 px-4 py-8 text-sm sm:px-6">
          <p>Casa do Vale, estrada do Paiol, km 9</p>
          <p>Aberta desde 2011</p>
        </div>
      </footer>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form onSubmit={send} className="contents">
            <DialogHeader>
              <DialogTitle>{booking?.name}</DialogTitle>
              <DialogDescription>
                {booking && hasDates && (
                  <>
                    De {day.format(from!)} a {day.format(to!)}, {money.format(quote(booking, from!, to!).total)} no total.
                  </>
                )}
              </DialogDescription>
            </DialogHeader>
            <Field label="Nome">
              <Input name="name" autoComplete="name" required />
            </Field>
            <Field label="E-mail" description="A confirmação chega por aqui.">
              <Input name="email" type="email" autoComplete="email" required />
            </Field>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" loading={sending}>
                Pedir reserva
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </ExampleFrame>
  );
}
