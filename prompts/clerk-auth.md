# Prompt: Clerk Authentication Implementation

## Goal
Implement Clerk authentication into the Next.js application (`biasly`), including installing `@clerk/nextjs`, setting up `ClerkProvider` in `app/layout.tsx`, adding `middleware.ts` for session handling, creating `/sign-in` and `/sign-up` catch-all pages, and integrating Clerk authentication UI components (`<SignedIn>`, `<SignedOut>`, `<UserButton>`, `<SignInButton>`, `<SignUpButton>`) into `SiteHeader`.

## Skills Read
- `.agents/skills/clerk/SKILL.md`
- `.agents/skills/clerk-setup/SKILL.md`
- `.agents/skills/clerk-nextjs-patterns/SKILL.md`

## Existing Code Inspected
- `package.json`: Next.js 16.3.3, React 19.2.8. No `@clerk/nextjs` dependency yet.
- `app/layout.tsx`: Root layout rendering `<html>`, `<body>`, `<SiteHeader />`, `{children}`, `<SiteFooter />`.
- `components/home/siteHeader.tsx`: Header component with hardcoded "Sign in" and "Get started" links.
- `.env.local`: Contains `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.

## Decisions & Assumptions
1. **SDK**: Install `@clerk/nextjs` (latest version supporting React 19 / Next.js 16).
2. **Provider**: Wrap `{children}` inside `<body>` with `<ClerkProvider>` in `app/layout.tsx`.
3. **Proxy (Middleware)**: Create `proxy.ts` at root level using `clerkMiddleware()` from `@clerk/nextjs/server` (In Next.js 16, `middleware.ts` is deprecated and renamed to `proxy.ts`). The home page (`/`), news details (`/articles/[id]`), and static assets remain public by default, with session state active across all pages.
4. **Auth Routes**: Add catch-all route pages at `app/sign-in/[[...sign-in]]/page.tsx` and `app/sign-up/[[...sign-up]]/page.tsx` using Clerk's `<SignIn />` and `<SignUp />` components.
5. **Header Auth UI**: Update `SiteHeader` to use Clerk Core 3 `<Show>` component:
   - When signed out (`<Show when="signed-out">`): show "Sign in" (`<SignInButton mode="modal">`) and "Get started" (`<SignUpButton mode="modal">`).
   - When signed in (`<Show when="signed-in">`): show `<UserButton />`.
6. **Environment Variables**: Append `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up` to `.env.local`.

## Files Likely to Change
- [MODIFY] `package.json` (add `@clerk/nextjs`)
- [MODIFY] `.env.local` (add sign-in and sign-up route env vars)
- [MODIFY] `app/layout.tsx` (wrap layout with `ClerkProvider`)
- [NEW] `proxy.ts` (create Clerk proxy for Next.js 16)
- [NEW] `app/sign-in/[[...sign-in]]/page.tsx` (sign in catch-all page)
- [NEW] `app/sign-up/[[...sign-up]]/page.tsx` (sign up catch-all page)
- [MODIFY] `components/home/siteHeader.tsx` (replace hardcoded links with Clerk auth components)

## Implementation Requirements
- Use `@clerk/nextjs`.
- `ClerkProvider` must be inside `<body>`, not wrapping `<html>`.
- Public routes (`/`, `/articles/*`, `/api/*`) must remain accessible.
- Maintain responsive navigation in `SiteHeader` across mobile (<460px), tablet (<700px), and desktop.

## Security Requirements
- Ensure `CLERK_SECRET_KEY` is kept private and never exposed to the client bundle.
- Protect auth routes using Clerk's built-in token verification in `middleware.ts`.

## Acceptance Criteria
- `@clerk/nextjs` is installed cleanly.
- `npm run typecheck` and `npm run build` complete without errors.
- Unauthenticated users can view public pages (`/`, news detail pages).
- Users can click "Sign in" or "Get started" to authenticate via modal or dedicated sign-in/up routes.
- Authenticated users see the `<UserButton>` avatar menu in `SiteHeader` and can sign out.

## Checks to Run
- `npm run typecheck`
- `npm run lint`

## Exact Manual Test Steps
1. Run `npm run dev` and open `http://localhost:3000`.
2. Observe the site header: verify "Sign in" and "Get started" buttons appear for unauthenticated users.
3. Click "Sign in" to open the Clerk Sign-In modal/page.
4. Sign in with test credentials or create a test account.
5. Confirm that the site header transforms to display the `<UserButton />` user avatar upon successful authentication.
6. Click the user avatar and choose "Sign out"; verify the header updates back to the signed-out state ("Sign in" / "Get started").
