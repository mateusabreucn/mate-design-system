import { cn } from '@mate-ui/react';
import * as React from 'react';
import { Link } from 'react-router';
import { examples, type Example } from '../examples/data';
import { PageHeader } from '../site/page-header';
import { useSite } from '../site/site-locale';

const WIDTH = 1280;
const HEIGHT = 800;

/**
 * The example itself, running in a scaled iframe. It reads the same saved
 * theme, so it follows light, dark and looks along with the docs.
 */
function LivePreview({ slug }: { slug: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(0);
  const [near, setNear] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const size = new ResizeObserver(([entry]) => entry && setScale(entry.contentRect.width / WIDTH));
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setNear(true);
        visible.disconnect();
      },
      { rootMargin: '300px' },
    );
    size.observe(box);
    visible.observe(box);
    return () => {
      size.disconnect();
      visible.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-border bg-surface transition-colors group-hover:border-input"
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    >
      {near && scale > 0 && (
        <iframe
          src={`/examples/${slug}`}
          title=""
          tabIndex={-1}
          inert
          onLoad={() => setLoaded(true)}
          className={cn(
            'pointer-events-none absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-200',
            // A browser paints an empty frame white, even in dark mode.
            !loaded && 'opacity-0',
          )}
          style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

function ExampleCard({ example }: { example: Example }) {
  const { tx } = useSite();
  return (
    <li className="group relative">
      <LivePreview slug={example.slug} />
      <div className="mt-3">
        <h3 className="text-lg">
          <Link
            to={`/examples/${example.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
          >
            {tx(example.subject)}
          </Link>
        </h3>
        <p className="text-pretty text-muted-foreground">{tx(example.description)}</p>
      </div>
    </li>
  );
}

export function ExamplesPage() {
  const { t } = useSite();
  const groups = [
    { title: t.examples.sites, kind: 'site' },
    { title: t.examples.apps, kind: 'app' },
  ] as const;
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-16">
      <title>{`${t.nav.examples} - Mate`}</title>
      <PageHeader title={t.examples.title} lead={t.examples.lead} />
      <div className="flex flex-col gap-16">
        {groups.map((group) => (
          <section key={group.kind}>
            <h2 className="mb-5 text-2xl">{group.title}</h2>
            <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
              {examples
                .filter((example) => example.kind === group.kind)
                .map((example) => (
                  <ExampleCard key={example.slug} example={example} />
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
