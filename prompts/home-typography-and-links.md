# Home typography, camelCase components, and detail navigation

## Goal

Make the Biasly home page comfortable to read, rename its component files to camelCase, link each home-page news card to the corresponding dynamic article-detail route, and move the shared header/footer into the application root layout.

## Skills read

- No approved project skill applies directly to this static Tailwind and route-link refactor.
- Next.js 16 local documentation for App Router pages, dynamic routes, and `Link` navigation.

## Existing code inspected

- The home page uses `components/home/` components and Tailwind utilities.
- Existing home files are kebab-case: `site-header.tsx`, `hero-section.tsx`, `article-card.tsx`, `article-image.tsx`, and `site-footer.tsx`.
- Visible home typography remains too small in several places: 6px metrics, 7–10px navigation/footer/body text, 8px metadata, 9px search text, and 11px hero copy.
- Home stories do not have slugs, and `ArticleCard` links to the placeholder `#article` instead of the dynamic `/articles/[slug]` route.
- The dynamic route `/articles/[slug]` exists and renders successfully, though it currently displays the same static preview detail record for all slugs.
- Both `app/page.tsx` and `app/articles/[slug]/page.tsx` currently render `SiteHeader` and `SiteFooter` themselves; `app/layout.tsx` only provides document metadata and the body shell.

## Decisions and assumptions

- Rename every home component filename to camelCase: `siteHeader.tsx`, `heroSection.tsx`, `articleCard.tsx`, `articleImage.tsx`, and `siteFooter.tsx`. Keep React exports PascalCase because JSX components require PascalCase.
- Update all affected imports in `app/page.tsx`, the article detail page, related-analysis component, and home components.
- Add a required `slug` field to the typed home `Story` model. Use Next.js `Link` for each card and point it to `/articles/${slug}`.
- Use the existing detail slug (`the-shifting-tides-of-global-economic-policy`) for the first card. Add meaningful unique slugs to the remaining preview cards; their URLs will resolve through the existing dynamic detail route.
- Preserve the current visual hierarchy but raise all production-visible home typography to normal sizes: labels/metadata at least 12px, card summaries at least 14px, nav and footer links at least 12px, search input at least 14px, and card metrics at least 11px.
- Preserve the user’s current larger header styling; do not reduce it back to the original small text values.
- Move `SiteHeader` and `SiteFooter` into `app/layout.tsx` so every app route shares one site shell. Remove duplicated header/footer imports and markup from the home and detail pages. Each route keeps its own semantic `<main id="top">` landmark.

## Files likely to change

- `app/page.tsx`
- `components/home/siteHeader.tsx` (renamed)
- `components/home/heroSection.tsx` (renamed)
- `components/home/articleCard.tsx` (renamed)
- `components/home/articleImage.tsx` (renamed)
- `components/home/siteFooter.tsx` (renamed)
- `components/home/types.ts`
- `components/articleDetail/relatedAnalysis.tsx`
- `app/articles/[slug]/page.tsx`
- `app/layout.tsx`

## Implementation requirements

1. Rename all five home component files to camelCase and update every import reference; do not leave duplicate old kebab-case files.
2. Convert each `ArticleCard` placeholder anchor to `next/link` and build a typed `/articles/${story.slug}` destination.
3. Add the first home story’s existing detail slug and unique slugs for remaining stories.
4. Increase all visible home page copy to readable values: no production text below 11px; use 12px+ for labels/metadata, 14px+ for summaries/inputs/navigation, and 11px+ for metrics.
5. Keep the existing Tailwind-only approach, responsive breakpoints, focus styles, and editorial composition.
6. Update the root application layout to render `SiteHeader`, `children`, and `SiteFooter` in that order. Remove route-level duplicates so a page never renders the site chrome twice.
7. Do not add dependencies, API calls, Supabase calls, client state, credentials, or browser mutations.

## Security requirements

- This is a presentation and routing refactor only. It must not access server secrets, APIs, database clients, scraping services, or AI services.

## Acceptance criteria

- No `components/home/` filename uses kebab-case.
- Every visible home-page text element is comfortably readable at normal browser zoom; no visible home text is below 11px.
- Clicking the first news card opens `/articles/the-shifting-tides-of-global-economic-policy`; all other cards navigate to a dynamic article route.
- Home-card links preserve accessible names and keyboard focus styling.
- Both `/` and `/articles/the-shifting-tides-of-global-economic-policy` render one shared header and one shared footer via `app/layout.tsx`.
- TypeScript, lint, and production build pass.

## Checks to run

```powershell
npm run typecheck
npm run lint
npm run build
```

## Manual test steps after implementation

1. Run `npm run dev` from the project root and visit `http://localhost:3000`.
2. Confirm home page navigation, search copy, article metadata, summaries, metrics, footer, and labels are readable without zooming.
3. Click “The Shifting Tides of Global Economic Policy” and verify the browser navigates to `/articles/the-shifting-tides-of-global-economic-policy`.
4. Tab to each article card and press Enter; verify it has a visible focus state and navigates to its `/articles/[slug]` route.
5. Visit the detail URL directly and verify it has the same shared header and footer as the home page, with no duplicated site chrome.
