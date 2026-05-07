# Tiago Rodrigues Advogados & Associados

Site institucional do escritório **Tiago Rodrigues Advogados & Associados** — advocacia empresarial e consultiva em Brasília/DF.

> Estratégia jurídica. Resultados reais.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- Tipografia: Cinzel · Cormorant Garamond · Inter (via `next/font`)
- API route nativa Next.js para captura de leads

## Estrutura

```
src/
├─ app/
│  ├─ api/lead/         # POST  → captura de leads
│  ├─ api/lead/list/    # GET   → listagem admin (token)
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
│  ├─ Logo.tsx          # Lockup oficial + monograma
│  ├─ Header.tsx        # Header fixo + nav desktop
│  ├─ MobileMenu.tsx    # Drawer mobile
│  ├─ Hero.tsx
│  ├─ Areas.tsx         # 8 áreas de atuação
│  ├─ About.tsx
│  ├─ Differentials.tsx
│  ├─ CTA.tsx
│  ├─ Contact.tsx + ContactForm.tsx
│  ├─ Footer.tsx
│  ├─ WhatsAppFloat.tsx
│  └─ RevealOnScroll.tsx
public/
├─ logo/                # Lockup + monograma (transparentes)
└─ favicon.png
data/
└─ leads.json           # Leads capturados (gitignored)
```

## Desenvolvimento

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build de produção

```bash
npm run build
npm start
```

## Captura de leads

O formulário envia `POST /api/lead` com nome, telefone, e-mail, endereço, área e causa.
Cada lead é gravado em `data/leads.json` e em seguida o WhatsApp é aberto com a mensagem pré-formatada.

### Variáveis de ambiente opcionais

```env
# Encaminha cada lead capturado para um webhook externo (Make, n8n, Zapier, CRM)
LEAD_WEBHOOK_URL=https://...

# Habilita endpoint admin GET /api/lead/list?token=<token>
LEAD_ADMIN_TOKEN=trocar-por-um-token-secreto
```

Sem `LEAD_ADMIN_TOKEN` configurado, o endpoint de listagem retorna 404.

## Identidade visual

Paleta:
- Preto institucional `#0B0B0B`
- Dourado premium `#B08D57`
- Dourado claro `#D6B36A`
- Branco neve `#F5F5F5`

## Contato

- WhatsApp: 61 98408-6065
- E-mail: contato@tiagorodrigues.adv.br
- Brasília/DF
