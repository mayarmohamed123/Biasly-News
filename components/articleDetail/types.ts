import type { ImageStyle } from "@/components/home/types";

export type RelatedArticle = { title: string; category: string; date: string; imageStyle: ImageStyle; slug: string; };

export type ArticleDetail = {
  slug: string;
  category: string;
  publishedAt: string;
  title: string;
  caption: string;
  paragraphs: string[];
  analysis: { summary: string; biasLabel: string; politicalLeaning: string; confidence: string; framingNote: string; disclaimer: string; };
  relatedArticles: RelatedArticle[];
};
