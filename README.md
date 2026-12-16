# helo-marketing-lp

Landing page (página de vendas) da **Helô**, assistente de IA de atendimento e qualificação de pacientes via WhatsApp para clínicas de saúde e estética.

O conteúdo e o visual ainda estão sendo refinados diariamente. Qualquer informação real que ainda não esteja disponível (métricas, prazos, casos de uso) deve ser marcada no texto com `[preencher: ...]` e nunca inventada; hoje não há nenhuma marcação pendente.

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
