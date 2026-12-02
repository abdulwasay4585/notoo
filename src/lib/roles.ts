// src/lib/roles.ts — One place for "where does this role go".

export type Role = 'admin' | 'intern' | 'tutor' | 'student';

/** The role's own area of the app, used for nav links (desktop and mobile). */
export function getPortalLink(role?: string): { path: string; label: string } | null {
  switch (role) {
    case 'admin':   return { path: '/admin',    label: 'Admin' };
    case 'intern':  return { path: '/intern',   label: 'Portal' };
    case 'tutor':   return { path: '/tutor',    label: 'Tutor Panel' };
    case 'student': return { path: '/my-tutor', label: 'My Tutor' };
    default:        return null;
  }
}

/**
 * Where to send a user right after sign-in / sign-up, or when an already
 * signed-in user opens /signin or /signup. Students go to the main app; the
 * tutoring area stays one click away in the nav.
 */
export function getPostAuthRedirect(role?: string, next?: string | null): string {
  // A page inside this site asked to come back after sign-in (e.g. /chat).
  // Only same-site paths are accepted, never "//host" or full URLs.
  if (next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\')) return next;
  if (role === 'student') return '/';
  return getPortalLink(role)?.path ?? '/';
}
