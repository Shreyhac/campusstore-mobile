import { createClient } from '@supabase/supabase-js';

// A9: the two public values from .env (see .env.example).
// Only the publishable key belongs here, never the secret/service-role key.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// A10: settings for a phone that can lose its connection while the app is open.
const options = {
  // Give up after 10 seconds and do not retry, so a screen never keeps loading for long.
  db: { timeout: 10_000, retry: false },
  // Use a new connection for each request. A reused one can be dead after the internet drops.
  global: { headers: { Connection: 'close' } },
};

// If a value is missing we export null instead of crashing. Screens then show a readable error.
export const supabase = url && key ? createClient(url, key, options) : null;
