import type { Session } from "@supabase/supabase-js"

import { supabase } from "@/shared/lib/supabase"

export async function getSession() {
  const { data, error } = await supabase.auth.getSession()

  if (error) {
    throw error
  }

  return data.session satisfies Session | null
}

export async function signInWithPassword(email: string, password: string) {
  const normalizedEmail = email.trim()

  if (!normalizedEmail) {
    throw new Error("Email is required.")
  }

  if (!password) {
    throw new Error("Password is required.")
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalizedEmail,
    password,
  })

  if (error) {
    throw error
  }

  return data.session
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    throw error
  }
}

export const organizationTypes = [
  "government",
  "donor",
  "ngo",
  "agency",
  "regional",
] as const
export type OrganizationType = (typeof organizationTypes)[number]

export type OrganizationSignup = {
  fullName: string
  email: string
  password: string
  lang: "fr" | "en"
  organization: {
    name: string
    type: OrganizationType | null
    country: string | null
  }
}

/**
 * Inscription en libre-service : l'organisation voyage dans les metadonnees
 * du compte et handle_new_user la cree, avec son admin, dans la meme
 * transaction que le compte (migration 20261202000001_self_serve_signup).
 *
 * Renvoie `needsEmailConfirmation` quand Supabase n'ouvre pas de session
 * (confirmation par e-mail activee).
 */
export async function signUpOrganization(input: OrganizationSignup) {
  const email = input.email.trim()
  const fullName = input.fullName.trim()
  const organizationName = input.organization.name.trim()

  if (!email || !fullName || !organizationName || !input.password) {
    throw new Error("Missing required fields.")
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password: input.password,
    options: {
      emailRedirectTo: `${window.location.origin}/welcome`,
      data: {
        full_name: fullName,
        lang: input.lang,
        organization: {
          name: organizationName,
          type: input.organization.type,
          country: input.organization.country,
        },
      },
    },
  })

  if (error) {
    throw error
  }

  // Adresse deja enregistree : Supabase renvoie un utilisateur factice sans
  // identite (protection contre l'enumeration des comptes).
  const alreadyRegistered = data.user?.identities?.length === 0

  return {
    alreadyRegistered,
    needsEmailConfirmation: !data.session,
  }
}
