# helo-marketing-lp

Landing page (página de vendas) da **Helô**, assistente de IA de atendimento e qualificação de pacientes via WhatsApp para clínicas de saúde e estética.

Esta é a primeira versão de código, baseada no protótipo visual aprovado em andamento. O conteúdo ainda está sendo refinado diariamente — trechos marcados com `[preencher: ...]` indicam dados reais que ainda faltam (métricas, prazos, casos de uso específicos).

## Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- React 19 + TypeScript
- Tailwind CSS

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

```
app/            # layout, página e estilos globais
components/     # uma seção da landing page por componente
lib/            # constantes compartilhadas (ex: link do WhatsApp)
```

## Deploy

Pensado para deploy direto na [Vercel](https://vercel.com) (zero configuração extra necessária).
