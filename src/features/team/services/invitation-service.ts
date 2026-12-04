import { apiRequest } from "@/shared/lib/api"
import { supabase } from "@/shared/lib/supabase"

/** Rôle du compte invité : fixe le persona, donc l'affichage. */
export type InvitationRole = "admin" | "decideur" | "pmu" | "analyste"

export const invitationRoles: InvitationRole[] = [
  "analyste",
  "pmu",
  "decideur",
  "admin",
]

export type InviteCollaboratorInput = {
  email: string
  fullName: string
  role: InvitationRole
}

/** sent : lien envoyé par e-mail ; attached : compte existant rattaché. */
export type InvitationDelivery = "sent" | "attached"

/**
 * Invite un collaborateur dans l'organisation de l'administrateur connecté.
 * L'API (et la base) vérifient le rôle admin ; l'invité obtient l'accès à
 * tous les espaces de l'organisation, présents et à venir.
 */
export async function inviteCollaborator(input: InviteCollaboratorInput) {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  const token = data.session?.access_token
  if (!token) throw new Error("NOT_AUTHENTICATED")

  return apiRequest<{ id: string; delivery: InvitationDelivery }>(
    "/api/v1/organization/invitations",
    {
      method: "POST",
      accessToken: token,
      body: JSON.stringify({
        email: input.email.trim(),
        full_name: input.fullName.trim() || null,
        role: input.role,
      }),
    }
  )
}
