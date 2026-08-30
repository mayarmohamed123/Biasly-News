# Biasly news detail page

## Goal

Implement a readable, responsive Biasly news-detail route from the attached reference. It should present a full article, AI analysis summary, and related analyses while matching the existing editorial visual language—without the overly tiny typography used in the prior home-page mock.

## Skills read

- No approved project skill applies directly to this static Tailwind UI implementation.
- Next.js 16 local documentation for App Router dynamic segments, async `params`, pages, and Tailwind CSS.

## Existing code inspected

- `app/page.tsx` composes the Tailwind home page from reusable components and typed temporary story data.
- `components/home/site-header.tsx` and `components/home/site-footer.tsx` provide the shared site shell.
- Home-page components use Tailwind CSS v4 utilities and `components/home/types.ts` provides a typed article preview contract.
- No Supabase article query/detail route or local photo asset exists yet.

## Decisions and assumptions

- Add a dynamic route at `app/articles/[slug]/page.tsx`, using Next.js 16’s promise-based `params` API. It will render a typed static detail preview until the Supabase read layer exists.
- Reuse the existing shared header and footer rather than duplicate them.
- Add new reusable detail components under `components/articleDetail/`; use camelCase filenames as requested. Component functions will be PascalCase to remain valid React JSX components.
- Create the large hero visual as a Tailwind-only monochrome editorial treatment so no external image configuration, network image, or new binary asset is needed. Its component can be replaced later with the stored article image URL.
- The static reference content is display-only; no scraping, analysis, authentication, or database work is included.

## Files likely to change

- `app/articles/[slug]/page.tsx`
- `components/articleDetail/articleHero.tsx`
- `components/articleDetail/articleContent.tsx`
- `components/articleDetail/analysisSummary.tsx`
- `components/articleDetail/relatedAnalysis.tsx`
- `components/articleDetail/types.ts`

## Visual interpretation

- Preserve the slim gray-gradient header and pale warm page background used by the home page.
- Use a centered, constrained article column: compact category/date byline, a large but normal reading-scale serif headline (about 38–48px desktop; 30–36px mobile), then a wide monochrome hero visual.
- Below, use a two-column desktop layout: a 16px body with 1.7 line-height on the left; a warm, bordered analysis summary card on the right. Stack the summary before/after the body gracefully on smaller viewports.
- The summary card includes an icon, AI-estimated framing label, readable neutral-summary copy, and compact but legible metrics for political leaning, confidence, and framing notes.
- Add a Related Analysis section with four compact cards and visually lighter dividers, then the existing footer.
- Keep labels at 11–12px minimum, metadata at 12px minimum, cards at 13–14px, and body copy at 16px. Avoid all 6–10px production text styles.
- Keep all styling in Tailwind utilities; do not add page-specific CSS rules to `app/globals.css`.

## Implementation requirements

1. Create a typed `ArticleDetail` model plus related-analysis data model in `components/articleDetail/types.ts`.
2. Add the Next.js 16 dynamic detail page that awaits `params`, renders the preview detail record, and composes reusable components.
3. Build `ArticleHero`, `ArticleContent`, `AnalysisSummary`, and `RelatedAnalysis` with focused, explicit typed props and camelCase filenames.
4. Use Tailwind CSS utilities exclusively for layout, typography, images/artwork, responsive breakpoints, focus states, hover states, and borders.
5. Use semantic landmarks and elements: `article`, `header`, `figure`, `figcaption` when useful, `aside` for AI analysis, and `section` for related analyses.
6. Clearly label political-framing output as “AI-estimated”; include the disclaimer that framing is an interpretation of article language, not objective fact.
7. Ensure all links and interactive elements have accessible names and visible focus styles.
8. Do not add dependencies, API routes, data calls, secrets, or browser-side mutations.

## Security requirements

- This is a static presentation route only. It must not access or expose Supabase, Clerk, Oxylabs, OpenAI, or any secret.
- Do not run scraping or AI analysis from the page.

## Acceptance criteria

- `/articles/the-shifting-tides-of-global-economic-policy` renders the full article-detail view.
- The page visually follows the supplied reference: compact header, article heading/meta, large monochrome hero visual, readable main text, right-hand AI summary, related-analysis cards, and footer.
- Desktop typography is conventionally readable, with article body at 16px or larger and no production text below 11px.
- At tablet/mobile sizes the main content and analysis card stack cleanly, related cards reflow, and no horizontal overflow appears.
- Detail component filenames are camelCase, types are explicit, and styling uses Tailwind utilities instead of page-specific CSS.
- Typecheck, lint, and production build pass.

## Checks to run

```powershell
npm run typecheck
npm run lint
npm run build
```

## Manual test steps after implementation

1. Run `npm run dev` from the project root.
2. Open `http://localhost:3000/articles/the-shifting-tides-of-global-economic-policy` and confirm title, body, metrics, and related analyses use normal readable sizes.
3. Resize to 1024px, 768px, and 360px; verify the analysis card and related cards stack cleanly without clipping.
4. Tab through header links, related article links, and footer links; ensure every focus state is visible.
