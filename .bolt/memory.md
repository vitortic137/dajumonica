# Project memory

## Product intent & audience

- Site institucional do **DAJU Hair Design**, salão de cabelo em Vila Velha/ES.
- Hair designer: **Juju Henriquez**.
- Público: clientes do salão, buscando informação de serviços e agendamento.
- Idioma do produto: português (Brasil).

## Brand personality & voice

- Tom editorial e premium, alinhado a um salão de hair design.
- Foco em apresentação profissional e identidade da hair designer.

## Visual design & UX direction

- Stack visual: Tailwind CSS + Radix UI (componentes acessíveis).
- Landing page editorial com seções previstas: hero, sobre a Juju, serviços, galeria, agendamento.
- Layout ainda não implementado — nenhum componente ou estilo foi criado.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind CSS.
- Bibliotecas instaladas: React Router, Radix UI, TanStack Query, Recharts, React Hook Form, Zod, Supabase.
- Deploy via Docker + docker-compose + nginx.
- `index.html` já contém metadados SEO ricos em PT-BR: Open Graph, Twitter Cards e JSON-LD `HairSalon` (endereço, telefone, áreas atendidas, Instagram).
- Estado atual: **esqueleto vazio** — não existe `src/`, `main.tsx`, `App.tsx`, nem qualquer código de aplicação. O site não abre.
- Existe um arquivo vazio chamado `C` (provável typo/acidente, 0 bytes) — remover.
- Favicon e manifest não referenciados no HTML.

## Open questions & assumptions

- Confirmar identidade visual exata (cores, tipografia, logo) do DAJU.
- Definir estrutura completa de serviços e preços do salão.
- Confirmar fluxo de agendamento (formulário simples vs. integração com agenda/Supabase).
- Supabase já listado nas dependências, mas sem config visível — verificar se há projeto provisionado.
- Aproveitar dados do JSON-LD já no `index.html` como fonte de verdade para contato e endereço.