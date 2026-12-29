import type { User } from '@supabase/supabase-js';

// A18: only what the profile screen shows. All of it is text for display.
// The name comes from user_metadata, which users can change themselves,
// so it must never decide what someone is allowed to do.
export type Profile = {
  name: string;
  email: string;
  initials: string;
  memberSince: string;
};

type UserDetails = Pick<User, 'email' | 'created_at' | 'user_metadata'>;

export function profileFromUser(user: UserDetails): Profile {
  // Metadata can hold anything or be missing, so check that the name really is text.
  const savedName: unknown = user.user_metadata?.full_name;
  const name = typeof savedName === 'string' ? savedName.trim() : '';
  const email = user.email ?? '';

  return {
    name: name || 'CampusStore student',
    email: email || 'No email saved',
    initials: getInitials(name || email),
    memberSince: formatDate(user.created_at),
  };
}

// "Asha Devi Rao" gives AR, "Asha" gives A, and nothing gives ?.
function getInitials(text: string): string {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';

  const chosen = words.length === 1 ? [words[0]] : [words[0], words[words.length - 1]];
  // Array.from keeps a character like an emoji in one piece.
  return chosen.map((word) => Array.from(word)[0].toUpperCase()).join('');
}

function formatDate(value: string | undefined): string {
  const date = new Date(value ?? '');
  if (Number.isNaN(date.getTime())) return 'Not available';
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}
