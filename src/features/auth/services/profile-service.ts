import type { OrganizationType } from "@/features/auth/services/auth-service"
import { supabase } from "@/shared/lib/supabase"

export type ProfileRole =
  | "superadmin"
  | "admin"
  | "decideur"
  | "pmu"
  | "analyste"

export type AccountProfile = {
  fullName: string | null
  role: ProfileRole | null
  createdAt: string
  organization: {
    name: string
    type: OrganizationType | null
    country: string | null
  } | null
}

type ProfileRow = {
  full_name: string | null
  role: ProfileRole | null
  created_at: string
  organizations: {
    name: string
    type: OrganizationType | null
    country: string | null
  } | null
}

/** Profil du compte connecté et son organisation (lecture seule). */
export async function getAccountProfile(
  userId: string
): Promise<AccountProfile> {
  const { data, error } = await supabase
    .from("profiles")
    .select("full_name, role, created_at, organizations (name, type, country)")
    .eq("id", userId)
    .single()

  if (error) {
    throw error
  }

  const row = data as unknown as ProfileRow

  return {
    fullName: row.full_name,
    role: row.role,
    createdAt: row.created_at,
    organization: row.organizations,
  }
}

/**
 * Nom affiché : écrit dans `profiles` et dans les métadonnées du compte, que
 * lisent le menu du compte et l'en-tête de cette page (la session se met à
 * jour d'elle-même par onAuthStateChange).
 */
export async function updateFullName(userId: string, fullName: string) {
  const normalized = fullName.trim()

  if (!normalized) {
    throw new Error("FULL_NAME_REQUIRED")
  }

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: normalized })
    .eq("id", userId)

  if (error) {
    throw error
  }

  const { error: authError } = await supabase.auth.updateUser({
    data: { full_name: normalized },
  })

  if (authError) {
    throw authError
  }
}

/**
 * Renomme l'organisation du compte ; la base le réserve à son administrateur
 * (organization_rename).
 */
export async function renameOrganization(name: string) {
  const normalized = name.trim()

  if (!normalized) {
    throw new Error("ORGANIZATION_NAME_REQUIRED")
  }

  const { error } = await supabase.rpc("organization_rename", {
    p_name: normalized,
  })

  if (error) {
    throw error
  }
}

export async function updatePassword(password: string) {
  const { error } = await supabase.auth.updateUser({ password })

  if (error) {
    throw error
  }
}
