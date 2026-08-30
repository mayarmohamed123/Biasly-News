# Biasly editorial home page

## Goal

Replace the design-system showcase at `/` with the Biasly editorial home page shown in the attached reference: an understated newspaper-like landing page with a slim navigation bar, centered analytical-value hero, latest-analysis article card grid, and compact footer.

## Skills read

- No approved project skill applies directly to this static presentation implementation.
- Next.js 16 local documentation: App Router layouts/pages and global CSS with Tailwind CSS.

## Existing code inspected

- `app/page.tsx` currently renders the previously approved Biasly design-system showcase using inline SVG icons and static visual samples.
- `app/globals.css` contains the warm neutral palette, editorial serif typography, keyboard focus styling, and styles specific to that showcase.
- `app/layout.tsx` has Biasly metadata and intentionally uses system font stacks because this environment cannot fetch Google Fonts during a production build.
- There is no Supabase query layer, article table client, seeded data, or local editorial image assets in the repository yet.

## Decisions and assumptions

- Implement this as the requested visual home page only; do not add Supabase, scraping, or AI plumbing outside the stated scope.
- Use a typed in-module preview-card data array solely to reproduce the reference while the real persisted article query layer does not exist. Structure cards so their values map directly to the eventual stored article and analysis fields.
- Use CSS-generated editorial image treatments rather than adding remote-image configuration, downloading assets, or introducing an image dependency. They will retain the monochrome, archival visual balance of the reference while avoiding external requests.
- Preserve existing global colors where they fit; replace showcase-only styles with reusable home-page styles.
- Header links and cards will be accessible links with placeholder `#` routes until their real pages are implemented. The search control remains visual-only and does not query or mutate data.

## Files likely to change

- `app/page.tsx`
- `app/globals.css`
- `app/layout.tsx` (only if title/description refinement is useful)

## Visual interpretation

- Canvas: nearly white with a soft warm blush tint; hairline cool-gray dividers.
- Header: 32-40px tall, slim black wordmark at left, compact spaced navigation, search glyph, sign-in link, and dark rectangular get-started control at right.
- Hero: substantial blank breathing room, centered serif headline in two lines, narrowly set explanatory copy, and a simple bordered search field below.
- Main: restrained container width, tiny all-caps “Latest analyses” section label, thin rule, three equal editorial cards with monochrome visual blocks, metadata, serif headlines, concise summaries, and tiny analytical measures along the bottom.
- Footer: pale contrasting band with wordmark, small mission text, and a right-aligned legal/navigation link row.
- Type: system serif display face for headlines; compact system sans for labels, navigation, metadata, controls, and body text.
- Spacing: intentionally generous vertical rhythm, 12-16px card gaps, 1px separators, almost-square images, and no gratuitous shadows or rounded component surfaces.
- Responsive behavior: hide lower-priority header links at small widths; retain sign-in and get-started controls; cards become one column on narrow phones and two columns on tablets; footer stacks naturally.

## Implementation requirements

1. Replace the design-system showcase with semantic header, main, articles section, card list, and footer landmarks.
2. Create a lightweight inline SVG search icon and use semantic `<a>`, `<button>`, and `<input>` elements with accessible labels.
3. Render exactly three visual preview article cards reflecting the reference’s title/content hierarchy and bias-analysis context, with an image-treatment element, category/date metadata, headline, synopsis, and three compact analysis metrics.
4. Implement responsive styles in `app/globals.css`, including a desktop max-width, mobile layout, focus-visible treatment, hover states, and overflow-safe typography.
5. Update title and description metadata only if the existing metadata does not accurately represent the finished home page.
6. Remove styling that is exclusively tied to the old component showcase; retain global tokens that support the home page.
7. Do not add dependencies, API calls, authentication wiring, database calls, images requiring network access, environment variables, or client-side state.

## Security requirements

- The page must not expose or access credentials, admin secrets, Supabase service keys, Oxylabs credentials, or OpenAI credentials.
- Do not trigger scraping, analysis, scheduling, or any server mutation from the browser.

## Acceptance criteria

- The `/` route closely mirrors the attached home-page composition and visual restraint, replacing the design-system board completely.
- The desktop view shows a compact header, centered hero, three-card latest-analysis grid, and full-width footer without horizontal overflow.
- At 768px and 360px, navigation, cards, and footer reflow cleanly with readable text and usable controls.
- Interactive elements have accessible names and visible keyboard focus states.
- No external images, new packages, APIs, or database changes are introduced.
- Type checking, linting, and a production build pass.

## Checks to run

```powershell
npm run typecheck
npm run lint
npm run build
```

## Manual test steps after implementation

1. Run `npm run dev` from the project root.
2. Open `http://localhost:3000` at desktop width and compare the header density, centered hero proportions, latest-analysis three-card grid, and footer hierarchy against the supplied reference.
3. Resize to about 768px and 360px; confirm that the cards and footer stack naturally and the header remains uncluttered.
4. Use Tab and Shift+Tab to reach each header link, search input, article card, and footer link; confirm each receives a visible focus indicator.
