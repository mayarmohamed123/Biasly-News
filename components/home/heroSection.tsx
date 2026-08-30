function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="13"
      height="13"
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

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="px-5 pt-[107px] pb-24 text-center max-[700px]:px-4 max-[700px]:pt-[83px] max-[700px]:pb-[72px] max-[460px]:pt-[68px]">
      <h1
        id="hero-title"
        className="m-0 font-[family-name:var(--serif)] text-[clamp(2.35rem,4.3vw,4.1rem)] font-medium leading-[0.96] tracking-[-0.055em] max-[700px]:text-[clamp(2.3rem,10vw,3.4rem)] max-[460px]:leading-none">
        Understand the story behind the
        <br className="max-[700px]:hidden" /> story.
      </h1>
      <p className="mx-auto mt-[25px] mb-0 text-sm leading-[1.55] text-[#4c5763]">
        Biasly uses AI to analyze news articles for sentiment, framing, and
        political
        <br className="max-[700px]:hidden" /> perspective—helping readers
        explore the information behind the headlines.
      </p>
      <label
        id="search"
        className="mx-auto mt-6 flex h-11 w-full max-w-[420px] items-center gap-2 border border-[#d4d1d0] px-3 text-left text-[#5f6872] focus-within:border-[var(--accent)] focus-within:ring-3 focus-within:ring-[var(--accent)]/30">
        <SearchIcon />
        <span className="sr-only">Search analyses</span>
        <input
          type="search"
          placeholder="Search analyzed articles..."
          aria-label="Search analyzed articles"
          className="w-full border-0 bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[#5f6872]"
        />
      </label>
    </section>
  );
}
