import Link from "next/link";
import {
  Show,
  UserButton,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 4 4" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="h-15 border-b border-black/20 bg-linear-to-b from-[#e5e3e2] via-[#a4a19f] to-[#8e8c8a] max-[460px]:h-10">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-full w-[calc(100%-2.625rem)] max-w-290 items-center max-[700px]:w-[calc(100%-2rem)]">
        <Link
          href="/"
          aria-label="Biasly home"
          className="font-[family-name:var(--serif)] text-4xl font-bold tracking-[-0.06em]">
          Biasly
        </Link>
        <div className="ml-7 flex gap-5 text-sm tracking-[0.06em] max-[700px]:hidden">
          <a
            className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30"
            href="#latest">
            Latest
          </a>
          <a
            className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30"
            href="#latest">
            Analysis
          </a>
          <a
            className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30"
            href="#sources">
            Sources
          </a>
          <a
            className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30"
            href="#footer">
            About
          </a>
        </div>
        <div className="ml-auto flex items-center gap-[14px] text-lg tracking-[0.06em] max-[460px]:gap-2.5">
          <a
            href="#search"
            aria-label="Search articles"
            className="grid place-items-center transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30">
            <SearchIcon />
          </a>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                className="cursor-pointer transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30 max-[460px]:hidden">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button
                type="button"
                className="cursor-pointer bg-[#191919] px-2.5 py-1 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30">
                Get started
              </button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8",
                },
              }}
            />
          </Show>
        </div>
      </nav>
    </header>
  );
}
