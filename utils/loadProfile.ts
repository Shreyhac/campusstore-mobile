import { isAuthError } from '@supabase/supabase-js';

import { profileFromUser, type Profile } from './profileFromUser';
import { supabase } from './supabase';

// A18: every way the check can end. Only "ready" carries personal details.
export type ProfileResult =
  | { status: 'ready'; profile: Profile }
  | { status: 'guest' }
  | { status: 'notConfigured' }
  | { status: 'expired' }
  | { status: 'offline' }
  | { status: 'failed' };

const TIME_LIMIT_MS = 12_000;

// Renewing an old session is retried by the SDK for up to 30 seconds. Nobody should wait that long.
export function loadProfile(): Promise<ProfileResult> {
  let timer: ReturnType<typeof setTimeout>;
  const timeLimit = new Promise<ProfileResult>((resolve) => {
    timer = setTimeout(() => resolve({ status: 'offline' }), TIME_LIMIT_MS);
  });
  return Promise.race([checkUser(), timeLimit]).finally(() => clearTimeout(timer));
}

async function checkUser(): Promise<ProfileResult> {
  if (!supabase) return { status: 'notConfigured' };

  try {
    // Step 1: is there a session on this phone?
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    // Check the error first: when an old session cannot be renewed, the session is empty as well.
    if (sessionError) return { status: getErrorStatus(sessionError) };
    if (!sessionData.session) return { status: 'guest' };

    // Step 2: ask the server who this is. The copy on the phone could be old or changed.
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError) return { status: getErrorStatus(userError) };

    return { status: 'ready', profile: profileFromUser(userData.user) };
  } catch (error) {
    return { status: getErrorStatus(error) };
  }
}

function getErrorStatus(error: unknown): 'expired' | 'offline' | 'failed' {
  if (!isAuthError(error)) return 'failed';
  // Status 0 means that no answer came back.
  if (error.status === 0) return 'offline';
  // 400, 401, 403 and 404: the server answered, and it does not accept this session.
  if (error.status && [400, 401, 403, 404].includes(error.status)) return 'expired';
  return 'failed';
}
