# Biasly app design system

## Goal

Replace the default Next.js starter screen with the first reusable visual foundation for Biasly, based on the attached UI reference. Deliver the design system as a polished home-route showcase that also establishes global tokens and typography for upcoming article and authentication views.

## Skills read

- No approved project skill applies directly to a static UI foundation.
- Next.js 16 local documentation: App Router layouts and pages, global CSS/Tailwind CSS, and `next/font` usage.

## Existing code inspected

- `app/page.tsx` is the untouched Create Next App marketing screen.
- `app/layout.tsx` imports Geist and Geist Mono through `next/font/google` and has default metadata.
- `app/globals.css` contains only Tailwind v4 import and default light/dark starter tokens.
- The project uses Next.js 16.3.3, React 19, TypeScript, and Tailwind CSS v4; no component library is installed.

## Decisions and assumptions

- The attached reference is the target for the visual language, not a request to copy an opaque image literally.
- Since no application screens or data layer exist yet, the initial deliverable is a `/` design-system showcase rather than speculative news UI.
- Use the existing self-hosted Geist font family as the practical sans-serif substitute. Use a system serif display stack for editorial headings; do not add a dependency or external asset solely for typography.
- Keep the reference palette: primary charcoal `#252525`, secondary ivory `#EFEBE3`, tertiary charcoal `#272524`, neutral gray `#797776`, an off-white canvas, and a restrained blue focus/accent. Keep destructive red as a semantic token.
- Prefer semantic CSS custom properties plus Tailwind v4 theme aliases so later pages consume tokens rather than hard-coded values.
- Build icons inline as small accessible SVG React components; do not introduce an icon dependency.
- The showcase is responsive: a multi-column board on large screens, a simplified two-column grid at medium widths, and a readable stacked layout on narrow viewports.

## Files likely to change

- `app/globals.css`
- `app/layout.tsx`
- `app/page.tsx`

## Implementation requirements

1. Define global color, typography, radius, border, focus, and motion tokens in `app/globals.css`; remove the starter automatic dark-mode inversion so the system remains intentionally light.
2. Map global semantic tokens into Tailwind v4's inline theme where useful, and add a small baseline reset for box sizing, body background, selection, and keyboard focus visibility.
3. Update page metadata from the Create Next App defaults to Biasly.
4. Replace the starter page with an accessible design-system board containing:
   - four labeled color swatches with tonal ramps;
   - headline, body, and label typography samples;
   - primary, secondary, inverted, and outlined button states;
   - a search input with an icon and visible focus treatment;
   - text hierarchy samples;
   - compact navigation with active, default, and interactive icon controls;
   - square, labeled, outline, and destructive icon button variants.
5. Use semantic native controls (`button`, `input`, `nav`) with labels/`aria-label`s and clear hover, focus-visible, and disabled-ready styling.
6. Match the reference visually: warm near-white page background, subtly differentiated panel surfaces, 16-20px corner radii, hairline borders, generous panel padding, compact all-caps-style labels, and high-contrast dark controls.
7. Avoid client-side state, external data, browser mutations, API work, authentication changes, and new dependencies.

## Security requirements

- This work is presentation-only.
- Do not add environment variables, credentials, API calls, database access, or browser-side pipeline actions.

## Acceptance criteria

- `/` no longer shows Create Next App branding or links.
- The page clearly communicates the token palette, type scale, inputs, buttons, navigation, and icon button treatments shown in the supplied reference.
- All controls are keyboard focusable, have meaningful accessible names, and retain readable contrast.
- The composition is polished at desktop width and naturally stacks without clipped controls or horizontal scrolling on a 360px viewport.
- TypeScript, linting, and a production build complete successfully.

## Checks to run

```powershell
npm run typecheck
npm run lint
npm run build
```

## Manual test steps after implementation

1. Run `npm run dev` from the project root.
2. Open `http://localhost:3000` and verify the component board matches the warm neutral, charcoal, rounded visual direction of the reference.
3. Resize the browser to approximately 1024px, 768px, and 360px widths; confirm panels reflow cleanly and controls remain legible and usable.
4. Use Tab and Shift+Tab through every search, navigation, and button control; verify a clear blue focus ring is visible and no control is unlabeled to assistive technology.
