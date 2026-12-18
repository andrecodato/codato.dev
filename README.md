# codato.dev

Site pessoal e cartão de visitas do André Codato: infraestrutura e sistemas sob medida, cases, serviços e notas.

**Stack:** Next.js 16 (App Router, export estático) · React 19.3 · TypeScript · Tailwind CSS 4 · MDX · nginx em Docker

Não existe servidor Node em produção: `npm run build` gera a pasta `out/` com HTML, CSS e JS, e um container nginx serve esses arquivos.

## Editar o conteúdo

Todo o texto mora em `src/content/`. Os componentes só leem esses arquivos.

| Arquivo | O que tem |
|---|---|
| `site.ts` | Nome, links, número do WhatsApp, navegação e descrição |
| `servicos.ts` | Resultados, serviços e processo exibidos na home |
| `cases.ts` | Textos curtos dos cards de case (problema e o que foi feito) |
| `projects.ts` | Projetos. `featured: true` ganha card na home; `study` gera a página em `/projetos/<slug>/` |
| `lab.ts` | Cluster PVE-Inovatech (nós e guests), storage e comparativo antes/agora do case |
| `perfil.ts` | Ensino e pesquisa, trajetória, agora, stack e "Fora do terminal" |
| `notas.ts` + `notas/*.mdx` | Notas (blog). Crie o `.mdx` e registre a entrada em `notas.ts` |

O mapa do ecossistema (nós e ligações) fica em `src/components/ecosystem.tsx` e aparece em `/sobre`.

> O e-mail está `null` em `site.ts`, então não aparece no site. Preencha com o endereço que quer público.
> O número de WhatsApp em `site.ts` é um **placeholder** (`5500000000000`): troque por `55` + DDD + número antes de publicar.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera out/
npm run lint
```

## Deploy

### Docker (Proxmox do lab + Cloudflare Tunnel)

```bash
docker compose up -d --build   # sobe em http://<host>:8080
```

No `cloudflared` central do lab, adicione um hostname público (`codato.dev` e `www.codato.dev`) apontando para `http://<ip-do-container>:8080`. Nenhuma porta precisa ser aberta no firewall.

- Cabeçalhos de segurança em `deploy/security-headers.conf`. Um `add_header` dentro de `location` descarta os herdados, por isso cada `location` do `deploy/nginx.conf` inclui o snippet de novo. Ao criar um `location` novo, inclua também.
- O HSTS só é enviado quando o proxy repassa `X-Forwarded-Proto: https`, para não prender um teste em HTTP na rede local.
- A CSP precisa de `'unsafe-inline'` em `script-src` porque o export estático do Next injeta scripts inline.

### Qualquer CDN (Vercel, Cloudflare Pages, Netlify)

Comando de build `npm run build`, pasta de saída `out`.

## Estrutura

```
src/
  app/            rotas (home, /projetos, /projetos/[slug], /sobre, /ensino, /notas, /notas/[slug], feed, sitemap, OG)
  components/     UI: ecossistema, menu mobile, paleta de comandos (Ctrl+K), cluster, cards, glifos
  content/        dados e textos do site
deploy/           nginx.conf e cabeçalhos de segurança
```

## Detalhes

- Tema claro ("papel") e escuro ("grafite"), escolhido pelo sistema ou pelo botão; troca com View Transitions.
- Animações de entrada em CSS puro (scroll-driven), desligadas com `prefers-reduced-motion`.
- Menu normal no celular; a paleta de comandos com Ctrl+K, ⌘K ou `/` fica como bônus no desktop.
- Sem analytics, rastreador ou cookie.
