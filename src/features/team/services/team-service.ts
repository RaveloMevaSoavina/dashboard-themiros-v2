import type { InvitationRole } from "@/features/team/services/invitation-service"
import { apiSend } from "@/shared/lib/api"
import { supabase } from "@/shared/lib/supabase"

export const teamQueryKey = ["team", "organization"] as const

export type TeamMember = {
  id: string
  email: string
  fullName: string | null
  /** superadmin : equipe Themiros, geree depuis le backoffice seulement. */
  role: InvitationRole | "superadmin" | null
  isSelf: boolean
  lastSignInAt: string | null
  /** Bloque : plus de connexion possible, rien n'est efface. */
  blockedAt: string | null
  workspaceCount: number
  createdAt: string
}

export type TeamInvitation = {
  id: string
  email: string
  fullName: string | null
  role: InvitationRole
  status: "pending" | "expired"
  invitedByName: string | null
  sentCount: number
  lastSentAt: string | null
  expiresAt: string | null
  createdAt: string
}

export type Team = { members: TeamMember[]; invitations: TeamInvitation[] }

type TeamRow = {
  members: {
    id: string
    email: string
    full_name: string | null
    role: InvitationRole | "superadmin" | null
    is_self: boolean
    last_sign_in_at: string | null
    archived_at: string | null
    workspace_count: number
    created_at: string
  }[]
  invitations: {
    id: string
    email: string
    full_name: string | null
    role: InvitationRole
    status: "pending" | "expired"
    invited_by_name: string | null
    sent_count: number
    last_sent_at: string | null
    expires_at: string | null
    created_at: string
  }[]
}

/** Membres et invitations en attente ; la base reserve la lecture aux
    administrateurs de l'organisation. */
export async function getTeam(): Promise<Team> {
  const { data, error } = await supabase.rpc("organization_list_team")
  if (error) throw error
  const row = data as TeamRow
  return {
    members: row.members.map((member) => ({
      id: member.id,
      email: member.email,
      fullName: member.full_name,
      role: member.role,
      isSelf: member.is_self,
      lastSignInAt: member.last_sign_in_at,
      blockedAt: member.archived_at,
      workspaceCount: member.workspace_count,
      createdAt: member.created_at,
    })),
    invitations: row.invitations.map((invitation) => ({
      id: invitation.id,
      email: invitation.email,
      fullName: invitation.full_name,
      role: invitation.role,
      status: invitation.status,
      invitedByName: invitation.invited_by_name,
      sentCount: invitation.sent_count,
      lastSentAt: invitation.last_sent_at,
      expiresAt: invitation.expires_at,
      createdAt: invitation.created_at,
    })),
  }
}

/** Le persona et le role dans les espaces suivent. */
export async function setMemberRole(profileId: string, role: InvitationRole) {
  const { error } = await supabase.rpc("organization_set_member_role", {
    p_profile_id: profileId,
    p_role: role,
  })
  if (error) throw error
}

async function accessToken() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  const token = data.session?.access_token
  if (!token) throw new Error("NOT_AUTHENTICATED")
  return token
}

async function post(path: string) {
  await apiSend(path, { method: "POST", accessToken: await accessToken() })
}

export const blockMember = (profileId: string) =>
  post(`/api/v1/organization/members/${profileId}/block`)

export const unblockMember = (profileId: string) =>
  post(`/api/v1/organization/members/${profileId}/unblock`)

/** Definitif ; refuse (PROFILE_HAS_RECORDS) si le membre a produit des
    donnees : on le bloque alors. */
export const deleteMember = (profileId: string) =>
  post(`/api/v1/organization/members/${profileId}/delete`)

export const resendInvitation = (invitationId: string) =>
  post(`/api/v1/organization/invitations/${invitationId}/resend`)

export const revokeInvitation = (invitationId: string) =>
  post(`/api/v1/organization/invitations/${invitationId}/revoke`)
