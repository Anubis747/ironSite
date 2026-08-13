# IronLynk — site (ironlynk.app)

Landing page do IronLynk. Vue 3 + Vite, sem backend próprio.
Substitui a página "Em breve" que estava no ar.

## Rodar

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera dist/
npm run preview   # serve o dist/ localmente
```

## Deploy (Cloudflare Pages)

O domínio `ironlynk.app` está no projeto Pages **`fit147-cmgs-987`** (upload direto, sem Git conectado).

```bash
npm run deploy
# equivale a: npm run build && npx wrangler pages deploy dist --project-name fit147-cmgs-987
```

## Estrutura

```
index.html            landing (head com SEO, OG e JSON-LD)
suporte/index.html    página de suporte — é a "Support URL" exigida pelas lojas
src/copy.js           TODO o texto do site, em PT-BR e EN. Mexer aqui, não nos componentes.
src/lang.js           idioma corrente (detecta navegador, salva no localStorage)
src/components/       seções da landing
public/
  privacidade.html    copiado de fitapp/legal/privacy.html
  termos.html         copiado de fitapp/legal/terms.html
  _headers            CSP + cache (Cloudflare Pages)
  _redirects          /privacy → /privacidade.html, /terms → /termos.html, /support → /suporte/
  robots.txt sitemap.xml og-image.png favicon.png ironlynk-logo.png
```

## URLs para os formulários das lojas

| Campo | URL |
|---|---|
| Marketing / App URL | `https://ironlynk.app/` |
| Privacy Policy URL | `https://ironlynk.app/privacidade.html` (ou `/privacy`) |
| Terms of Use (EULA) | `https://ironlynk.app/termos.html` (ou `/terms`) |
| Support URL | `https://ironlynk.app/suporte/` (ou `/support`) |

## Pendências antes do lançamento

- **Tabela de planos é rascunho.** `src/copy.js` → `plans.rows`. O limite de alunos está como
  "até X" de propósito. Trocar quando o modelo estiver fechado, ou remover a seção.
- **Screenshots do app.** A landing hoje não tem imagem de tela nenhuma. Assim que houver
  build nas lojas, entra uma seção de screenshots (converte muito mais que texto puro).
- **Placeholders `[REVISAR]`** nas páginas legais (razão social e foro) vieram do arquivo
  original em `fitapp/legal/`. Atualizar lá e recopiar para `public/`.
- **Badges das lojas.** Hoje são chips de texto "Em breve". Trocar pelos badges oficiais
  (Apple e Google exigem a arte deles) quando os links existirem.
- **og-image.png** é o logo centralizado em fundo preto. Vale uma arte dedicada 1200×630.

## Formulário de lista de espera

Posta em `https://vdrwihyshowqsljpaesq.supabase.co/functions/v1/waitlist-signup`
(Edge Function do Supabase que já estava em uso na página antiga), com honeypot anti-bot.
Nenhuma chave fica exposta no cliente. Os e-mails caem na tabela `waitlist`.
