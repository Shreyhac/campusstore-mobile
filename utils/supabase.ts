import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

// A9: the two public values from .env (see .env.example).
// Only the publishable key belongs here, never the secret/service-role key.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

const TIMEOUT_MS = 10_000;

// A17: sign up and sign in have no time limit of their own, so a request without one gets it here.
const fetchWithTimeout: typeof fetch = async (input, init) => {
  if (init?.signal) return fetch(input, init);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
};

// A10: settings for a phone that can lose its connection while the app is open.
const sharedOptions = {
  // Give up after 10 seconds and do not retry, so a screen never keeps loading for long.
  db: { timeout: TIMEOUT_MS, retry: false },
  // Use a new connection for each request. A reused one can be dead after the internet drops.
  global: { headers: { Connection: 'close' }, fetch: fetchWithTimeout },
};

// For accounts. If a value is missing we export null instead of crashing, and screens show a readable error.
export const supabase =
  url && key
    ? createClient(url, key, {
        ...sharedOptions,
        // A19: the SDK saves the session itself, so a student stays signed in after closing the app.
        // Phones need AsyncStorage for that. A browser already has its own storage.
        auth: {
          ...(Platform.OS === 'web' ? {} : { storage: AsyncStorage }),
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false,
        },
      })
    : null;

// A20: for the public catalogue. It always reads as a guest and knows nothing about the session.
// The client above holds back every request while it renews an old session, and that can take long.
export const catalogue =
  url && key ? createClient(url, key, { ...sharedOptions, accessToken: async () => null }) : null;
