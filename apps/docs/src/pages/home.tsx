import { Button, Toggle, ToggleGroup } from '@mate-ui/react';
import * as React from 'react';
import { Link } from 'react-router';
import { examples } from '../examples/data';
import { BlockFrame } from '../site/block-frame';
import { blocks } from '../site/blocks';
import { CodeBlock } from '../site/code-block';
import { CustomColor, LookPicker } from '../site/customizer';
import { useLook } from '../site/look-provider';
import { components } from '../site/registry';
import { useSite } from '../site/site-locale';
import { SITE_URL } from '../site/site-url';

const container = 'mx-auto w-full max-w-7xl px-4 sm:px-6';

const install = `
npx shadcn@latest init ${SITE_URL}/r/theme.json
npx shadcn@latest registry add "@mate=${SITE_URL}/r/{name}.json"
npx shadcn@latest add @mate/button @mate/block-dashboard`;

/** The claim of the headline, live: any of these screens in any of these looks. */
const stageBlocks = blocks.slice(0, 5);

function Stage() {
  const { t, tx } = useSite();
  const { look } = useLook();
  const [slug, setSlug] = React.useState(stageBlocks[0]!.slug);
  const block = stageBlocks.find((item) => item.slug === slug) ?? stageBlocks[0]!;

  return (
    <section aria-label={t.docs.blocksTitle} className={container}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <div className="-mx-4 flex max-w-[100vw] items-center gap-3 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <LookPicker />
          <CustomColor />
        </div>
        <div className="-mx-4 flex max-w-[100vw] items-center gap-3 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <ToggleGroup
            aria-label={t.home.screen}
            value={[block.slug]}
            onValueChange={(next) => next[0] && setSlug(next[0] as string)}
          >
            {stageBlocks.map((item) => (
              <Toggle key={item.slug} value={item.slug}>
                {tx(item.name)}
              </Toggle>
            ))}
          </ToggleGroup>
        </div>
      </div>
      <BlockFrame block={block} className="h-[45rem] [--frame-height:45rem]" />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-muted-foreground">
        <p>{tx(look.description)}</p>
        <Button variant="link" className="text-sm" render={<Link to={`/blocks/${block.slug}`} />}>
          {t.home.openScreen}
        </Button>
      </div>
    </section>
  );
}

export function Home() {
  const { t, tx } = useSite();
  return (
    <main className="flex flex-col gap-24 pb-24 md:gap-32 md:pb-32">
      <div className="flex flex-col gap-12 pt-14 md:gap-16 md:pt-20">
        <header className={container}>
          <h1 className="max-w-[18ch] text-[clamp(2.25rem,1.3rem+3.8vw,4.25rem)] leading-[1.03]">
            {t.hero.title}
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-12">
            <p className="max-w-[54ch] text-lg leading-relaxed text-pretty text-muted-foreground">
              {t.hero.lead(components.length, blocks.length)}
            </p>
            <div className="flex shrink-0 gap-2">
              <Button size="lg" render={<Link to="/docs/installation" />}>
                {t.hero.primary}
              </Button>
              <Button size="lg" variant="outline" render={<Link to="/docs/components" />}>
                {t.hero.secondary}
              </Button>
            </div>
          </div>
        </header>
        <Stage />
      </div>

      <section className={`${container} grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]`}>
        <h2 className="text-3xl">{t.home.aboutTitle}</h2>
        <div className="flex max-w-[60ch] flex-col gap-4 text-lg leading-relaxed text-pretty">
          {t.home.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className={container}>
        <h2 className="mb-8 text-3xl">{t.home.includedTitle}</h2>
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.included.map((item) => (
            <div key={item.term} className="border-t-2 border-primary pt-3">
              <dt className="font-medium">{item.term}</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${container} grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]`}>
        <div>
          <h2 className="text-3xl">{t.home.appsTitle}</h2>
          <p className="mt-2 max-w-[36ch] text-pretty text-muted-foreground">{t.home.appsLead}</p>
          <Button variant="link" className="mt-4" render={<Link to="/examples" />}>
            {t.home.appsLink}
          </Button>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {examples.slice(0, 4).map((example) => (
            <li key={example.slug}>
              <Link
                to={`/examples/${example.slug}`}
                className="focus-ring group grid gap-x-6 rounded-xs py-4 sm:grid-cols-[14rem_1fr]"
              >
                <span className="font-medium underline-offset-4 group-hover:underline">{tx(example.subject)}</span>
                <span className="text-muted-foreground">{tx(example.description)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${container} grid items-start gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]`}>
        <div>
          <h2 className="text-3xl">{t.home.installTitle}</h2>
          <p className="mt-2 max-w-[36ch] text-pretty text-muted-foreground">{t.home.installLead}</p>
          <Button variant="link" className="mt-4" render={<Link to="/docs/installation" />}>
            {t.home.installLink}
          </Button>
        </div>
        <CodeBlock plain code={install} />
      </section>
    </main>
  );
}
