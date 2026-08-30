# Tailwind and reusable home-page component refactor

## Goal

Refactor the Biasly home page to use Tailwind CSS v4 utilities for all page and component styling, while splitting the current monolithic `app/page.tsx` into small reusable home-page components. Preserve the approved editorial design and responsive behavior.

## Skills read

- No approved project skill applies directly to a Tailwind-only UI refactor.
- Next.js 16 local documentation for App Router pages, global CSS, and Tailwind CSS usage.

## Existing code inspected

- `app/page.tsx` contains the complete header, hero, typed preview stories, article cards, footer, and inline search icon.
- `app/globals.css` currently contains nearly all home-page style rules, including layout, responsiveness, article-image CSS treatments, states, and global base rules.
- Tailwind CSS v4 is configured via `@import "tailwindcss"` and `@tailwindcss/postcss`; no component library is installed.

## Decisions and assumptions

- Use Tailwind utility classes and arbitrary values where necessary for the supplied pixel-sensitive visual direction. Do not move page-specific CSS into a CSS Module or a second bespoke stylesheet.
- Retain only genuinely global CSS in `app/globals.css`: Tailwind import, CSS variables/tokens, base body styles, scroll behavior, and the screen-reader-only helper.
- Create components under `components/home/`:
  - `site-header.tsx`
  - `hero-section.tsx`
  - `article-card.tsx`
  - `article-image.tsx`
  - `site-footer.tsx`
  - `types.ts` for the preview article contract where useful.
- `app/page.tsx` remains a concise server component that owns the three preview records, maps them to `ArticleCard`, and composes the page sections.
- CSS-generated editorial artwork remains self-contained in `ArticleImage`, expressed with Tailwind class names and nested markup rather than custom selectors or external assets.
- No data source, routing behavior, or feature scope changes. The typed preview data remains temporary until a Supabase query layer exists.

## Files likely to change

- `app/page.tsx`
- `app/globals.css`
- `components/home/site-header.tsx`
- `components/home/hero-section.tsx`
- `components/home/article-card.tsx`
- `components/home/article-image.tsx`
- `components/home/site-footer.tsx`
- `components/home/types.ts`

## Implementation requirements

1. Convert all page layout, typography, color, spacing, border, responsive, hover, and focus styles from `app/globals.css` to Tailwind classes in the relevant components.
2. Use a consistent Tailwind class order and preserve the current visual details: narrow header, newspaper-serif headings, warm canvas, borders, sizing, card grid, and responsive breakpoints.
3. Build the reusable components listed above with explicit TypeScript props; use the shared article type for `ArticleCard` and `ArticleImage`.
4. Keep inline SVG icons local and accessible; do not add an icon dependency.
5. Ensure the CSS-art image variants use Tailwind utilities/arbitrary values only and are selected by a typed image-style prop.
6. Simplify `app/page.tsx` to composition and static preview data only.
7. Do not add packages, browser state, API calls, Supabase calls, credentials, or external image requests.

## Security requirements

- This is a presentation refactor only. Do not expose or access any credential, server secret, database client, scraping service, or AI service.

## Acceptance criteria

- The rendered `/` page retains the current approved visual composition at desktop, tablet, and mobile widths.
- `app/globals.css` contains no home-page- or component-specific selectors.
- Reusable header, hero, article card/image, and footer components exist under `components/home/` with typed, focused interfaces.
- `app/page.tsx` is concise and has no embedded page-specific visual markup beyond section composition and preview data.
- Typecheck, lint, and production build pass.

## Checks to run

```powershell
npm run typecheck
npm run lint
npm run build
```

## Manual test steps after implementation

1. Run `npm run dev` from the project root and open `http://localhost:3000`.
2. Compare the desktop page to the previously approved home-page reference: header density, hero spacing, article cards, and footer must remain visually consistent.
3. Resize to approximately 768px and 360px and confirm the article grid shifts from three columns to two and then one column without overflow.
4. Tab through every header link, the search input, each article card, and footer links to verify visible focus states.
