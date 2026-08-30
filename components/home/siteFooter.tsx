const links = [
  "Privacy Policy",
  "Terms of Service",
  "Editorial Standards",
  "Contact",
];

export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="flex min-h-[134px] justify-between gap-[30px] border-t border-[#e5e1df] bg-[var(--footer)] px-[max(21px,calc((100%-1160px)/2))] py-[34px] max-[700px]:px-4 max-[700px]:py-7 max-[460px]:block">
      <div>
        <a
          href="#top"
          className="block font-[family-name:var(--serif)] text-lg font-bold tracking-[-0.06em] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30">
          Biasly
        </a>
        <p className="mt-3 mb-0 text-xs leading-[1.5] text-[#57616a]">
          © 2024 Biasly. All rights reserved.
          <br />
          Intellectual sanctuary for nuanced analysis.
        </p>
      </div>
      <nav
        aria-label="Footer navigation"
        className="flex flex-wrap content-start justify-end gap-[18px] pt-[18px] max-[460px]:justify-start max-[460px]:gap-3 max-[460px]:pt-[23px]">
        {links.map((link) => (
          <a
            className="text-xs tracking-[0.04em] text-[#4e5964] transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30"
            href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
            key={link}>
            {link}
          </a>
        ))}
      </nav>
    </footer>
  );
}
