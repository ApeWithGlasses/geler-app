import type { useUser } from '@clerk/expo';

type ClerkUser = NonNullable<ReturnType<typeof useUser>['user']>;

export function getFirstName(user: ClerkUser | null | undefined) {
  if (!user) return 'Usuario';
  return user.firstName || user.fullName || user.primaryEmailAddress?.emailAddress?.split('@')[0] || 'Usuario';
}

export function getFullName(user: ClerkUser | null | undefined) {
  if (!user) return 'Usuario';
  return user.fullName || getFirstName(user);
}

export function getEmail(user: ClerkUser | null | undefined) {
  return user?.primaryEmailAddress?.emailAddress ?? '';
}

export function getInitials(user: ClerkUser | null | undefined) {
  if (!user) return '?';
  const source = user.fullName || user.primaryEmailAddress?.emailAddress || '';
  const parts = source.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function getClerkErrorMessage(error: unknown, fallback: string) {
  const clerkError = error as { errors?: { longMessage?: string; message?: string }[] };
  return clerkError?.errors?.[0]?.longMessage ?? clerkError?.errors?.[0]?.message ?? fallback;
}
