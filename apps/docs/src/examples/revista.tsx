import {
  Button,
  CopyButton,
  EmptyState,
  Field,
  Input,
  Separator,
  Toggle,
  ToggleGroup,
  cn,
  toast,
} from '@mate-ui/react';
import { ArrowLeftIcon, NewspaperIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Link, Outlet, Route, Routes, useParams } from 'react-router';
import { ExampleFrame } from './example-frame';

const HOME = '/examples/revista';

type Stone = 'onda' | 'losango' | 'escada' | 'leque' | 'grade';
type Topic = 'Ruas' | 'Transporte' | 'Moradia' | 'Comida';

interface Article {
  slug: string;
  title: string;
  lead: string;
  author: string;
  topic: Topic;
  minutes: number;
  stone: Stone;
  body: (string | { quote: string } | { title: string })[];
}

const articles: Article[] = [
  {
    slug: 'quem-cuida-do-chao',
    title: 'Quem cuida do chão',
    lead: 'Os calceteiros que ainda assentam pedra por pedra, e o que a cidade perde quando eles param.',
    author: 'Ivone Prado',
    topic: 'Ruas',
    minutes: 6,
    stone: 'onda',
    body: [
      'Seu Anselmo trabalha de joelhos há trinta e um anos. Na mão direita, um martelo de cabo curto. Na esquerda, uma pedra que ele gira duas vezes antes de decidir o lado. O gesto dura menos de um segundo e define se a calçada vai durar dez anos ou seis meses.',
      'O segredo, diz ele, não está na pedra. Está na areia de baixo, que ninguém vê e quase ninguém paga para fazer direito. Quando o buraco aparece, a culpa é da chuva, da raiz, do salto alto. Raramente de quem mandou economizar na base.',
      { title: 'Um ofício sem escola' },
      'Não há curso para aprender a cortar pedra na calçada. Aprende-se olhando, e os que olhavam estão envelhecendo. A equipe de Anselmo já teve quatorze pessoas. Hoje são três, e o mais novo tem cinquenta e dois.',
      { quote: 'A pedra boa você ouve. Ela responde diferente quando encaixa.' },
      'Quando a prefeitura troca o mosaico por concreto, a conta fecha no primeiro ano. O concreto é rápido, é plano e não pede ninguém de joelhos. Também não se conserta: quebra inteiro e se refaz inteiro, com máquina, barulho e interdição.',
      'O mosaico é o contrário. Tira-se uma pedra, tira-se dez, e a rua continua aberta. É uma tecnologia de manutenção, não de inauguração, e talvez por isso esteja sumindo.',
      'No fim da tarde, Anselmo joga água sobre o trecho pronto. O desenho aparece de uma vez, preto e branco, como uma fotografia revelada. Amanhã alguém vai pisar ali sem olhar. Ele acha ótimo. Calçada que ninguém nota, diz, é calçada bem feita.',
    ],
  },
  {
    slug: 'a-ultima-linha-da-noite',
    title: 'A última linha da noite',
    lead: 'Uma volta completa no ônibus das 0h40, com quem fecha a cidade e com quem abre.',
    author: 'Caio Mendonça',
    topic: 'Transporte',
    minutes: 8,
    stone: 'escada',
    body: [
      'O 0h40 sai com onze pessoas e um bolo. O bolo vai no colo de uma confeiteira que fechou a cozinha à meia-noite e entrega às seis, do outro lado da cidade. Ela vai dormir na casa da irmã porque, se voltar para casa, não chega a tempo.',
      'O motorista conhece quase todos pelo ponto. Não pelo nome: pelo ponto. A do hospital, o do mercado, os dois da portaria. Quando um falta, ele espera uns segundos a mais.',
      { quote: 'De dia eu levo gente. De noite eu levo sempre os mesmos.' },
      'Na volta, às quatro, o ônibus é outro. Entram padeiros, feirantes, a primeira turma da limpeza. Os que terminam o dia e os que começam dividem o mesmo banco por alguns quilômetros, sem se falar.',
      'A linha já foi cortada duas vezes por falta de passageiros. Nas duas, voltou por causa de uma lista feita à mão, com nome, horário e motivo. Onze nomes bastaram.',
    ],
  },
  {
    slug: 'o-predio-que-virou-rua',
    title: 'O prédio que virou rua',
    lead: 'Em um conjunto dos anos 60, os corredores têm nome, vaso de planta e disputa de vaga.',
    author: 'Ivone Prado',
    topic: 'Moradia',
    minutes: 7,
    stone: 'grade',
    body: [
      'No quarto andar, o corredor se chama Rua das Palmeiras. Não está em mapa nenhum, mas a carta chega. O carteiro aprendeu, e quando ele tira férias as moradoras explicam ao substituto.',
      'Os arquitetos desenharam passagens largas porque imaginavam que as pessoas conversariam ali. Foi das poucas previsões da época que deram certo, embora não do jeito planejado. Há cadeira, samambaia, varal de criança e uma mesa de dominó com escala.',
      { title: 'Largura é política' },
      'A nova lei permite corredores com metade daquela medida. Cabe a mudança, cabe a maca, cabe a norma. Não cabe a cadeira.',
      'Dona Neide mede a diferença de outro jeito: no prédio da filha, ela não sabe o nome de ninguém. Tem elevador rápido, portaria digital e um corredor onde só se passa.',
    ],
  },
  {
    slug: 'meio-dia-em-ponto',
    title: 'Meio-dia em ponto',
    lead: 'O prato feito resiste ao aplicativo, ao aluguel e ao preço do feijão. Fomos perguntar como.',
    author: 'Tereza Akemi',
    topic: 'Comida',
    minutes: 5,
    stone: 'leque',
    body: [
      'Às onze e quarenta ainda há mesa. Às onze e cinquenta e cinco, não. A cozinha solta cento e vinte pratos em uma hora e dez, com quatro pessoas e um fogão que todos chamam pelo apelido.',
      'O preço está escrito a giz, e o giz é estratégia: muda duas vezes por mês, conforme o feijão. Cliente antigo olha o quadro antes de olhar o cardápio.',
      { quote: 'Se eu mudar o tempero, a fila me avisa em um dia.' },
      'O aplicativo foi testado por três semanas. A comida chegava fria, a taxa levava o lucro e a conversa sumia. Voltaram ao balcão e ao caderno.',
    ],
  },
  {
    slug: 'sombra-tem-dono',
    title: 'Sombra tem dono',
    lead: 'Mapeamos quarenta quarteirões ao sol das duas. As árvores acabam onde a renda acaba.',
    author: 'Caio Mendonça',
    topic: 'Ruas',
    minutes: 9,
    stone: 'losango',
    body: [
      'Andamos quarenta quarteirões com um termômetro, sempre às duas da tarde. A diferença entre a rua mais fresca e a mais quente foi de nove graus. Entre elas, doze minutos a pé.',
      'Não é preciso o termômetro para saber de que lado se está. Basta olhar onde as pessoas andam: no meio da calçada, onde há árvore, ou coladas ao muro, onde só há a faixa de sombra do próprio muro.',
      { title: 'Plantar é a parte fácil' },
      'Uma muda custa pouco. Regar por dois anos, proteger do carro e negociar com a fiação é o que custa. Nos bairros em que isso foi feito, houve quase sempre alguém com tempo para ligar e reclamar.',
      'A árvore adulta é uma reclamação que deu certo. Vista assim, a sombra deixa de ser paisagem e vira registro de quem foi ouvido.',
    ],
  },
];

const topics: ('Tudo' | Topic)[] = ['Tudo', 'Ruas', 'Transporte', 'Moradia', 'Comida'];

const tiles: Record<Stone, { width: number; height: number; art: React.ReactNode }> = {
  // The Copacabana promenade.
  onda: {
    width: 120,
    height: 60,
    art: <path d="M0 30C20 0 40 0 60 30s40 30 60 0v30C100 90 80 90 60 60S20 30 0 60zM0-30C20-60 40-60 60-30s40 30 60 0V0C100 30 80 30 60 0S20-30 0 0z" />,
  },
  losango: { width: 60, height: 60, art: <path d="M30 0 60 30 30 60 0 30zM30 18 18 30l12 12 12-12z" fillRule="evenodd" /> },
  escada: { width: 60, height: 60, art: <path d="M0 0h20v20h20v20h20v20H40V40H20V20H0z" /> },
  leque: {
    width: 80,
    height: 40,
    art: <path d="M0 40a40 40 0 0 1 80 0H64a24 24 0 0 0-48 0zM32 40a8 8 0 0 1 16 0z" />,
  },
  grade: { width: 50, height: 50, art: <path d="M0 0h50v50H0zM8 8v34h34V8zM18 18h14v14H18z" fillRule="evenodd" /> },
};

/** Portuguese pavement, black and white by nature. */
function Pavement({ stone, scale = 1, className }: { stone: Stone; scale?: number; className?: string }) {
  const id = React.useId();
  const tile = tiles[stone];
  return (
    <svg className={cn('w-full rounded-xl bg-surface', className)} aria-hidden="true">
      <defs>
        <pattern
          id={id}
          width={tile.width}
          height={tile.height}
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          <g className="fill-primary">{tile.art}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-surface pb-14">
        <div className="mx-auto grid w-full max-w-6xl items-end gap-8 px-4 py-12 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="text-2xl">Uma carta por mês</h2>
            <p className="mt-1 max-w-[44ch] text-muted-foreground">
              O texto principal da edição e nada mais. Sai no primeiro domingo.
            </p>
          </div>
          <form
            className="flex items-end gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              event.currentTarget.reset();
              toast.success('Assinatura simulada', { description: 'Esta revista é um exemplo do Mate.' });
            }}
          >
            <Field label="E-mail" className="flex-1">
              <Input type="email" name="email" autoComplete="email" required />
            </Field>
            <Button type="submit">Assinar</Button>
          </form>
        </div>
      </footer>
    </div>
  );
}

function ArticleLink({ article, children }: { article: Article; children: React.ReactNode }) {
  return (
    <Link
      to={`${HOME}/${article.slug}`}
      className="underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
    >
      {children}
    </Link>
  );
}

const byline = (article: Article) => `${article.author}, ${article.minutes} min de leitura`;

function Cover() {
  const [topic, setTopic] = React.useState<string>('Tudo');
  const [main, ...rest] = articles;
  const list = topic === 'Tudo' ? rest : articles.filter((article) => article.topic === topic);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
      <title>Calçada</title>
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pt-4 pb-2 sm:pt-6">
        <h1 className="-ml-[0.04em] text-brand text-[clamp(3.75rem,17vw,11.5rem)] leading-none">Calçada</h1>
        <p className="max-w-[24ch] text-sm text-muted-foreground sm:pb-9">
          Revista sobre a cidade vista de baixo. Edição 14, dezembro.
        </p>
      </header>

      <article className="group relative mt-4">
        <Pavement stone={main!.stone} scale={1.6} className="h-64 sm:h-[26rem]" />
        <div className="mt-5 grid gap-x-10 gap-y-2 md:grid-cols-[1fr_1fr]">
          <h2 className="text-4xl leading-[1.04] sm:text-5xl">
            <ArticleLink article={main!}>{main!.title}</ArticleLink>
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-pretty">{main!.lead}</p>
            <p className="mt-2 text-sm text-muted-foreground">{byline(main!)}</p>
          </div>
        </div>
      </article>

      <Separator className="my-12" />

      <div className="mb-8 overflow-x-auto py-1">
        <ToggleGroup
          aria-label="Tema"
          value={[topic]}
          onValueChange={(next) => next[0] && setTopic(next[0] as string)}
        >
          {topics.map((item) => (
            <Toggle key={item} value={item}>
              {item}
            </Toggle>
          ))}
        </ToggleGroup>
      </div>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {list.map((article) => (
          <li key={article.slug} className="group relative">
            <article className="grid grid-cols-[6rem_1fr] gap-5 md:grid-cols-[9rem_1fr]">
              <Pavement stone={article.stone} scale={0.8} className="h-24 md:h-36" />
              <div>
                <h2 className="text-xl leading-tight md:text-2xl">
                  <ArticleLink article={article}>{article.title}</ArticleLink>
                </h2>
                <p className="mt-1.5 text-[0.9375rem] text-pretty text-muted-foreground">{article.lead}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{byline(article)}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArticlePage() {
  const { slug } = useParams();
  const index = articles.findIndex((item) => item.slug === slug);
  const article = articles[index];
  if (!article) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <title>Calçada</title>
        <EmptyState icon={<NewspaperIcon />} title="Texto não encontrado" description="Ele pode ter mudado de edição.">
          <Button render={<Link to={HOME} />}>Ver a capa</Button>
        </EmptyState>
      </div>
    );
  }
  const next = articles[(index + 1) % articles.length]!;

  return (
    <article>
      <title>{`${article.title} - Calçada`}</title>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to={HOME} className="type-display focus-ring rounded-xs text-xl text-brand">
          Calçada
        </Link>
        <Button variant="ghost" size="sm" className="-mr-3" render={<Link to={HOME} />}>
          <ArrowLeftIcon />
          Capa
        </Button>
      </div>
      <header className="mx-auto w-full max-w-3xl px-4 pt-8 sm:px-6 md:pt-14">
        <h1 className="text-5xl leading-none sm:text-6xl">{article.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-pretty text-muted-foreground">{article.lead}</p>
        <div className="mt-6 flex items-center justify-between gap-4 text-sm">
          <p>{byline(article)}</p>
          <CopyButton
            size="sm"
            variant="outline"
            value={() => window.location.href}
          >
            Copiar link
          </CopyButton>
        </div>
      </header>
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <Pavement key={article.stone} stone={article.stone} scale={1.4} className="h-48 sm:h-72" />
      </div>
      <div className="mx-auto flex w-full max-w-[40rem] flex-col gap-6 px-4 pb-20 text-lg leading-[1.7] sm:px-0">
        {article.body.map((block) =>
          typeof block === 'string' ? (
            <p key={block}>{block}</p>
          ) : 'quote' in block ? (
            <blockquote key={block.quote} className="type-display my-4 text-3xl text-brand leading-snug text-balance sm:-mx-10">
              {block.quote}
            </blockquote>
          ) : (
            <h2 key={block.title} className="mt-4 text-2xl">
              {block.title}
            </h2>
          ),
        )}
      </div>
      <aside className="mx-auto mb-20 w-full max-w-3xl px-4 sm:px-6">
        <div className="group relative border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">Leia em seguida</p>
        <h2 className="mt-1 text-2xl">
          <ArticleLink article={next}>{next.title}</ArticleLink>
        </h2>
        <p className="mt-1 text-muted-foreground">{next.lead}</p>
        </div>
      </aside>
    </article>
  );
}

export default function Revista() {
  return (
    <ExampleFrame current="revista">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Cover />} />
          <Route path=":slug" element={<ArticlePage />} />
        </Route>
      </Routes>
    </ExampleFrame>
  );
}
