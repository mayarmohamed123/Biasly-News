-- Supabase Database Schema DDL for biasly
-- Enables gen_random_uuid for Postgres

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Sources table
CREATE TABLE IF NOT EXISTS public.sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    listing_url TEXT NOT NULL,
    parser_strategy TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    logo_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Articles table
CREATE TABLE IF NOT EXISTS public.articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id UUID NOT NULL REFERENCES public.sources(id) ON DELETE CASCADE,
    original_url TEXT NOT NULL UNIQUE,
    canonical_url TEXT,
    title TEXT NOT NULL,
    image_url TEXT NOT NULL,
    published_at TIMESTAMPTZ NOT NULL,
    raw_text TEXT NOT NULL,
    scraped_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    analyzed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_articles_source_id ON public.articles(source_id);
CREATE INDEX IF NOT EXISTS idx_articles_original_url ON public.articles(original_url);
CREATE INDEX IF NOT EXISTS idx_articles_analyzed_at ON public.articles(analyzed_at);

-- 3. Article Analyses table
CREATE TABLE IF NOT EXISTS public.article_analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    article_id UUID NOT NULL UNIQUE REFERENCES public.articles(id) ON DELETE CASCADE,
    summary TEXT NOT NULL,
    sentiment_score NUMERIC NOT NULL,
    sentiment_label TEXT NOT NULL,
    bias_score NUMERIC NOT NULL,
    bias_label TEXT NOT NULL,
    left_percentage NUMERIC NOT NULL,
    center_percentage NUMERIC NOT NULL,
    right_percentage NUMERIC NOT NULL,
    confidence NUMERIC NOT NULL,
    framing_notes TEXT,
    loaded_terms JSONB DEFAULT '[]'::jsonb,
    disclaimer TEXT,
    model TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_article_analyses_article_id ON public.article_analyses(article_id);

-- 4. Logs table
CREATE TABLE IF NOT EXISTS public.logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    level TEXT NOT NULL DEFAULT 'info',
    message TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Oxylabs Schedules table
CREATE TABLE IF NOT EXISTS public.oxylabs_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id UUID NOT NULL REFERENCES public.sources(id) ON DELETE CASCADE,
    schedule_id TEXT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Oxylabs Schedule Runs table
CREATE TABLE IF NOT EXISTS public.oxylabs_schedule_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    schedule_id TEXT NOT NULL,
    job_id TEXT NOT NULL,
    status TEXT NOT NULL,
    error TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS) on all public tables
ALTER TABLE public.sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.oxylabs_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.oxylabs_schedule_runs ENABLE ROW LEVEL SECURITY;

-- Public RLS Read Policies
DROP POLICY IF EXISTS "Allow public read access to active sources" ON public.sources;
CREATE POLICY "Allow public read access to active sources"
    ON public.sources FOR SELECT
    TO anon, authenticated
    USING (is_active = true);

DROP POLICY IF EXISTS "Allow public read access to articles" ON public.articles;
CREATE POLICY "Allow public read access to articles"
    ON public.articles FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "Allow public read access to article analyses" ON public.article_analyses;
CREATE POLICY "Allow public read access to article analyses"
    ON public.article_analyses FOR SELECT
    TO anon, authenticated
    USING (true);

-- Seed Data for Initial Active News Sources
INSERT INTO public.sources (name, listing_url, parser_strategy, is_active, logo_url)
VALUES
    ('BBC News', 'https://www.bbc.com/news', 'bbc', true, 'https://www.bbc.com/favicon.ico'),
    ('NPR', 'https://www.npr.org', 'npr', true, 'https://www.npr.org/favicon.ico'),
    ('Reuters', 'https://www.reuters.com', 'reuters', true, 'https://www.reuters.com/favicon.ico'),
    ('Fox News', 'https://www.foxnews.com', 'fox', true, 'https://www.foxnews.com/favicon.ico'),
    ('The Guardian', 'https://www.theguardian.com/us', 'guardian', true, 'https://www.theguardian.com/favicon.ico')
ON CONFLICT DO NOTHING;
