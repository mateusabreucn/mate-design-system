import { Avatar, AvatarFallback, Badge, Button, CopyButton, Heading, Separator, Text, toast } from '@mate-ui/react';
import {
  ArrowUpRightIcon,
  AddressBookIcon,
  CalendarBlankIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  GlobeSimpleIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  PhoneIcon,
  ShareNetworkIcon,
  WhatsappLogoIcon,
} from '@phosphor-icons/react';
import * as React from 'react';
import { ExampleFrame } from '../examples/example-frame';

const PROFILE = {
  name: 'Marina Costa',
  role: 'Designer de produto na Mate Studio',
  city: 'São Paulo, SP',
  email: 'marina@estudio.example',
  phone: '+55 11 98123-4567',
  card: 'mate.example/marina',
};

const LINKS = [
  {
    label: 'Portfólio',
    detail: 'marinacosta.example',
    href: 'https://marinacosta.example',
    icon: <GlobeSimpleIcon />,
  },
  {
    label: 'GitHub',
    detail: 'github.com/marinacosta',
    href: 'https://github.com/marinacosta',
    icon: <GithubLogoIcon />,
  },
  {
    label: 'LinkedIn',
    detail: 'linkedin.com/in/marinacosta',
    href: 'https://www.linkedin.com/in/marinacosta',
    icon: <LinkedinLogoIcon />,
  },
  {
    label: 'Agendar uma conversa',
    detail: '30 min, por vídeo',
    href: 'https://cal.com/marinacosta/conversa-30min',
    icon: <CalendarBlankIcon />,
  },
];

function hashSeed(value: string) {
  let hash = 2166136261;
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return hash;
}

/** A QR-shaped placeholder: real finder and timing patterns, pseudo-random data. */
function QrPlaceholder({ value, className }: { value: string; className?: string }) {
  const path = React.useMemo(() => {
    const size = 25;
    let seed = hashSeed(value);
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 2 ** 32;
    };
    const finder = (x: number, y: number) =>
      [
        [0, 0],
        [size - 7, 0],
        [0, size - 7],
      ].find(([fx, fy]) => x >= fx! - 1 && x <= fx! + 7 && y >= fy! - 1 && y <= fy! + 7);
    const dark = (x: number, y: number) => {
      const origin = finder(x, y);
      if (origin) {
        const dx = x - origin[0]!;
        const dy = y - origin[1]!;
        if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return false;
        const ring = Math.min(dx, dy, 6 - dx, 6 - dy);
        return ring !== 1;
      }
      if (y === 6) return x % 2 === 0;
      if (x === 6) return y % 2 === 0;
      if (x >= 16 && x <= 20 && y >= 16 && y <= 20) {
        const ring = Math.max(Math.abs(x - 18), Math.abs(y - 18));
        return ring !== 1;
      }
      return random() < 0.48;
    };
    let d = '';
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) if (dark(x, y)) d += `M${x + 2} ${y + 2}h1v1h-1z`;
    }
    return d;
  }, [value]);

  return (
    <svg
      viewBox="0 0 29 29"
      role="img"
      aria-label={`QR code para ${value}`}
      shapeRendering="crispEdges"
      className={className}
    >
      <rect width="29" height="29" rx="1.5" className="fill-background" />
      <path d={path} className="fill-foreground" />
    </svg>
  );
}

function vCard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Costa;Marina;;;',
    `FN:${PROFILE.name}`,
    'ORG:Mate Studio',
    'TITLE:Designer de produto',
    `EMAIL;TYPE=WORK:${PROFILE.email}`,
    `TEL;TYPE=CELL:${PROFILE.phone.replace(/[^\d+]/g, '')}`,
    'URL:https://marinacosta.example',
    'ADR;TYPE=WORK:;;;São Paulo;SP;;Brasil',
    'END:VCARD',
  ].join('\r\n');
}

function saveContact() {
  const url = URL.createObjectURL(new Blob([vCard()], { type: 'text/vcard;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'marina-costa.vcf';
  anchor.click();
  URL.revokeObjectURL(url);
  toast.success('Contato baixado', { description: 'Abra marina-costa.vcf para adicionar à sua agenda.' });
}

async function share() {
  const url = `https://${PROFILE.card}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: PROFILE.name, text: PROFILE.role, url });
    } catch {
      /* The user closed the share sheet. */
    }
    return;
  }
  await navigator.clipboard?.writeText(url);
  toast('Link do cartão copiado', { description: url });
}

function CartaoScreen() {
  return (
    <div className="min-h-dvh bg-background px-4 py-8 text-foreground sm:py-16">
      <main className="mx-auto flex w-full max-w-md flex-col gap-8 sm:rounded-2xl sm:border sm:border-border sm:bg-surface sm:p-8">
        <div className="flex items-center justify-between">
          <Badge variant="success">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Aceitando projetos
          </Badge>
          <Button variant="ghost" size="icon-sm" aria-label="Compartilhar cartão" onClick={share}>
            <ShareNetworkIcon />
          </Button>
        </div>

        <section className="flex flex-col items-center gap-5 text-center">
          <Avatar className="size-24 text-2xl">
            <AvatarFallback>MC</AvatarFallback>
          </Avatar>
          <div className="flex flex-col items-center gap-1.5">
            <Heading level={1} size="h2">
              {PROFILE.name}
            </Heading>
            <Text tone="muted">{PROFILE.role}</Text>
            <span className="flex items-center gap-1 text-[0.8125rem] text-muted-foreground">
              <MapPinIcon className="size-3.5" aria-hidden="true" />
              {PROFILE.city}
            </span>
          </div>
          <Text className="max-w-sm">
            Desenho interfaces e design systems há nove anos. Hoje cuido do Mate e ajudo times pequenos a lançar
            produtos que parecem feitos com calma.
          </Text>
        </section>

        <div className="flex flex-col gap-2">
          <Button size="lg" onClick={saveContact}>
            <AddressBookIcon />
            Salvar contato
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" render={<a href={`tel:${PROFILE.phone.replace(/[^\d+]/g, '')}`} />}>
              <PhoneIcon />
              Ligar
            </Button>
            <Button
              variant="outline"
              render={<a href={`https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" />}
            >
              <WhatsappLogoIcon />
              WhatsApp
            </Button>
          </div>
        </div>

        <nav aria-label="Links">
          <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-background">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group focus-ring flex items-center gap-3 px-3.5 py-3 transition-colors hover:bg-accent [&_svg]:shrink-0"
                >
                  <span className="flex size-9 items-center justify-center rounded-md bg-muted text-foreground [&_svg]:size-4.5">
                    {link.icon}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-sm font-medium">{link.label}</span>
                    <span className="truncate text-[0.8125rem] text-muted-foreground">{link.detail}</span>
                  </span>
                  <ArrowUpRightIcon className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 px-3.5 py-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted [&_svg]:size-4.5">
                <EnvelopeSimpleIcon />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-medium">E-mail</span>
                <span className="truncate text-[0.8125rem] text-muted-foreground">{PROFILE.email}</span>
              </span>
              <CopyButton value={PROFILE.email} className="-mr-1.5 text-muted-foreground" />
            </li>
          </ul>
        </nav>

        <Separator />

        <section aria-labelledby="qr-titulo" className="flex items-center gap-5">
          <div className="shrink-0 rounded-lg border border-border bg-background p-1.5">
            <QrPlaceholder value={PROFILE.card} className="size-24 sm:size-28" />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <h2 id="qr-titulo" className="font-sans text-sm font-medium tracking-normal">
              Compartilhe pessoalmente
            </h2>
            <Text size="sm" tone="muted">
              Aponte a câmera do celular para abrir este cartão.
            </Text>
            <div className="mt-1 flex items-center gap-0.5">
              <span className="truncate font-mono text-[0.8125rem]">{PROFILE.card}</span>
              <CopyButton value={`https://${PROFILE.card}`} className="size-7 text-muted-foreground" />
            </div>
          </div>
        </section>
      </main>
      <p className="mt-8 text-center text-xs text-muted-foreground">Cartão feito com Mate</p>
    </div>
  );
}

export default function Cartao() {
  return (
    <ExampleFrame current="cartao">
      <CartaoScreen />
    </ExampleFrame>
  );
}
