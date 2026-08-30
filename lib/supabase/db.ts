import { createServiceRoleClient } from "./server";
import type { Article, ArticleAnalysis, Json, Source } from "./types";

export type InsertArticleInput = Omit<Article, "id" | "created_at" | "updated_at" | "scraped_at" | "analyzed_at"> & {
  scraped_at?: string;
  analyzed_at?: string | null;
};

export type InsertAnalysisInput = Omit<ArticleAnalysis, "id" | "created_at" | "updated_at">;

/**
 * Loads all active sources stored in Supabase.
 */
export async function getActiveSources(): Promise<Source[]> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("sources")
    .select("*")
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (error) {
    console.error("Failed to fetch active sources:", error);
    throw new Error(`Database error fetching sources: ${error.message}`);
  }

  return data || [];
}

/**
 * Checks which of the candidate URLs already exist in Supabase.
 * Respects AGENTS.md rule: Chunk queries to never pass more than 15 URLs in a single .in() filter.
 */
export async function checkExistingArticleUrls(urls: string[]): Promise<Set<string>> {
  if (!urls.length) return new Set();

  const supabase = createServiceRoleClient();
  const existingSet = new Set<string>();
  const CHUNK_SIZE = 15;

  for (let i = 0; i < urls.length; i += CHUNK_SIZE) {
    const chunk = urls.slice(i, i + CHUNK_SIZE);
    const { data, error } = await supabase
      .from("articles")
      .select("original_url")
      .in("original_url", chunk);

    if (error) {
      console.error("Error checking existing article URLs chunk:", error);
      continue;
    }

    if (data) {
      for (const row of data) {
        existingSet.add(row.original_url);
      }
    }
  }

  return existingSet;
}

/**
 * Inserts valid articles into Supabase (append-only deduplicated insertion).
 */
export async function insertArticles(articlesInput: InsertArticleInput[]): Promise<Article[]> {
  if (!articlesInput.length) return [];

  const supabase = createServiceRoleClient();
  const now = new Date().toISOString();

  const records = articlesInput.map((art) => ({
    ...art,
    scraped_at: art.scraped_at || now,
    created_at: now,
    updated_at: now,
  }));

  const { data, error } = await supabase
    .from("articles")
    .insert(records)
    .select("*");

  if (error) {
    console.error("Failed to insert articles:", error);
    throw new Error(`Database error inserting articles: ${error.message}`);
  }

  return data || [];
}

/**
 * Retrieves articles missing analysis.
 * Respects AGENTS.md Section 19: An article is pending when no article_analyses row exists for it.
 */
export async function getPendingArticles(limit?: number): Promise<Article[]> {
  const supabase = createServiceRoleClient();

  // 1. Get all article_ids that already have an analysis
  const { data: analyzedRows, error: analyzedError } = await supabase
    .from("article_analyses")
    .select("article_id");

  if (analyzedError) {
    console.error("Failed to fetch analyzed article IDs:", analyzedError);
    throw new Error(`Database error fetching analyzed article IDs: ${analyzedError.message}`);
  }

  const analyzedIds = (analyzedRows || []).map((row) => row.article_id);

  // 2. Fetch articles not present in analyzedIds
  let query = supabase.from("articles").select("*");

  if (analyzedIds.length > 0) {
    query = query.not("id", "in", `(${analyzedIds.join(",")})`);
  }

  query = query.order("created_at", { ascending: false });

  if (limit && limit > 0) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Failed to fetch pending articles:", error);
    throw new Error(`Database error fetching pending articles: ${error.message}`);
  }

  return data || [];
}

/**
 * Saves AI analysis output to article_analyses and sets analyzed_at on the parent article.
 */
export async function saveArticleAnalysis(analysisInput: InsertAnalysisInput): Promise<ArticleAnalysis> {
  const supabase = createServiceRoleClient();
  const now = new Date().toISOString();

  // 1. Insert analysis
  const { data: analysis, error: analysisError } = await supabase
    .from("article_analyses")
    .insert({
      ...analysisInput,
      created_at: now,
      updated_at: now,
    })
    .select("*")
    .single();

  if (analysisError) {
    console.error("Failed to save article analysis:", analysisError);
    throw new Error(`Database error saving article analysis: ${analysisError.message}`);
  }

  // 2. Mark parent article analyzed_at
  const { error: articleUpdateError } = await supabase
    .from("articles")
    .update({ analyzed_at: now, updated_at: now })
    .eq("id", analysisInput.article_id);

  if (articleUpdateError) {
    console.error("Warning: Failed to set analyzed_at timestamp on article:", articleUpdateError);
  }

  return analysis;
}

/**
 * Inserts a log entry into the logs table.
 */
export async function createLog(
  level: "info" | "warn" | "error",
  message: string,
  metadata: Record<string, unknown> = {}
): Promise<void> {
  try {
    const supabase = createServiceRoleClient();
    await supabase.from("logs").insert({
      level,
      message,
      metadata: metadata as Json,
      created_at: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Failed to write database log:", err);
  }
}
