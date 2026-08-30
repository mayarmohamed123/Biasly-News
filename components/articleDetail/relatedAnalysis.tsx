import { ArticleImage } from "@/components/home/articleImage";
import type { RelatedArticle } from "./types";

type RelatedAnalysisProps = { articles: RelatedArticle[] };

export function RelatedAnalysis({ articles }: RelatedAnalysisProps) {
  return <section aria-labelledby="related-title" className="border-t border-[#dfdcda] bg-[#f7f4f2] py-12"><div className="mx-auto w-[calc(100%-2rem)] max-w-[960px]"><p id="related-title" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#58646d]">Related analysis</p><div className="mt-6 grid grid-cols-1 gap-5 min-[500px]:grid-cols-2 min-[800px]:grid-cols-4">{articles.map((article) => <a href={`/articles/${article.slug}`} key={article.slug} className="group min-w-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--accent)]/30"><ArticleImage style={article.imageStyle} /><div className="mt-3 text-xs font-semibold uppercase tracking-[0.07em] text-[#596773]">{article.category} · {article.date}</div><h3 className="mt-2 font-[family-name:var(--serif)] text-lg leading-[1.08] font-medium tracking-[-0.035em] transition-colors group-hover:text-[var(--accent)]">{article.title}</h3></a>)}</div></div></section>;
}
