# luccazovedi.tech

Landing page pessoal de Lucca Zovedi. HTML, CSS e JavaScript puros, sem build, publicada no GitHub Pages.

## Editar

- **Projetos:** `projects.js`. Cada item tem `show` (true/false), `type`, `slug`, textos em `pt`/`en`, `tags`, `live`, `code`, `image` e, opcional, `badge`. Os projetos aparecem agrupados por `type`, na ordem da lista: `product` vira destaque grande, `site` vira grade de prévias (o primeiro ocupa a linha inteira, e o último também quando o total é par) e `system` vira lista com a stack (`tags`). O HTML de cada grupo sai de `render.js`, usado tanto pelo navegador quanto pelo prerender. Os números da faixa abaixo do hero são contados a partir da lista.
- **Contato e redes:** `window.SITE` no topo de `projects.js` (e-mail, redes do rodapé e o Instagram de dev, `@zovedi.dev`, divulgado no fim da seção de trabalhos).

## Adicionar um projeto

1. **Site de cliente hospedado aqui:** crie uma pasta com o slug (ex. `gracianos/`, `moderna/`) com o `index.html` e os arquivos dele. Ele fica em `luccazovedi.tech/<slug>/`. Enquanto for proposta sem aprovação do cliente, mantenha `<meta name="robots" content="noindex">` na página.
2. **Prévia:** `node scripts/shot.mjs <url ou pasta/index.html> <slug>` grava `assets/<slug>.jpg` no tamanho dos cards (precisa do Playwright; veja o topo do script).
3. **Cadastro:** acrescente o item em `projects.js` na posição em que deve aparecer. Para propostas, use `badge: { pt: "Proposta", en: "Proposal" }`.
4. **Publicar:** rode `node scripts/prerender.mjs` (atualiza `index.html`, `llms.txt` e `sitemap.xml`) e faça o commit.

Para divulgar um projeto específico, use o link com âncora: `luccazovedi.tech/#<slug>`.
- **Textos PT/EN:** dicionário `T` em `main.js`.
- **Cores e tipografia:** variáveis em `:root` no `styles.css`. Fonte Inter. Paleta: neutros da escala zinc (`--ink`, `--ink-2`, `--muted`, `--faint`, `--line`, `--surface`), um único acento laranja (`--accent`) e a faixa de números sempre escura (`--band`). Tema claro padrão, escuro pelo sistema.
- **Animações:** entrada do hero só em CSS; seções aparecem ao rolar (`.reveal`, via IntersectionObserver em `main.js`). O estado escondido só existe com a classe `js` no `<html>`, então sem JavaScript tudo aparece. Quem prefere menos movimento não vê animação.
- **Contato:** o formulário só monta um link `mailto:` com assunto e mensagem; nada é enviado pela página.

## Design system

`DESIGN.md` é o padrão de design e de qualidade do portfólio e das páginas de cliente: tokens, componentes, movimento, acessibilidade, texto, critérios de aceite e dívidas conhecidas. O `CLAUDE.md` manda o Claude Code ler esse arquivo antes de mexer em interface. Ao mudar um token em `styles.css`, atualize o `DESIGN.md` no mesmo commit.

## Skills de design

`.claude/skills/` traz três skills para o Claude Code usar em mudanças futuras de UI: `emil-design-eng` (Emil Kowalski, animação), `make-interfaces-feel-better` (Jakub Krehel, detalhes de interface) e `impeccable` (Paul Bakaus, checklist anti "AI slop"). A origem, a versão e o modo de atualizar cada uma estão na seção Skills do `DESIGN.md`.

## Rodar localmente

```bash
npx serve .
```

## Deploy

Push na `main` publica via GitHub Pages. O arquivo `CNAME` aponta para `luccazovedi.tech`.

## SEO

- Depois de editar `projects.js`, rode `node scripts/prerender.mjs`. Ele grava a lista de projetos e os números da faixa no `index.html` e a lista de projetos no `llms.txt` (para buscadores e assistentes de IA que não executam JavaScript) e atualiza a data do `sitemap.xml`.
- Título, descrição, Open Graph e dados estruturados (JSON-LD) ficam no `<head>` do `index.html`.
- `assets/og.png` é a imagem que aparece ao compartilhar o link. `robots.txt`, `sitemap.xml` e `llms.txt` ficam na raiz.
