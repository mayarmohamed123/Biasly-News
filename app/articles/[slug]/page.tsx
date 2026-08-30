import { AnalysisSummary } from "@/components/articleDetail/analysisSummary";
import { ArticleContent } from "@/components/articleDetail/articleContent";
import { ArticleHero } from "@/components/articleDetail/articleHero";
import { RelatedAnalysis } from "@/components/articleDetail/relatedAnalysis";
import type { ArticleDetail } from "@/components/articleDetail/types";

const article: ArticleDetail = {
  slug: "the-shifting-tides-of-global-economic-policy",
  category: "Global times",
  publishedAt: "August 28, 2026",
  title: "The Shifting Tides of Global Economic Policy",
  caption:
    "A changing trade landscape has governments balancing growth, industrial policy, and public confidence.",
  paragraphs: [
    "In a series of unexpected moves, central banks across major economies have signaled a decisive pivot in their monetary management. The measures arrive against a backdrop of uneven growth, political pressure, and renewed concern about the resilience of global trade.",
    "Analysts note that the language of restraint has shifted. Where policymakers once emphasized temporary disruption, recent statements increasingly frame volatility as a structural feature of the decade ahead. The change is subtle, but it shapes the expectations of investors, workers, and voters alike.",
    "For many, the emerging narrative is less about a single rate decision than about the limits of economic certainty. Governments are being asked to show that intervention can remain responsive without becoming reactive—a balance that will define the next phase of international coordination.",
  ],
  analysis: {
    biasLabel: "Cautiously neutral",
    summary:
      "The article uses measured language and foregrounds competing pressures. It presents policy choices as contested rather than inevitable, while giving similar weight to market and public-interest concerns.",
    politicalLeaning: "Centre",
    confidence: "91%",
    framingNote:
      "Economic uncertainty is framed as shared across institutions, limiting overt ideological cues while emphasizing institutional responsibility.",
    disclaimer:
      "AI-estimated framing reflects language in this article only. It is an interpretation, not an objective fact.",
  },
  relatedArticles: [
    {
      title: "Tech Stocks Rally Amid Regulatory Uncertainty",
      category: "Economy",
      date: "Aug 25",
      imageStyle: "architecture",
      slug: "tech-stocks-rally",
    },
    {
      title: "An Environmental Tariff Proposal Gains Support",
      category: "Policy",
      date: "Aug 24",
      imageStyle: "climate",
      slug: "environmental-tariff",
    },
    {
      title: "The AI Race: Reigniting New Debate",
      category: "Global",
      date: "Aug 23",
      imageStyle: "justice",
      slug: "ai-race-debate",
    },
    {
      title: "Automation, Equity, and the Safety Net",
      category: "Industry",
      date: "Aug 21",
      imageStyle: "architecture",
      slug: "automation-equity",
    },
  ],
};

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;
  return (
    <main id="top">
        <article>
          <ArticleHero
            title={article.title}
            category={article.category}
            publishedAt={article.publishedAt}
            caption={article.caption}
          />
          <div className="mx-auto grid w-[calc(100%-2rem)] max-w-240 gap-10 py-12 min-[800px]:grid-cols-[minmax(0,1fr)_300px] min-[800px]:items-start">
            <ArticleContent paragraphs={article.paragraphs} />
            <AnalysisSummary analysis={article.analysis} />
          </div>
        </article>
        <RelatedAnalysis articles={article.relatedArticles} />
    </main>
  );
}
