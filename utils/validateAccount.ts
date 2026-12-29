// A16: the checks for the account form. No React here, so they are easy to read and test.
export type AccountMode = 'signup' | 'signin';

export type AccountValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

// One message per field. A field without a message is fine.
export type AccountErrors = Partial<Record<keyof AccountValues, string>>;

const MIN_PASSWORD_LENGTH = 8;

// Something before the @, something after it, and a dot in the last part. No spaces.
// This only catches typing mistakes. Only the server can know if an address is real.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Name and email are trimmed. Passwords are never changed: a space can be part of a password.
export function validateAccount(mode: AccountMode, values: AccountValues): AccountErrors {
  const errors: AccountErrors = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = 'Enter your email.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email, like name@example.com.';
  }

  if (!values.password) {
    errors.password = 'Enter your password.';
  }

  // Sign in stops here: an old account may have a shorter password, so the server decides.
  if (mode === 'signin') return errors;

  if (!values.fullName.trim()) {
    errors.fullName = 'Enter your full name.';
  }

  if (values.password && values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Enter your password again.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'The passwords do not match.';
  }

  return errors;
}
