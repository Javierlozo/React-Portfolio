import type { User } from "@supabase/supabase-js";

/**
 * Who counts as an admin.
 *
 * A valid Supabase session is not enough: anyone who can create an account on
 * the project would pass that check. The user's id must also be listed in
 * ADMIN_USER_ID (comma-separated, from Supabase > Authentication > Users).
 *
 * Fails closed: with the variable unset or empty, nobody is an admin.
 */
export function isAdmin(user: User | null | undefined): boolean {
  if (!user) return false;
  const allowed = (process.env.ADMIN_USER_ID ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return allowed.includes(user.id);
}
