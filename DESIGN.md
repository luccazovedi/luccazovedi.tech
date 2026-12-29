---
version: alpha
name: Lucca Zovedi
description: Design system e padrão de qualidade do luccazovedi.tech e das páginas de cliente
colors:
  primary: "#09090b"
  bg: "#ffffff"
  surface: "#fafafa"
  surface-2: "#f4f4f5"
  line: "#e4e4e7"
  line-strong: "#d4d4d8"
  control: "#85858f"
  ink: "#09090b"
  ink-2: "#3f3f46"
  muted: "#71717a"
  faint: "#a1a1aa"
  accent: "#ea580c"
  accent-ink: "#c2410c"
  accent-bg: "#fff4ed"
  ok: "#16a34a"
  btn: "#09090b"
  btn-hover: "#27272a"
  on-btn: "#ffffff"
  dark-bg: "#09090b"
  dark-surface: "#111113"
  dark-surface-2: "#18181b"
  dark-line: "#27272a"
  dark-line-strong: "#3f3f46"
  dark-control: "#71717a"
  dark-ink: "#fafafa"
  dark-ink-2: "#d4d4d8"
  dark-muted: "#a1a1aa"
  dark-faint: "#71717a"
  dark-accent: "#fb923c"
  dark-accent-ink: "#fdba74"
  dark-accent-bg: "#1c120b"
  dark-ok: "#4ade80"
  dark-btn: "#fafafa"
  dark-btn-hover: "#e4e4e7"
  dark-on-btn: "#09090b"
typography:
  display:
    fontFamily: Inter
    fontSize: 76px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.04em
  headline:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.04em
  title:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  lead:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.6
rounded:
  xs: 6px
  sm: 8px
  md: 12px
  lg: 20px
  full: 999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "14": 56px
  "16": 64px
  "20": 80px
  "32": 128px
components:
  button-primary:
    backgroundColor: "{colors.btn}"
    textColor: "{colors.on-btn}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 20px
  button-primary-hover:
    backgroundColor: "{colors.btn-hover}"
    textColor: "{colors.on-btn}"
  button-ghost:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 20px
  chip:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 0 14px
  chip-selected:
    backgroundColor: "{colors.btn}"
    textColor: "{colors.on-btn}"
  feature:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.lg}"
    padding: 8px
  shot:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.md}"
---

# Design System: Lucca Zovedi

Este arquivo é o padrão de design e de qualidade de tudo o que for construído neste repositório. Leia antes de criar ou alterar qualquer tela.

**Como ler**

- **DEVE** é obrigatório. Uma página que descumpre não vai para o ar.
- **PADRÃO** é a escolha inicial. Pode mudar com um motivo ligado ao projeto, escrito no PR.
- **Portfólio** é a raiz de `luccazovedi.tech`. **Página de cliente** é cada pasta `/<cliente>/`.

**O que vale para quem**

| Parte | Portfólio | Página de cliente |
| --- | --- | --- |
| Tokens do topo deste arquivo (cores, Inter, raios) | Sim | Não. Cada cliente tem identidade própria |
| Estrutura de tokens, escala de espaço, movimento, acessibilidade, texto, performance | Sim | Sim |
| Lista de recusas e critérios de aceite | Sim | Sim |

**Quando houver conflito**, a ordem é: pedido do Lucca, este arquivo, `styles.css`, skills de `.claude/skills/`. As skills discordam entre si em vários pontos, e as decisões abaixo já resolvem esses conflitos.

Os valores do topo espelham o `:root` de `styles.css`. Quem mudar um token muda os dois no mesmo commit.

## Overview

**Ideia central: "o currículo que se confere".** A raiz do site é um currículo: nome, cargo, contato, experiência, projetos, competências e formação, nessa ordem, com versão em PDF. O visual é de uma folha de projeto limpa: fundo branco, trilhos tracejados nas laterais, marcas de `+` nos cruzamentos e o trabalho real em destaque. A oferta comercial e as propostas de clientes ficam no site da Órbita Studio. A interface fica quieta para que as telas dos projetos falem.

O público do portfólio é quem recruta e quem lidera times técnicos. Eles precisam ver em poucos segundos o que foi construído, se está no ar e como foi feito. Nas páginas de cliente, o público é o cliente final do negócio, e a página existe para gerar uma ação: chamar no WhatsApp, agendar ou pedir orçamento.

**Características**

- Prova antes de adjetivo: captura real, link no ar, código, número verificável.
- Uma ousadia por página. O resto fica disciplinado.
- Neutros com um único acento, usado pouco.
- Tipografia faz a hierarquia. Caixa, sombra e cor vêm depois.
- HTML, CSS e JavaScript puros, sem build.

**Teste de especificidade:** troque o nome do negócio pelo de um concorrente. Se a página ainda fizer sentido, ela está genérica e precisa ser refeita.

## Colors

Escala neutra zinc com um laranja. Claro é o padrão, e o escuro segue `prefers-color-scheme`.

| Token | Papel | Não use para |
| --- | --- | --- |
| `--bg` | Fundo da página | |
| `--surface`, `--surface-2` | Painel e preenchimento discreto | Alternar fundo de seção por hábito |
| `--line`, `--line-strong` | Divisórias e contornos decorativos | Texto, ou borda que é a única pista de um campo |
| `--control` | Contorno de chip e campo, 3:1 ou mais | Texto |
| `--ink` | Títulos e ações | |
| `--ink-2` | Texto corrido | |
| `--muted` | Texto secundário sobre `--bg` ou `--surface` | Texto pequeno sobre `--surface-2` no tema claro |
| `--faint` | Ornamento: as marcas `+`, ícone redundante | **Qualquer texto que precise ser lido** |
| `--accent` | Foco, cursor, item atual do menu, linha do diagrama | Texto pequeno |
| `--accent-ink` | Hover de link | Preencher áreas grandes |
| `--ok` | Estado positivo, sempre com texto ao lado | Decoração |

### Contraste medido

Razão WCAG calculada a partir dos tokens. Texto normal exige 4.5, texto grande (24px, ou 18.67px em negrito) e elemento de interface exigem 3.

| Par | Claro | Escuro | Texto normal |
| --- | --- | --- | --- |
| `ink` / `bg` | 19.90 | 19.06 | Passa |
| `ink-2` / `bg` | 10.44 | 13.46 | Passa |
| `muted` / `bg` | 4.83 | 7.76 | Passa |
| `muted` / `surface` | 4.63 | 7.36 | Passa |
| `muted` / `surface-2` | 4.40 | 6.91 | Reprova no claro |
| `faint` / `bg` | 2.56 | 4.12 | Reprova |
| `accent` / `bg` | 3.56 | 8.79 | Só interface e texto grande no claro |
| `accent-ink` / `bg` | 5.18 | 11.80 | Passa |
| `accent-ink` / `accent-bg` | 4.79 | 10.92 | Passa |
| `ok` / `bg` | 3.30 | 11.42 | Só interface e texto grande no claro |
| `control` / `bg` | 3.66 | 4.12 | Só contorno de controle |
| `line-strong` / `bg` | 1.48 | 1.91 | Não serve como contorno de controle |

### Regras

- **DEVE** medir o par no fundo em que ele aparece de fato, inclusive sobre foto, gradiente e transparência.
- **DEVE** usar token. Cor literal fora do `:root` só em máscara, SVG de textura ou sombra declarada uma vez.
- **DEVE** usar o token no papel dele. Se falta um papel, crie o token.
- **DEVE** acompanhar toda cor de estado com texto ou ícone.
- **Uma ação preenchida por tela.** As demais são contorno ou link.
- **PADRÃO:** o acento ocupa até 5% da tela visível.
- **PADRÃO:** no portfólio, hexadecimal, como já está. Em paleta nova, `oklch()` ajuda a manter os passos regulares. Não misture as duas notações na mesma página.

## Typography

**Portfólio: Inter variável**, com `cv11` e `ss03`, `font-optical-sizing: auto`. É uma fonte muito comum e os verificadores apontam isso. Ela fica no portfólio porque já é a identidade publicada. **Em página de cliente, Inter não é opção.**

### Hierarquia

| Papel | Tamanho | Peso | Entrelinha | Espaçamento |
| --- | --- | --- | --- | --- |
| Display (`.big-name`, só no nome do topo) | `clamp(48px, 15.6vw, 186px)` | 700 | 1 | -0.04em |
| Fechamento (`.closing-title`) | `clamp(44px, 12vw, 144px)` | 700 | 1 | -0.04em |
| Case (`.case-name`) | `clamp(32px, 5.2vw, 64px)` | 600 | 1 | -0.04em |
| Cargo (`.headline`) | `clamp(20px, 2.4vw, 28px)` | 500 | 1.25 | -0.02em |
| Headline (`.title`) | `clamp(28px, 3.2vw, 36px)` | 700 | 1.1 | -0.04em |
| Subtítulo (`.sub`) | 20px | 600 | 1.2 | -0.02em |
| Title (`.name`) | 17px | 600 | 1.15 | -0.015em |
| Lead | `clamp(16px, 1.6vw, 18px)` | 400 | 1.6 | 0 |
| Body | 16px | 400 | 1.6 | 0 |
| Body pequeno | 15px | 400 | 1.6 | 0 |
| Label | 13px | 500 | 1.6 | 0 |

### Regras

- **DEVE** manter texto corrido em 16px ou mais, texto de interface em 13px ou mais, e nada abaixo de 12px.
- **DEVE** usar 16px em `input`, `textarea` e `select` no celular. Abaixo disso o Safari do iPhone dá zoom na página.
- **DEVE** limitar texto corrido a 60 a 75 caracteres por linha.
- **DEVE** usar entrelinha sem unidade, com 1.4 ou mais em qualquer texto de três linhas ou mais.
- **DEVE** usar `text-wrap: balance` em título e `pretty` em parágrafo.
- **DEVE** usar `font-variant-numeric: tabular-nums` em preço, contador, horário e coluna numérica.
- **DEVE** carregar todos os pesos usados. Peso sintetizado pelo navegador deforma a letra.
- **PADRÃO:** em página nova, o espaçamento de título não passa de -0.04em.
- **PADRÃO:** no máximo duas famílias. Uma terceira só com função clara.
- **PADRÃO:** o título inteiro num estilo só.
- Monoespaçada só para código. Nunca para dar "ar técnico".

### Fontes em página de cliente

Escolha a partir do ofício e do material do negócio, não de uma lista de favoritas. Hospede em `assets/fonts/` como WOFF2, com `font-display: swap` e subconjunto latino com acentos. Confira `ã`, `ç`, `é`, `õ` e `º` antes de aprovar.

## Layout

- **Container:** `--shell` 1152px, margem lateral `--pad` `clamp(20px, 4vw, 48px)`.
- **Seção:** `--section` `clamp(56px, 7vw, 96px)` em cima e embaixo.
- **Cabeçalho:** 64px, fixo no topo. Âncoras usam `scroll-margin-top` de 80px.
- **Grade:** colunas assimétricas `7fr / 5fr`, `4fr / 8fr` e `5fr / 7fr`. Sempre `minmax(0, …)`.
- **Quebras do portfólio:** 960px, 760px e 480px. Em página nova, a quebra sai do conteúdo, não de um aparelho.

### Escala de espaço

Base 4: **4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 128**. Valor fora da escala só como ajuste óptico, com comentário no CSS.

### Regras

- **DEVE** funcionar de 320px a 1920px sem rolagem horizontal, e com zoom de 200%.
- **DEVE** usar `min-width: 0` no filho flexível que tem texto e `flex-shrink: 0` em ícone e avatar.
- **DEVE** usar `min-height`, nunca `height` fixa, em caixa com texto.
- **DEVE** usar `dvh` ou `svh` em tela cheia, e `width: 100%` no lugar de `100vw`.
- **DEVE** manter a ordem visual igual à ordem do HTML.
- **DEVE** mostrar título, frase de apoio e ação principal sem rolar em 1280 x 800 e em 390 x 844.
- **Agrupe com espaço.** O vão entre grupos tem pelo menos o dobro do vão interno. Linha só quando o espaço não resolve.
- **Mais espaço acima do título do que abaixo**, para ele pertencer ao que apresenta.
- **PADRÃO:** varie ritmo e composição entre seções. Nem todas pedem o mesmo formato.
- Cartão só quando o item é uma unidade clicável ou comparável. Nunca cartão dentro de cartão.

## Elevation & Depth

O sistema é plano. Profundidade vem de tom e de linha fina.

| Recurso | Valor | Uso |
| --- | --- | --- |
| Contorno | `inset 0 0 0 1px var(--line)` | Painel, chip, campo |
| Contorno de imagem | `inset 0 0 0 1px var(--img-outline)` | Toda captura ou foto em moldura |

- **DEVE** dar deslocamento e desfoque a toda sombra. Halo colorido sem deslocamento é brilho decorativo e está recusado.
- **DEVE** usar preto ou branco puros com transparência no contorno de imagem. Cor tingida cria franja.
- Vidro (`backdrop-filter`) só quando há conteúdo passando por baixo e a leitura continua garantida.
- Camadas `z-index`: conteúdo 0 a 1, cabeçalho 20, elemento fixo de ação 30, diálogo 40, pular para o conteúdo 50.

## Shapes

- **Raios:** 8 (link de navegação), 12 (imagem, campo), 20 (painel), 999 (controle do portfólio).
- **Raio concêntrico:** raio externo = raio interno + espaço interno. O painel de destaque é 20 = 12 + 8.
- **Pílula é forma de controle** e existe só no portfólio. Categoria, tecnologia e status são texto simples.
- **Em página de cliente, botão é retangular** (PADRÃO de 0 a 8px, conforme a marca).
- **Assinatura do portfólio:** trilhos tracejados de 1px e marcas `+`. Não leve para clientes.
- **Ícones:** SVG no próprio HTML, `currentColor`, traço de 1.6 em caixa de 16, uma família por página. Nunca emoji ou caractere Unicode como ícone.

## Motion

Pergunte nesta ordem: precisa mover? Qual a função? Qual curva? Quanto tempo?

| Situação | Duração | Curva |
| --- | --- | --- |
| Ação por teclado ou repetida o dia todo | 0 | |
| Cor e fundo no hover | 150 a 200ms | `--ease` |
| Pressionar | 160ms | `--ease-out` |
| Tooltip e popover pequeno | 125 a 200ms | `--ease-out` |
| Menu e seleção | 150 a 250ms | `--ease-out` |
| Diálogo e gaveta | 200 a 450ms | `--ease-out` |
| Entrada única da página | Até 900ms | `--ease-out` |

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);     /* entra, sai, responde */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1); /* move de um lugar a outro */
--ease: cubic-bezier(0.25, 0.1, 0.25, 1);       /* cor */
```

- **DEVE** animar `transform` e `opacity`. `filter` com até 4px em elemento pequeno. Nunca `width`, `height`, `top`, `left`, `margin` ou `padding`.
- **DEVE** listar as propriedades. `transition: all` está recusado.
- **DEVE** deixar o conteúdo visível sem JavaScript. O estado escondido só existe sob `.js` ou `@starting-style`.
- **DEVE** respeitar `prefers-reduced-motion`: sem deslocamento, sem parallax, sem vídeo automático. O conteúdo aparece pronto.
- **DEVE** oferecer pausa em tudo que se move sozinho por mais de 5 segundos.
- Interação usa `transition`, que pode ser interrompida. `@keyframes` só para sequência que roda uma vez.
- Nada nasce de `scale(0)`: comece em 0.95 ou mais. Popover cresce a partir do botão que o abriu, e diálogo a partir do centro.
- Saída é mais curta que a entrada. Sem `ease-in` e sem efeito elástico em interface.
- **PADRÃO em página nova:** um momento de movimento bem dirigido. Fade com subida em toda seção é o reflexo genérico. O portfólio é a exceção, a pedido do Lucca em 29/12/2026: ele quer mais animação, na linha das landing pages da Profitize. As cenas ficam em `motion.js`:
  - **Nome:** cada letra sobe em ritmo próprio na rolagem e muda de peso perto do cursor. A largura de cada letra fica travada, então nada ao redor se move. É o único lugar em que o peso da fonte anima.
  - **Frase:** as palavras acendem conforme a leitura.
  - **O caminho de uma mensagem:** cena fixa e escura. Cada etapa cai como uma folha na pilha, que vira de frente e mostra o produto. É a cena principal.
  - **Sites no ar:** acima de 760px, a rolagem vertical anda na horizontal. O foco do teclado e os links com âncora levam até o site certo.
  - **Competências:** duas faixas em sentidos opostos, repetição decorativa da lista logo abaixo (`aria-hidden`).
  - **Fechamento:** cada linha sobe de trás de uma máscara.
- **DEVE** manter toda cena do portfólio ligada à rolagem ou ao cursor, sem laço automático, e escrita sob `html.motion`. Essa classe só entra com movimento permitido e janela de 560px de altura ou mais; fora disso a página é estática e completa.
- **NÃO** usar no portfólio as cenas da Órbita (obras em órbita, mergulho na letra, folhas de tela cheia por projeto) nem o contrário.
- **Trecho escuro (`.dark`):** troca os tokens de cor dentro do bloco e sangra até a borda da janela. Existe no case e no fechamento. O cabeçalho escurece ao passar por cima.
- GSAP só quando a rolagem conta uma história que CSS não resolve. Efeito em `transform`, `pin` no mínimo de elementos, e versão estática completa.

## Content

- Português do Brasil, frase direta, voz ativa, "você". Só a primeira palavra em maiúscula em título e botão.
- Diga o que é e o que faz. Uma seção responde a uma pergunta nova. Cada fato aparece uma vez, onde ajuda a decidir.
- **PADRÃO:** título do hero com até 10 palavras e uma frase de apoio.
- Termos técnicos em inglês quando são o padrão do mercado: deploy, webhook, pipeline, full stack.
- O mesmo nome para a mesma ação do começo ao fim.
- Erro diz o que houve e como resolver. Estado vazio diz o que é o lugar e o próximo passo.
- Pontuação tipográfica: aspas curvas, `…`, e espaço fixo em `R$ 50` e `10 km`. Sem travessão no texto de interface.
- Datas, números e moeda com `Intl` e localidade definida.
- O portfólio é bilíngue: todo texto novo entra em `pt` e `en`.

**Honestidade, sem exceção**

- **DEVE** ter fonte para número, depoimento, avaliação, logo de cliente e prêmio. Sem fonte, não entra.
- **DEVE** identificar foto ilustrativa e valor de exemplo.
- Nada de contador de urgência falso, "mais de X clientes" estimado ou equipe que não existe.

## Components

Todo controle DEVE ter: repouso, hover, foco visível, pressionado e, quando existirem, selecionado, desabilitado, carregando e erro.

### Botão (`.btn`)

- Altura mínima 44px. A versão `.sm`, de 36px, fica restrita ao cabeçalho.
- Primário preenchido (`--btn`) e secundário com contorno (`.ghost`).
- Pressionado: `scale(0.97)` em 160ms. Hover só dentro de `@media (hover: hover) and (pointer: fine)`.
- O rótulo diz o que acontece: "Agendar avaliação", "Ver trabalhos". Nunca "Enviar" solto, "Clique aqui" ou "Saiba mais".
- Seta em SVG só quando indica direção ou saída. Não é enfeite padrão.

### Link (`.link`)

Sublinhado visível, 1px, afastado 4px. No meio de um texto, cor sozinha não identifica link.

### Experiência, case, site e linha

- `.job`: cargo, empresa, período e o que foi feito. A linha à esquerda se preenche com a rolagem (`animation-timeline`), e sem suporte fica estática.
- `.case`: o projeto âncora, em painel com raio 20. Fica escrito no `index.html`, porque só existe um.
- `.path`: a cena do case, com lista de etapas à esquerda e pilha de folhas (`.pile`, decorativa) à direita. Mostra etapas reais do produto com valores de exemplo identificados.
- `.row`: sistema com código, em lista com linha divisória. `.site`: captura 16:10, nome, ano e uma frase.
- Experiência, competências e formação saem de `curriculo.js`. Sistemas e sites saem de `projects.js`. Não escreva esses dados direto no `index.html`.
- A frase do projeto diz o problema e o que foi feito. Métrica só com fonte. O que falta confirmar fica entre colchetes, e o `prerender.mjs` se recusa a gravar até ser preenchido.
- **PDF e impressão:** saem da mesma página, pelo bloco `@media print` e `scripts/pdf.mjs`. Bloco novo precisa ser conferido no papel, com até duas páginas.

### Campo e formulário

- **DEVE** ter `<label>` visível. Placeholder mostra exemplo, não substitui o rótulo.
- **DEVE** ter contorno de pelo menos 3:1 contra o fundo.
- **DEVE** informar `type`, `inputmode`, `autocomplete` e `name` corretos, e nunca bloquear colar.
- **DEVE** validar no envio, mostrar o erro ao lado do campo com `aria-invalid` e `aria-describedby`, e levar o foco ao primeiro erro.
- **DEVE** dizer a verdade: mensagem de sucesso só depois de uma resposta real. Se abre o e-mail ou o WhatsApp, avise antes.

### Chip de escolha

Usa `input` nativo por baixo. O foco aparece no chip. Serve para escolher uma opção, nunca para listar tecnologias.

### Navegação

Texto simples, um botão de ação e troca de idioma discreta. No celular, some o que a rolagem já resolve. Menu com mais de quatro itens abre em painel com foco preso, `Escape` para fechar e retorno do foco.

### Diálogo

Use `<dialog>` com `showModal()`. `overscroll-behavior: contain`. O título nomeia a ação, e os botões têm verbo.

## Do's and Don'ts

### Do:

- **Do** abrir com o elemento mais característico do assunto: a peça de couro, o armário, a leitura do exame.
- **Do** usar foto real, tipografia simples, linha fina, tabela e lista.
- **Do** colocar a ação principal ao alcance do polegar no celular.
- **Do** testar com texto longo, lista vazia, imagem que falha e conexão lenta.
- **Do** tirar um enfeite antes de entregar.

### Don't:

Estas marcas denunciam página gerada por IA.

- **Don't** usar etiqueta acima do título, com ou sem pílula ("Nossos serviços", "Disponível agora").
- **Don't** usar texto pequeno em maiúsculas espaçadas nem monoespaçada em rótulo.
- **Don't** usar pílula de vidro, tag em pílula ou fileira de selos.
- **Don't** montar grade de cartões iguais com ícone, título e frase.
- **Don't** abrir com número gigante, rótulo pequeno e três estatísticas.
- **Don't** usar gradiente roxo e azul, texto em gradiente, neon em fundo escuro ou brilho colorido.
- **Don't** usar de novo a combinação creme, serifa de alto contraste e terracota.
- **Don't** colocar barra colorida em um lado de caixa arredondada.
- **Don't** numerar seção com 01, 02, 03. Número só em sequência real.
- **Don't** separar informações com ponto médio (`A · B · C`). Use vírgula, linha ou coluna.
- **Don't** colar `→` em botão nem usar emoji como ícone.
- **Don't** destacar uma palavra do título com itálico ou cor.
- **Don't** escrever "soluções inovadoras", "sob medida para você", "transforme seu negócio", "de ponta a ponta" ou "não é só X, é Y".
- **Don't** repetir a sequência hero, três recursos, depoimentos e chamada final sem motivo.

## Accessibility

Meta: WCAG 2.2 nível AA.

- **DEVE** usar elemento nativo: `<button>` para ação, `<a href>` para navegação. ARIA só quando não há elemento nativo.
- **DEVE** ter `lang`, um `<main>`, títulos em ordem e link "pular para o conteúdo".
- **DEVE** mostrar foco com `:focus-visible`, contorno de 2px e 3:1 contra o que está em volta, sem transição. O foco nunca fica escondido atrás de elemento fixo.
- **DEVE** permitir completar tudo só com teclado, em ordem lógica.
- **DEVE** ter alvo de toque de 24 x 24px no mínimo. **PADRÃO:** 44 x 44px no celular. A área pode crescer com pseudo-elemento, sem sobrepor outra.
- **DEVE** descrever a imagem pelo propósito. Decorativa recebe `alt=""`, e ícone decorativo `aria-hidden="true"`.
- **DEVE** dar nome a botão só de ícone pela ação ("Fechar menu"), contendo o texto visível quando houver.
- **DEVE** anunciar mudança assíncrona em região `role="status"` que já existe no HTML.
- Nunca use `user-scalable=no` ou `maximum-scale=1`.

## Images

- Ordem de preferência: captura real do produto, foto real do negócio, banco de imagens licenciado e identificado. Produto que existe não vira maquete desenhada em `div`.
- Nada de ilustração genérica em SVG, pessoa gerada por IA ou moldura falsa de navegador e celular.
- **DEVE** ter `width` e `height`, `alt`, e `loading="lazy"` abaixo da dobra. A imagem principal recebe `fetchpriority="high"` e nunca `lazy`.
- Capturas do portfólio: `node scripts/shot.mjs`, 718 x 449.
- **PADRÃO:** WebP ou AVIF em página nova. Até 200 KB na imagem principal e 100 KB nas demais.

## Performance & SEO

| Medida | Meta |
| --- | --- |
| LCP | até 2,5s |
| INP | até 200ms |
| CLS | até 0,1 |
| JavaScript próprio, comprimido | até 30 KB |
| Fontes | até 2 famílias, até 100 KB no total |

- **DEVE** ter `title` e `description` únicos e `theme-color` igual ao fundo.
- **DEVE** ter `canonical`, Open Graph com URL absoluta e `og:url` igual ao `canonical` em página indexável.
- JSON-LD só com o que está visível na página. Sem nota ou avaliação inventada.
- Depois de mexer em `curriculo.js` ou `projects.js`: `node scripts/prerender.mjs` e `node scripts/pdf.mjs`.

## Client pages

Cada cliente recebe um sistema próprio, construído com o mesmo rigor.

### Antes de abrir o editor

1. **Fatos:** nome, serviços, endereço, horário, contato, avaliações e fotos, com a origem de cada um. O que falta vira pergunta.
2. **Trabalho da página:** uma frase. "Fazer quem procura X em Y chamar no WhatsApp."
3. **Matéria:** materiais, ferramentas, luz e vocabulário do ofício. A paleta e a tipografia saem daqui.
4. **Plano curto:** 4 a 6 cores com papel, fontes, composição do hero e o elemento memorável.
5. **Crítica:** se o plano serviria para outro negócio do mesmo ramo, refaça o ponto fraco antes de codar.

### Tokens mínimos

```css
:root {
  /* cor */    --bg; --surface; --line; --ink; --ink-2; --muted; --accent; --on-accent;
  /* fonte */  --display; --body;
  /* espaço */ --pad; --section; --shell;
  /* forma */  --r;
  /* tempo */  --ease-out; --ease;
}
```

Os nomes acima são o padrão para páginas novas. As três páginas atuais usam nomes próprios e não precisam ser renomeadas.

### Enquanto for proposta

- **DEVE** ter `<meta name="robots" content="noindex, nofollow">`.
- **DEVE** avisar no topo e no rodapé que é proposta não oficial de Lucca Zovedi, com link.
- Fica em `projects.js` com `show: false`: a página continua em `luccazovedi.tech/<slug>/`, e a vitrine das propostas é o site da Órbita Studio.
- Ao ser aprovada: remova aviso e `noindex`, troque as fotos ilustrativas e acrescente `canonical`, Open Graph e JSON-LD.

## Definition of done

Só abra o PR com todos os itens verdadeiros. O que não foi testado aparece no PR como "não verificado".

**Conteúdo**
- [ ] Todo fato tem fonte e nenhum texto provisório sobrou.
- [ ] A oferta e o próximo passo ficam claros em cinco segundos.

**Tela**
- [ ] Conferida em 320, 390, 768, 1280, 1440 e 1920px, sem rolagem horizontal.
- [ ] Conferida nos temas claro e escuro, quando os dois existem.
- [ ] Estados de hover, foco, pressionado, erro e vazio conferidos.

**Acesso**
- [ ] Contraste medido, percurso completo só com teclado, zoom de 200%.
- [ ] Movimento reduzido e JavaScript desligado mostram todo o conteúdo.

**Técnica**
- [ ] Console sem erro, nenhum link quebrado, metas de performance medidas.
- [ ] `impeccable detect` executado. Cada alerta foi corrigido ou justificado no PR.
- [ ] Nenhum item da lista Don't apareceu sem motivo escrito.

## Skills

Uma skill conduz a página. As outras entram em momentos definidos. Duas skills principais ao mesmo tempo produzem regras contraditórias.

| Etapa | Skill | Situação |
| --- | --- | --- |
| Criar página de cliente | Hallmark | Uso opcional, instalada à parte |
| Evoluir o portfólio | `impeccable` | Neste repositório |
| Movimento e resposta ao toque | `emil-design-eng` | Neste repositório |
| Acabamento | `make-interfaces-feel-better` | Neste repositório |
| Auditoria final | `impeccable` (`critique`, `audit`, `detect`) | Neste repositório |

Exceções a estas skills: o carimbo obrigatório do Hallmark no CSS não se aplica aqui, `#ffffff` é permitido como fundo e Inter permanece no portfólio.

## Known debt

O portfólio publicado ainda descumpre os pontos abaixo. Não copie esses trechos. Ao mexer em um deles, corrija e apague a linha.

| Onde | Problema | Correção |
| --- | --- | --- |
| `gracianos/` a 320px | Rolagem horizontal de 10px | Localizar o elemento que vaza e corrigir na origem |
| Vários espaços | 10, 14, 18, 22, 28 e 30px fora da escala | Aproximar para a escala |

## Sources

Regras lidas no código das skills em 22/12/2026 e adaptadas a este projeto: [Impeccable](https://github.com/pbakaus/impeccable), [Hallmark](https://github.com/Nutlope/hallmark), [Emil Kowalski](https://github.com/emilkowalski/skills), [Jakub Krehel](https://github.com/jakubkrehel/skills), [frontend-design](https://github.com/anthropics/skills), [Web Interface Guidelines](https://github.com/vercel-labs/agent-skills), [Taste](https://github.com/Leonxlnx/taste-skill), [ibelick](https://github.com/ibelick/skills) e [GSAP](https://github.com/greensock/gsap-skills). Os orçamentos de peso, os limites de palavras do hero e as faixas de raio para clientes são decisões deste projeto.
