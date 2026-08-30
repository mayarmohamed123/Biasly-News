export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Source = Database["public"]["Tables"]["sources"]["Row"];
export type Article = Database["public"]["Tables"]["articles"]["Row"];
export type ArticleAnalysis = Database["public"]["Tables"]["article_analyses"]["Row"];
export type LogEntry = Database["public"]["Tables"]["logs"]["Row"];
export type OxylabsSchedule = Database["public"]["Tables"]["oxylabs_schedules"]["Row"];
export type OxylabsScheduleRun = Database["public"]["Tables"]["oxylabs_schedule_runs"]["Row"];

export type Database = {
  public: {
    Tables: {
      sources: {
        Row: {
          id: string;
          name: string;
          listing_url: string;
          parser_strategy: string | null;
          is_active: boolean;
          logo_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          listing_url: string;
          parser_strategy?: string | null;
          is_active?: boolean;
          logo_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          listing_url?: string;
          parser_strategy?: string | null;
          is_active?: boolean;
          logo_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      articles: {
        Row: {
          id: string;
          source_id: string;
          original_url: string;
          canonical_url: string | null;
          title: string;
          image_url: string;
          published_at: string;
          raw_text: string;
          scraped_at: string;
          analyzed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          source_id: string;
          original_url: string;
          canonical_url?: string | null;
          title: string;
          image_url: string;
          published_at: string;
          raw_text: string;
          scraped_at?: string;
          analyzed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          source_id?: string;
          original_url?: string;
          canonical_url?: string | null;
          title?: string;
          image_url?: string;
          published_at?: string;
          raw_text?: string;
          scraped_at?: string;
          analyzed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      article_analyses: {
        Row: {
          id: string;
          article_id: string;
          summary: string;
          sentiment_score: number;
          sentiment_label: "positive" | "neutral" | "negative";
          bias_score: number;
          bias_label: "left" | "center" | "right" | "mixed" | "unclear";
          left_percentage: number;
          center_percentage: number;
          right_percentage: number;
          confidence: number;
          framing_notes: string | null;
          loaded_terms: Json;
          disclaimer: string | null;
          model: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          article_id: string;
          summary: string;
          sentiment_score: number;
          sentiment_label: "positive" | "neutral" | "negative";
          bias_score: number;
          bias_label: "left" | "center" | "right" | "mixed" | "unclear";
          left_percentage: number;
          center_percentage: number;
          right_percentage: number;
          confidence: number;
          framing_notes?: string | null;
          loaded_terms?: Json;
          disclaimer?: string | null;
          model: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          article_id?: string;
          summary?: string;
          sentiment_score?: number;
          sentiment_label?: "positive" | "neutral" | "negative";
          bias_score?: number;
          bias_label?: "left" | "center" | "right" | "mixed" | "unclear";
          left_percentage?: number;
          center_percentage?: number;
          right_percentage?: number;
          confidence?: number;
          framing_notes?: string | null;
          loaded_terms?: Json;
          disclaimer?: string | null;
          model?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      logs: {
        Row: {
          id: string;
          level: "info" | "warn" | "error";
          message: string;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          level?: "info" | "warn" | "error";
          message: string;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          level?: "info" | "warn" | "error";
          message?: string;
          metadata?: Json;
          created_at?: string;
        };
        Relationships: [];
      };
      oxylabs_schedules: {
        Row: {
          id: string;
          source_id: string;
          schedule_id: string;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          source_id: string;
          schedule_id: string;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          source_id?: string;
          schedule_id?: string;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      oxylabs_schedule_runs: {
        Row: {
          id: string;
          schedule_id: string;
          job_id: string;
          status: string;
          error: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          schedule_id: string;
          job_id: string;
          status: string;
          error?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          schedule_id?: string;
          job_id?: string;
          status?: string;
          error?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
