
# Cheap Flights MVP (deploy em 2 minutos)

Este projeto já está pronto para ser **importado no Vercel** e ganhar uma URL pública.
Funciona **sem chaves** (usa dados MOCK). Depois, é só adicionar suas chaves de API para resultados reais.

## Deploy (o jeito mais fácil)
1. Crie uma conta no **Vercel** (se ainda não tiver).
2. Crie um repositório no GitHub e **suba estes arquivos** (ou use "New Project" no Vercel e arraste o zip).
3. No Vercel, clique em **Deploy**. Em ~1–2 minutos você terá uma URL `https://...vercel.app`.

> Não precisa configurar nada. O app roda com dados mockados por padrão.

## Rodar localmente
```bash
npm install
npm run dev
# abra http://localhost:3000
```

## Ativar provedores reais (opcional)
- Defina as env vars no painel do Vercel (Project → Settings → Environment Variables):
```
AMADEUS_KEY=xxxxx
AMADEUS_SECRET=xxxxx
```
- A busca tentará usar Amadeus; se as chaves não estiverem presentes, volta ao **modo MOCK** automaticamente.

## Pastas
- `app/page.tsx` — UI da busca (Next.js App Router)
- `app/api/search/route.ts` — API de busca (usa Amadeus se existir, senão MOCK)
- `app/api/cron/price-watch/route.ts` — endpoint de cron (apenas demonstração)
- `lib/mock.ts` — gerador de tarifas falsas mas plausíveis (para visual)
- `vercel.json` — agenda um cron a cada 6h (pode remover se quiser)
