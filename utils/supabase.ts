import { createClient } from '@supabase/supabase-js';

// A9: the two public values from .env (see .env.example).
// Only the publishable key belongs here, never the secret/service-role key.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// If a value is missing we export null instead of crashing. Screens then show a readable error.
export const supabase = url && key ? createClient(url, key) : null;
