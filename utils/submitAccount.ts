import { isAuthError, type AuthError } from '@supabase/supabase-js';

import { supabase } from './supabase';
import type { AccountMode, AccountValues } from './validateAccount';

// A17: the three ways a request can end. Only "signedIn" means the user is really signed in.
export type AccountResult =
  | { status: 'signedIn' }
  | { status: 'noSession' }
  | { status: 'error'; message: string };

const GENERAL_ERROR = 'Something went wrong. Please try again.';

// Sends the form to Supabase Auth. The password goes there and nowhere else:
// it is not saved in our tables, not logged and not returned.
export async function submitAccount(mode: AccountMode, values: AccountValues): Promise<AccountResult> {
  if (!supabase) {
    return { status: 'error', message: 'Accounts are not set up in this app. You can still browse.' };
  }

  const email = values.email.trim();
  const password = values.password;

  try {
    const { data, error } =
      mode === 'signup'
        ? await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: values.fullName.trim() } },
          })
        : await supabase.auth.signInWithPassword({ email, password });

    if (error) return { status: 'error', message: getErrorMessage(error) };

    // A user without a session was created but still has to confirm the email: not signed in.
    return { status: data.session ? 'signedIn' : 'noSession' };
  } catch (error) {
    return { status: 'error', message: isAuthError(error) ? getErrorMessage(error) : GENERAL_ERROR };
  }
}

// Short messages for people. The raw text can contain technical details, so it is never shown.
function getErrorMessage(error: AuthError): string {
  // Status 0 means that no answer came back: offline, or it took too long.
  if (error.status === 0) return 'Could not connect. Check your internet and try again.';

  switch (error.code) {
    case 'invalid_credentials':
      return 'Wrong email or password.';
    case 'user_already_exists':
    case 'email_exists':
      return 'This email already has an account. Sign in instead.';
    case 'email_not_confirmed':
      return 'Confirm your email first. Open the link we sent you, then sign in.';
    case 'email_address_invalid':
    case 'email_address_not_authorized':
      return 'This email address cannot be used. Try another one.';
    case 'weak_password':
      return 'This password is too easy to guess. Choose a stronger one.';
    case 'over_request_rate_limit':
    case 'over_email_send_rate_limit':
      return 'Too many tries. Wait a few minutes and try again.';
    case 'signup_disabled':
      return 'New accounts are closed right now.';
    default:
      return GENERAL_ERROR;
  }
}
