import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client：URL 與 anon key 由 Vite 環境變數提供
 * （VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY）。
 * anon key 可放前端，資料保護靠 RLS（規格第 2 段）。
 * 未設定時回傳 null，前端降級本機模式並顯示提示。
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let client: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(url && anonKey);
}

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!client) client = createClient(url!, anonKey!);
  return client;
}
