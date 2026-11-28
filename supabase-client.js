if (window.supabase && typeof window.supabase.createClient === "function") {
  window.maxEduSupabase = window.supabase.createClient(
    window.MAX_EDU_SUPABASE_URL,
    window.MAX_EDU_SUPABASE_PUBLISHABLE_KEY
  );
} else {
  window.maxEduSupabaseError = "Supabase JavaScript kutubxonasi yuklanmadi.";
}
