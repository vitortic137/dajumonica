# Project memory

## Product intent & audience

- Personal website for Juju, a Hair Designer based in Itapuã · Vila Velha/ES, Brazil.
- Promotes authorial, low-maintenance cuts that enhance natural beauty; personalized visagismo.
- Audience: women seeking effortless beauty, confidence, and personalized hair design.
- Primary conversion: WhatsApp contact (CTAs throughout the site).
- Site language: Portuguese (pt-BR).

## Brand personality & voice

- Editorial, elegant, feminine, confident — no longer "rebelde/sensível"; pivoted to "Desperte sua melhor versão."
- First-person voice of Juju across all sections ("Eu não sou cabeleireira. Sou Hair Designer.").
- Tone: warm confidence, personalized visagismo, effortless beauty.

## Visual design & UX direction

- Palette: cobre rosé (copper rosé), black, golden/dourado claro accents; muted text uses a lighter taupe for mobile contrast.
- Typography: elegant serif for headlines; "melhor versão" highlighted in italic with cobre rosé gradient.
- Location "Itapuã · Vila Velha/ES" shown in golden above hero headline.
- Home page order: Hero → Sobre a Juju → Serviços → Antes/Depois (interactive sliders) → Quiz de Direção → Depoimentos → Contato.
- BeforeAfterSlider: 3 interactive drag-to-compare sliders using local WebP photos (no external video deps).
- Floating WhatsApp button styled in cobre rosé/gold (not default green); mobile spacing adjusted to avoid footer overlap.
- Images: WebP, lazy-loaded below the fold with `decoding="async"`; total image weight ~1.1 MB.

## Decisions, constraints & rationale

- Must run independently on user's VPS — no Supabase, no external Edge Functions, no coverr.co videos.
- Removed orphaned files: unused image assets (9 files), AI photo-analysis component, payment skeleton, dead nav item.
- Centralized contact config in `src/config/contact.ts` with hardcoded WhatsApp fallback so CTAs never fail without `VITE_WHATSAPP_URL`.
- WhatsApp pre-filled messages are contextual per origin section (Hero, Serviços, Sobre, Quiz result by archetype, Depoimentos, Contato).
- Build output: ~377 KB JS, ~1.1 MB images; production build passes.
- Visual/live preview verification still pending (dev server not reachable in session).

## Open questions & assumptions

- Live visual QA not yet confirmed: slider drag behavior, floating button on mobile, console errors, text contrast in sunlight.
- Assumes the WhatsApp number in `contact.ts` fallback is the correct official one; user should verify.
- Assumes removed "AI photo analysis" and "payment skeleton" features are not needed for VPS launch.