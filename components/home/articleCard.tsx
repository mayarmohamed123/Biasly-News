import Link from "next/link";
import { ArticleImage } from "./articleImage";
import type { Story } from "./types";

type ArticleCardProps = { story: Story };

export function ArticleCard({ story }: ArticleCardProps) {
  return (
    <Link
      href={`/articles/${story.slug}`}
      aria-label={`Read analysis: ${story.title}`}
      className="group block min-w-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30">
      <ArticleImage style={story.imageStyle} />
      <div className="mt-[13px] flex gap-2 text-xs font-bold uppercase tracking-[0.04em] text-[#55616b]">
        <span>{story.category}</span>
        <span className="before:mr-2 before:content-['·']">{story.date}</span>
      </div>
      <h2 className="mt-2 font-[family-name:var(--serif)] text-[clamp(1.1rem,1.6vw,1.45rem)] leading-[1.05] font-medium tracking-[-0.045em] transition-colors group-hover:text-[var(--accent)]">
        {story.title}
      </h2>
      <p className="mt-3 min-h-[51px] text-sm leading-[1.55] text-[#495764] max-[460px]:min-h-0">
        {story.description}
      </p>
      <div className="mt-[13px] grid grid-cols-3 gap-[5px] border-t border-[#e7e4e2] pt-[9px] text-center text-[11px] font-bold uppercase tracking-[0.035em] text-[#596773]">
        {story.metrics.map((metric, index) => (
          <span
            className={index === 0 ? "" : "border-l border-[#dbd8d6]"}
            key={metric}>
            {metric}
          </span>
        ))}
      </div>
    </Link>
  );
}
