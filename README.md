# luccazovedi.tech

Currículo online de Lucca Zovedi. HTML, CSS e JavaScript puros, sem build, publicada no GitHub Pages.

## Editar

- **Currículo:** `curriculo.js` guarda experiência, competências e formação, em `pt`/`en`. Dado sem confirmação fica entre colchetes, ex. `[mês/ano]`, e trava o `prerender.mjs` até ser preenchido (para uma prévia, use `--rascunho`).
- **Projetos:** `projects.js`. Cada item tem `show` (true/false), `type`, `slug`, textos em `pt`/`en`, `tags`, `live`, `code` e `image`. `system` vira lista com link do código, e `site` vira grade de prévias, na ordem da lista. O case do MeuChatFinanceiro (`product`) fica escrito no `index.html`. O HTML sai de `render.js`, usado pelo navegador e pelo prerender.
- **Contato e redes:** `window.SITE` no topo de `projects.js`. O bloco de contato do topo da página fica no `index.html`.

## Adicionar um projeto

1. **Site de cliente hospedado aqui:** crie uma pasta com o slug (ex. `gracianos/`, `moderna/`) com o `index.html` e os arquivos dele. Ele fica em `luccazovedi.tech/<slug>/`. Enquanto for proposta sem aprovação do cliente, mantenha `<meta name="robots" content="noindex">` na página.
2. **Prévia:** `node scripts/shot.mjs <url ou pasta/index.html> <slug>` grava `assets/<slug>.jpg` no tamanho dos cards (precisa do Playwright; veja o topo do script).
3. **Cadastro:** acrescente o item em `projects.js` na posição em que deve aparecer. Propostas ficam com `show: false`: a página segue no ar no endereço dela, e a vitrine é o site da Órbita Studio.
4. **Publicar:** rode `node scripts/prerender.mjs` (atualiza `index.html`, `llms.txt` e `sitemap.xml`) e faça o commit.

Para divulgar um projeto específico, use o link com âncora: `luccazovedi.tech/#<slug>`.
- **Textos PT/EN:** o português fica no `index.html` e o inglês no dicionário `EN`, em `main.js`.
- **Cores e tipografia:** variáveis em `:root` no `styles.css`. Fonte Inter, em `assets/fonts/`. Paleta: neutros da escala zinc (`--ink`, `--ink-2`, `--muted`, `--faint`, `--line`, `--surface`) e um único acento laranja (`--accent`). Tema claro padrão, escuro pelo sistema.
- **Animações:** ficam em `motion.js`, sem biblioteca: nome do topo, frase, pilha do MeuChatFinanceiro, galeria de sites, faixas de competências e fechamento. A linha da experiência é só CSS. O `DESIGN.md`, em Motion, descreve cada cena. Sem JavaScript tudo aparece, e quem prefere menos movimento vê a página estática.
- **PDF:** `node scripts/pdf.mjs` imprime a própria página em `assets/curriculo-lucca-zovedi.pdf` e `assets/resume-lucca-zovedi.pdf`. Rode sempre depois do prerender.

## Design system

`DESIGN.md` é o padrão de design e de qualidade do portfólio e das páginas de cliente: tokens, componentes, movimento, acessibilidade, texto, critérios de aceite e dívidas conhecidas. O `CLAUDE.md` manda o Claude Code ler esse arquivo antes de mexer em interface. Ao mudar um token em `styles.css`, atualize o `DESIGN.md` no mesmo commit.

## Skills de design

`.claude/skills/` traz três skills para o Claude Code usar em mudanças futuras de UI: `emil-design-eng` (Emil Kowalski, animação), `make-interfaces-feel-better` (Jakub Krehel, detalhes de interface) e `impeccable` (Paul Bakaus, checklist anti "AI slop").

## Rodar localmente

```bash
npx serve .
```

## Deploy

Push na `main` publica via GitHub Pages. O arquivo `CNAME` aponta para `luccazovedi.tech`.

## SEO

- Depois de editar `curriculo.js` ou `projects.js`, rode `node scripts/prerender.mjs`. Ele grava currículo e projetos no `index.html` e no `llms.txt` (para buscadores e assistentes de IA que não executam JavaScript) e atualiza a data do `sitemap.xml`.
- Título, descrição, Open Graph e dados estruturados (JSON-LD) ficam no `<head>` do `index.html`.
- `assets/og.png` é a imagem que aparece ao compartilhar o link. `robots.txt`, `sitemap.xml` e `llms.txt` ficam na raiz.
