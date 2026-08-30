import { ArticleCard } from "@/components/home/articleCard";
import { HeroSection } from "@/components/home/heroSection";
import type { Story } from "@/components/home/types";

const stories: Story[] = [
  {
    slug: "the-shifting-tides-of-global-economic-policy",
    category: "Global times",
    date: "Aug 28, 2026",
    title: "The Shifting Tides of Global Economic Policy",
    description:
      "An in-depth look at how recent monetary decisions are framing the narrative around inflation and international trade relations.",
    imageStyle: "architecture",
    metrics: ["74% neutral framing", "Centre 51%", "High confidence"],
  },
  {
    slug: "silicon-valleys-response-to-new-ai-regulations",
    category: "Technological",
    date: "Aug 27, 2026",
    title: "Silicon Valley’s Response to New AI Regulations",
    description:
      "Evaluating the rhetorical strategies used by major tech firms to advocate for self-regulation versus government oversight.",
    imageStyle: "justice",
    metrics: ["66% neutral framing", "Centre 48%", "Medium confidence"],
  },
  {
    slug: "climate-pledges-vs-reality",
    category: "Environmental",
    date: "Aug 26, 2026",
    title: "Climate Pledges vs. Reality: The Disconnect",
    description:
      "A linguistic analysis of corporate sustainability reports, highlighting the gap between declared intentions and actionable metrics.",
    imageStyle: "climate",
    metrics: ["69% neutral framing", "Centre 56%", "High confidence"],
  },
];

export default function Home() {
  return (
    <main id="top">
        <HeroSection />
        <section
          id="latest"
          aria-labelledby="latest-title"
          className="mx-auto w-[calc(100%-2.625rem)] max-w-290 pb-15.75 max-[700px]:w-[calc(100%-2rem)] max-[460px]:pb-11.5">
          <div className="border-b border-[#dfdcda] pb-2.25">
            <p
              id="latest-title"
              className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#58646d]">
              Latest analyses
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-6.5 gap-y-6.25 pt-6.75 min-[461px]:grid-cols-2 min-[701px]:grid-cols-3 min-[701px]:gap-y-6.5">
            {stories.map((story) => (
              <ArticleCard key={story.title} story={story} />
            ))}
          </div>
        </section>
    </main>
  );
}
