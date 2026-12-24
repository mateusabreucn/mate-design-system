import { Calendar, MateProvider, Pagination, enUS, es, ptBR } from '@mate-ui/react';
import * as React from 'react';
import { CodeBlock } from '../site/code-block';
import { useSite } from '../site/site-locale';

const locales = [enUS, ptBR, es];

/** The same components under each built-in locale. */
function LocaleSample() {
  const [page, setPage] = React.useState(2);
  return (
    <div className="not-prose my-6 grid gap-4 lg:grid-cols-3">
      {locales.map((locale) => (
        <MateProvider key={locale.code} locale={locale}>
          <div lang={locale.code} className="flex flex-col items-center gap-4 rounded-lg border border-border p-4">
            <p className="self-start font-mono text-xs text-muted-foreground">{locale.code}</p>
            <Calendar defaultValue={new Date()} />
            <Pagination page={page} pageCount={5} onPageChange={setPage} siblingCount={0} />
          </div>
        </MateProvider>
      ))}
    </div>
  );
}

const addCode = `npx shadcn@latest add @mate/locale-pt-br`;

const providerCode = `
import { MateProvider } from '@/lib/locale/provider';
import { ptBR } from '@/lib/locale/pt-br';

<MateProvider locale={ptBR}>
  <App />
</MateProvider>`;

const messagesCode = `
<MateProvider locale={ptBR} messages={{ noResults: 'Nada por aqui' }}>`;

const nestedMessagesCode = `
<MateProvider
  locale={ptBR}
  messages={{
    pagination: { ...ptBR.messages.pagination, next: 'Avançar' },
  }}
>`;

const definitionCode = `
interface LocaleDefinition {
  code: string;                  // BCP 47 tag, used by Intl: 'pt-BR'
  messages: Messages;            // every string a component renders on its own
  dateLocale: DateFnsLocale;     // month names, week start, parsing (date-fns)
  dateFormat: 'MM/dd/yyyy' | 'dd/MM/yyyy' | 'yyyy/MM/dd';
  datePlaceholder: string;       // the same pattern in words: 'dd/mm/aaaa'
}`;

const newLocaleCode = `
import { fr as dateLocale } from 'date-fns/locale/fr';
import { enUS } from '@/lib/locale/en-us';
import type { LocaleDefinition } from '@/lib/locale/types';

export const fr: LocaleDefinition = {
  code: 'fr',
  dateLocale,
  dateFormat: 'dd/MM/yyyy',
  datePlaceholder: 'jj/mm/aaaa',
  messages: {
    ...enUS.messages, // start from English, then translate
    close: 'Fermer',
    clear: 'Effacer',
    search: 'Rechercher',
  },
};`;

const useLocaleCode = `
import { useLocale } from '@/lib/locale/provider';

function Price({ value }: { value: number }) {
  const { code } = useLocale(); // 'pt-BR'
  return new Intl.NumberFormat(code, { style: 'currency', currency: 'BRL' }).format(value);
}`;

export function Internationalization() {
  const { tx } = useSite();

  return tx({
    pt: (
      <>
        <p>
          Os componentes do Mate renderizam pouco texto por conta própria: rótulos de botões de ícone, mensagens de lista
          vazia, nomes de meses. Tudo isso vem de um objeto de locale, então nada fica fixo em inglês.
        </p>

        <h2>Definindo o idioma</h2>
        <p>
          Os locales ficam no registry como itens separados: <code>locale</code> (o <code>MateProvider</code>, o hook{' '}
          <code>useLocale</code> e o inglês) e <code>locale-pt-br</code> e <code>locale-es</code>. Instale só os que
          for usar.
        </p>
        <CodeBlock plain code={addCode} />
        <CodeBlock title="app.tsx" code={providerCode} />
        <p>
          Os locales incluídos são <code>enUS</code> (padrão), <code>ptBR</code> e <code>es</code>. Sem provider, os
          componentes usam inglês, então o <code>MateProvider</code> só é necessário para outro idioma.
        </p>

        <h2>O que um locale muda</h2>
        <ul>
          <li>
            Os textos embutidos, como "Limpar", "Nenhum resultado encontrado" e "Mostrar senha".
          </li>
          <li>Nomes de meses e dias da semana, e o dia em que a semana começa.</li>
          <li>
            O padrão das datas digitadas: <code>mm/dd/yyyy</code> em en-US e <code>dd/mm/aaaa</code> em pt-BR e es.
          </li>
          <li>A formatação de números no NumberInput.</li>
        </ul>
        <LocaleSample />

        <h2>Trocando alguns textos</h2>
        <p>
          Para mudar uma frase sem escrever um locale inteiro, passe só as chaves que quer substituir em{' '}
          <code>messages</code>.
        </p>
        <CodeBlock code={messagesCode} />
        <p>
          A mesclagem é rasa. Em chaves aninhadas, como <code>pagination</code> e <code>calendar</code>, passe o objeto
          completo.
        </p>
        <CodeBlock code={nestedMessagesCode} />

        <h2>Adicionando um idioma</h2>
        <p>
          Um locale é um <code>LocaleDefinition</code>:
        </p>
        <CodeBlock code={definitionCode} />
        <p>
          O jeito mais simples é copiar <code>en-us.ts</code>, traduzir as mensagens e ajustar os campos de data. Se uma
          chave nova entrar em <code>Messages</code>, o TypeScript aponta cada locale que ficou sem ela. O exemplo abaixo
          parte do inglês com um spread, o que serve para traduzir aos poucos.
        </p>
        <CodeBlock title="lib/locale/fr.ts" code={newLocaleCode} />

        <h2>O texto do seu app</h2>
        <p>
          O Mate traduz apenas os próprios textos. Para as palavras do seu app, use a biblioteca de i18n que preferir e
          leia o mesmo idioma nas duas. O <code>useLocale()</code> devolve o locale ativo, útil para formatar com{' '}
          <code>Intl</code>.
        </p>
        <CodeBlock code={useLocaleCode} />
      </>
    ),
    en: (
      <>
        <p>
          Mate components render very little text on their own: labels for icon buttons, empty-list messages, month
          names. All of it comes from a locale object, so nothing is fixed in English.
        </p>

        <h2>Setting the language</h2>
        <p>
          Locales are separate registry items: <code>locale</code> (<code>MateProvider</code>, the{' '}
          <code>useLocale</code> hook and English), plus <code>locale-pt-br</code> and <code>locale-es</code>. Install
          only the ones you use.
        </p>
        <CodeBlock plain code={addCode} />
        <CodeBlock title="app.tsx" code={providerCode} />
        <p>
          The included locales are <code>enUS</code> (the default), <code>ptBR</code> and <code>es</code>. Without a
          provider, components render in English, so <code>MateProvider</code> is only needed for another language.
        </p>

        <h2>What a locale changes</h2>
        <ul>
          <li>Built-in strings, such as "Clear", "No results found" and "Show password".</li>
          <li>Month and weekday names, and the day the week starts on.</li>
          <li>
            The pattern for typed dates: <code>mm/dd/yyyy</code> in en-US, <code>dd/mm/aaaa</code> in pt-BR and es.
          </li>
          <li>Number formatting in NumberInput.</li>
        </ul>
        <LocaleSample />

        <h2>Changing a few strings</h2>
        <p>
          To reword something without writing a whole locale, pass only the keys you want to replace in{' '}
          <code>messages</code>.
        </p>
        <CodeBlock code={messagesCode} />
        <p>
          The merge is shallow. For nested keys such as <code>pagination</code> and <code>calendar</code>, pass the whole
          object.
        </p>
        <CodeBlock code={nestedMessagesCode} />

        <h2>Adding a language</h2>
        <p>
          A locale is a <code>LocaleDefinition</code>:
        </p>
        <CodeBlock code={definitionCode} />
        <p>
          The simplest way is to copy <code>en-us.ts</code>, translate the messages and adjust the date fields. If a new
          key is added to <code>Messages</code>, TypeScript flags every locale that is missing it. The example below
          starts from English with a spread, which lets you translate gradually.
        </p>
        <CodeBlock title="lib/locale/fr.ts" code={newLocaleCode} />

        <h2>Your own text</h2>
        <p>
          Mate translates its own strings only. For the words in your app, use the i18n library you prefer and read the
          same language setting in both. <code>useLocale()</code> returns the active locale, which is useful for
          formatting with <code>Intl</code>.
        </p>
        <CodeBlock code={useLocaleCode} />
      </>
    ),
    es: (
      <>
        <p>
          Los componentes de Mate renderizan muy poco texto por su cuenta: etiquetas de botones de ícono, mensajes de
          lista vacía, nombres de meses. Todo eso viene de un objeto de locale, así que nada queda fijo en inglés.
        </p>

        <h2>Definir el idioma</h2>
        <p>
          Los locales son ítems separados del registry: <code>locale</code> (<code>MateProvider</code>, el hook{' '}
          <code>useLocale</code> y el inglés), además de <code>locale-pt-br</code> y <code>locale-es</code>. Instala solo
          los que vayas a usar.
        </p>
        <CodeBlock plain code={addCode} />
        <CodeBlock title="app.tsx" code={providerCode} />
        <p>
          Los locales incluidos son <code>enUS</code> (por defecto), <code>ptBR</code> y <code>es</code>. Sin provider,
          los componentes se muestran en inglés, así que <code>MateProvider</code> solo hace falta para otro idioma.
        </p>

        <h2>Qué cambia un locale</h2>
        <ul>
          <li>Los textos integrados, como "Borrar", "No se encontraron resultados" y "Mostrar contraseña".</li>
          <li>Los nombres de meses y días de la semana, y el día en que empieza la semana.</li>
          <li>
            El patrón de las fechas escritas: <code>mm/dd/yyyy</code> en en-US y <code>dd/mm/aaaa</code> en pt-BR y es.
          </li>
          <li>El formato de números en NumberInput.</li>
        </ul>
        <LocaleSample />

        <h2>Cambiar algunos textos</h2>
        <p>
          Para cambiar una frase sin escribir un locale completo, pasa solo las claves que quieres reemplazar en{' '}
          <code>messages</code>.
        </p>
        <CodeBlock code={messagesCode} />
        <p>
          La combinación es superficial. En claves anidadas, como <code>pagination</code> y <code>calendar</code>, pasa
          el objeto completo.
        </p>
        <CodeBlock code={nestedMessagesCode} />

        <h2>Agregar un idioma</h2>
        <p>
          Un locale es un <code>LocaleDefinition</code>:
        </p>
        <CodeBlock code={definitionCode} />
        <p>
          Lo más simple es copiar <code>en-us.ts</code>, traducir los mensajes y ajustar los campos de fecha. Si se agrega
          una clave nueva a <code>Messages</code>, TypeScript señala cada locale que no la tenga. El ejemplo de abajo
          parte del inglés con un spread, lo que permite traducir de a poco.
        </p>
        <CodeBlock title="lib/locale/fr.ts" code={newLocaleCode} />

        <h2>El texto de tu app</h2>
        <p>
          Mate traduce solo sus propios textos. Para las palabras de tu app, usa la librería de i18n que prefieras y lee
          el mismo idioma en ambas. <code>useLocale()</code> devuelve el locale activo, útil para formatear con{' '}
          <code>Intl</code>.
        </p>
        <CodeBlock code={useLocaleCode} />
      </>
    ),
  });
}
