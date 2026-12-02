import type { EmailOtpType, Session } from "@supabase/supabase-js"

import { apiRequest } from "@/shared/lib/api"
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
  acceptedTerms: boolean
  /** Honeypot : vide pour un visiteur. */
  website: string
  organization: {
    name: string
    type: OrganizationType | null
    country: string | null
  }
}

/**
 * Inscription en libre-service par l'API (POST /api/v1/signup) : elle
 * applique les controles serveur (anti-robots, adresses jetables), cree le
 * compte, l'organisation et son admin, puis envoie l'e-mail de confirmation.
 * La reponse est la meme pour une adresse deja inscrite (qui recoit alors un
 * e-mail « vous avez deja un compte ») : rien a distinguer ici.
 */
export async function signUpOrganization(input: OrganizationSignup) {
  await apiRequest<{ status: string }>("/api/v1/signup", {
    method: "POST",
    accessToken: null,
    body: JSON.stringify({
      full_name: input.fullName.trim(),
      email: input.email.trim(),
      password: input.password,
      lang: input.lang,
      accepted_terms: input.acceptedTerms,
      website: input.website,
      organization: {
        name: input.organization.name.trim(),
        type: input.organization.type,
        country: input.organization.country,
      },
    }),
  })
}

/**
 * Lien de l'e-mail de confirmation ({dashboard}/auth/confirm?token_hash=...) :
 * confirme l'adresse et ouvre la session.
 */
export async function confirmSignup(tokenHash: string, type: EmailOtpType) {
  const { data, error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type,
  })

  if (error) {
    throw error
  }

  return data.session
}
