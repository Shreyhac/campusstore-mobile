import { supabase } from './supabase';

// A19: how a logout can end.
// - "signedOut": the phone and the server both know.
// - "signedOutHere": the session is gone from this phone, but the server could not be told.
// - "failed": the session is still on this phone, so the user is still signed in.
export type SignOutResult = 'signedOut' | 'signedOutHere' | 'failed';

export async function signOut(): Promise<SignOutResult> {
  if (!supabase) return 'failed';

  try {
    // "local" signs out this phone only. Other phones of the same student stay signed in.
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    if (!error) return 'signedOut';

    // An error does not say if the session was removed, so look instead of guessing.
    const { data, error: sessionError } = await supabase.auth.getSession();
    return data.session || sessionError ? 'failed' : 'signedOutHere';
  } catch {
    return 'failed';
  }
}
