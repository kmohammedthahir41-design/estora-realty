const SUPABASE_URL = "https://ospggnzpbmryjivldwax.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_TULZV0ZYI9OHrti5mJXU8A_PFHf3kwV";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);