# Mate Design System — Guia de Uso da Marca (`V4 · Grid Slot M`)

## 1. A marca
- **Conceito:** Uma grade modular `2×2` de blocos `--radius` (3 blocos base sólidos + 1 slot ativo em moldura contendo o **M** geométrico) — une a linguagem de tokens e componentes de um Design System à assinatura **Mate**, que vem de Mateus.
- **Versões disponíveis (`docs/brand/`):**
  - **Símbolo principal (`masters/mate-symbol.svg`):** uso geral (`≥ 28px`) em interfaces, avatares, badges e documentação.
  - **Corte small-size (`masters/mate-symbol-small.svg`):** uso exclusivo em tamanhos reduzidos (`16px–24px`), como favicons e ícones de aba (grid expandido para `224×224`, moldura `12u` e `M` de `11u`).
  - **Símbolo invertido calibrado (`masters/mate-symbol-reversed.svg`):** versão opticamente afinada (`stroke 9u`, `M 8.8u`) para compensar halação em fundos escuros estáticos.
  - **Lockup horizontal (`masters/mate-horizontal.svg`):** cabeçalhos, README, apresentações e banners.
  - **Lockup empilhado (`masters/mate-stacked.svg`):** capas, cartões verticais, splash screens e selos quadrados.
  - **Wordmark isolado (`masters/mate-wordmark.svg`):** quando o símbolo já estiver presente no contexto.

## 2. Área de respiro (Clear space)
Mantenha uma zona livre mínima de **`½u`** em todos os lados da marca, onde **`u` = largura de 1 bloco do grid (`90` unidades no canvas `256×256`, portanto `½u = 45` unidades)**. A área de respiro escala proporcionalmente com a logo.

## 3. Tamanhos mínimos
| Versão | Tela (Digital) | Impressão |
|---|---|---|
| Lockup horizontal | `96 px` de largura | `25 mm` de largura |
| Lockup empilhado | `64 px` de largura | `18 mm` de largura |
| Símbolo (master) | `24 px` | `8 mm` |
| Símbolo (`small-size` / favicon) | `16 px` | `6 mm` |

## 4. Cor e adaptação de tema (`currentColor`)
Os masters digitais utilizam `fill="currentColor"` para herdar automaticamente a cor do tema ativo do Mate Design System (`data-base` / `data-brand`):

| Contexto | Token / Cor recomendada | Contraste mínimo |
|---|---|---|
| Padrão (tema `neutral` claro) | `var(--foreground)` / `#111111` sobre `#FFFFFF` | `≥ 15:1` |
| Padrão (tema `neutral` escuro) | `var(--foreground)` / `#FAFAFA` sobre `#141414` | `≥ 15:1` |
| Tema com cor de marca ativa | `var(--primary)` (via `text-primary`) ou `var(--foreground)` | `≥ 4.5:1` |
| App icon / PWA tile | Símbolo `#FAFAFA` sobre tile `#111111` (`rx=56/256`) | `18.1:1` |

> **Regra prática:** mantenha sempre a marca **monocromática** em alto contraste. No componente React `<LogoMark />`, a cor é controlada diretamente via classe Tailwind (`text-foreground`, `text-primary`, etc.).

## 5. Tipografia
- **Wordmark vetorial:** letras geométricas desenhadas diretamente em `<path>` (sem dependência de fonte instalada).
- **Documentação & UI:** Interface e títulos `Mona Sans Variable` (títulos em peso `600`, largura `112%`), Código `Geist Mono Variable` (famílias open-source já empacotadas no projeto).

## 6. O que evitar
- Não esticar, achatar ou alterar a proporção `1:1` do símbolo ou dos lockups.
- Não rotacionar o símbolo nem reposicionar o slot `[M]` para outro quadrante.
- Não aplicar sombras, brilhos, contornos extras ou gradientes sobre o vetor.
- Não recriar o wordmark digitando texto em fontes substitutas em peças estáticas oficiais.
- Não usar o arquivo master `28px+` em favicons `16px` — use sempre `favicon.svg` / `mate-symbol-small.svg`.

## 7. Estrutura de arquivos entregues
```text
docs/brand/
├── BRAND_GUIDELINES.md   # Este guia
├── masters/              # SVGs mestres, em currentColor
├── exports/              # Variantes estáticas em preto e branco, e o ícone de app
└── png/                  # PNGs transparentes (512, 800, 1024 e 1200 px)
```

Os favicons e ícones do site ficam em `apps/docs/public/`.

> **Nota sobre propriedade intelectual:** este projeto não realiza busca jurídica de marca registrada; antes de uso comercial público amplo, recomenda-se busca formal em bases de marcas (INPI/USPTO) e busca reversa de imagem.
