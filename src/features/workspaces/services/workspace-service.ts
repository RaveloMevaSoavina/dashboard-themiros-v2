import {
  type CreateWorkspaceInput,
  type FrameworkStatus,
  isAdminRole,
  type MemberRole,
  type ObjectType,
  type UpdateWorkspaceInput,
  type Workspace,
  type WorkspaceDetails,
  type WorkspaceFinancierInput,
  type WorkspaceLanguage,
  type WorkspaceStage,
} from "@/features/workspaces/model/types"
import { supabase } from "@/shared/lib/supabase"

type WorkspaceMemberRow = {
  role: MemberRole | null
  workspaces: {
    id: string
    name: string
    kind: ObjectType
    pillar_framework_status: FrameworkStatus
    created_at: string
    organizations: { name: string } | null
    documents: { count: number }[]
  } | null
}

type CreatedWorkspaceRow = {
  id: string
  name: string
  kind: ObjectType
  pillar_framework_status: FrameworkStatus
  created_at: string
}

type ProfileWorkspaceContextRow = {
  organization_id: string | null
  role: string | null
  organizations: { name: string } | null
}

type WorkspaceDetailsRow = {
  id: string
  name: string
  kind: ObjectType
  target_country: string | null
  financiers: unknown
  themes: string[] | null
  expected_languages: WorkspaceLanguage[] | null
  declared_stage: WorkspaceStage | null
  start_year: number | null
  end_year: number | null
  organizations: { name: string } | null
}

type WorkspaceApproachContextRow = {
  id: string
  name: string
  kind: ObjectType
  target_country: string
  financiers: unknown
  themes: string[]
  expected_languages: WorkspaceLanguage[]
  declared_stage: WorkspaceStage
  start_year: number
  end_year: number
  program_versions: {
    label: string
    year: number
    order_index: number
  }[]
}

export type WorkspaceAccountContext = {
  organizationId: string | null
  organizationName: string | null
  role: string | null
}

export type PillarGenerationJob = {
  id: string
  workspace_id: string
  approach_id: string | null
  framework_id: string | null
  status: "queued" | "running" | "completed" | "failed" | "cancelled"
  error_message: string | null
}

export type WorkspaceApproachContext = {
  id: string
  name: string
  objectType: ObjectType
  targetCountry: string
  financiers: WorkspaceFinancierInput[]
  themes: string[]
  expectedLanguages: WorkspaceLanguage[]
  stage: WorkspaceStage
  startYear: number
  endYear: number
  versions: { label: string; year: number }[]
}

const workspaceSelect = `
  role,
  workspaces (
    id,
    name,
    kind,
    pillar_framework_status,
    created_at,
    organizations (name),
    documents (count)
  )
`

function toWorkspace(row: WorkspaceMemberRow): Workspace | null {
  const workspace = row.workspaces

  if (!workspace) {
    return null
  }

  return {
    id: workspace.id,
    name: workspace.name,
    organization: workspace.organizations?.name ?? null,
    objectType: workspace.kind,
    frameworkStatus: workspace.pillar_framework_status,
    role: row.role ?? "member",
    documentCount: workspace.documents.at(0)?.count ?? 0,
    lastRunAt: null,
    updatedAt: workspace.created_at,
  }
}

export async function listWorkspaces() {
  const { data, error } = await supabase
    .from("workspace_members")
    .select(workspaceSelect)

  if (error) {
    throw error
  }

  return ((data ?? []) as unknown as WorkspaceMemberRow[])
    .map(toWorkspace)
    .filter((workspace): workspace is Workspace => workspace !== null)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function getWorkspaceAccountContext(
  userId: string
): Promise<WorkspaceAccountContext> {
  const { data, error } = await supabase
    .from("profiles")
    .select("organization_id, role, organizations (name)")
    .eq("id", userId)
    .single()

  if (error) {
    throw error
  }

  const profile = data as unknown as ProfileWorkspaceContextRow

  return {
    organizationId: profile.organization_id,
    organizationName: profile.organizations?.name ?? null,
    role: profile.role,
  }
}

export async function getWorkspaceApproachContext(
  workspaceId: string
): Promise<WorkspaceApproachContext> {
  const { data, error } = await supabase
    .from("workspaces")
    .select(`
      id,
      name,
      kind,
      target_country,
      financiers,
      themes,
      expected_languages,
      declared_stage,
      start_year,
      end_year,
      program_versions (label, year, order_index)
    `)
    .eq("id", workspaceId)
    .single()

  if (error) {
    throw error
  }

  const workspace = data as unknown as WorkspaceApproachContextRow

  return {
    id: workspace.id,
    name: workspace.name,
    objectType: workspace.kind,
    targetCountry: workspace.target_country,
    financiers: parseFinanciers(workspace.financiers),
    themes: workspace.themes,
    expectedLanguages: workspace.expected_languages,
    stage: workspace.declared_stage,
    startYear: workspace.start_year,
    endYear: workspace.end_year,
    versions: [...workspace.program_versions]
      .sort((first, second) => first.order_index - second.order_index)
      .map(({ label, year }) => ({ label, year })),
  }
}

export async function createWorkspace(
  input: CreateWorkspaceInput,
  userId: string
): Promise<Workspace> {
  const profile = await getWorkspaceAccountContext(userId)
  const organizationId = profile.organizationId

  if (!organizationId) {
    throw new Error("The authenticated account has no organization")
  }

  if (!isAdminRole(profile.role)) {
    throw new Error("Only an organization administrator can create a workspace")
  }

  const { data, error } = await supabase
    .from("workspaces")
    .insert({
      organization_id: organizationId,
      name: input.name.trim(),
      kind: input.objectType,
      created_by: userId,
      target_country: input.targetCountry.trim(),
      expected_donor:
        input.financiers.find((financier) => financier.principal)?.name ??
        input.financiers.at(0)?.name ??
        null,
      financiers: input.financiers.map((financier) => ({
        ...(financier.code ? { code: financier.code } : {}),
        name: financier.name.trim(),
        principal: financier.principal,
      })),
      themes: input.themes,
      expected_languages: input.expectedLanguages,
      declared_stage: input.stage,
      start_year: input.startYear,
      end_year: input.endYear,
    })
    .select("id, name, kind, pillar_framework_status, created_at")
    .single()

  if (error) {
    throw error
  }

  const workspace = data as CreatedWorkspaceRow
  const { error: membershipError } = await supabase
    .from("workspace_members")
    .insert({
      workspace_id: workspace.id,
      profile_id: userId,
      role: "admin",
    })

  if (membershipError) {
    await supabase.from("workspaces").delete().eq("id", workspace.id)
    throw membershipError
  }

  const { error: versionsError } = await supabase
    .from("program_versions")
    .insert(
      input.versions.map((version, index) => ({
        workspace_id: workspace.id,
        label: version.label.trim(),
        year: version.year,
        order_index: index + 1,
      }))
    )

  if (versionsError) {
    await supabase.from("workspaces").delete().eq("id", workspace.id)
    throw versionsError
  }

  await supabase
    .from("profiles")
    .update({ current_workspace_id: workspace.id })
    .eq("id", userId)

  return {
    id: workspace.id,
    name: workspace.name,
    organization: profile.organizationName,
    objectType: workspace.kind,
    frameworkStatus: workspace.pillar_framework_status,
    role: "admin",
    documentCount: 0,
    lastRunAt: null,
    updatedAt: workspace.created_at,
  }
}

function parseFinanciers(value: unknown): WorkspaceFinancierInput[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value.flatMap((item) => {
    if (!item || typeof item !== "object" || !("name" in item)) {
      return []
    }

    const financier = item as Record<string, unknown>
    if (typeof financier.name !== "string") {
      return []
    }

    return [
      {
        ...(typeof financier.code === "string" ? { code: financier.code } : {}),
        name: financier.name,
        principal: financier.principal === true,
      },
    ]
  })
}

export async function getWorkspaceDetails(
  workspaceId: string
): Promise<WorkspaceDetails> {
  const { data, error } = await supabase
    .from("workspaces")
    .select(
      "id, name, kind, target_country, financiers, themes, expected_languages, declared_stage, start_year, end_year, organizations (name)"
    )
    .eq("id", workspaceId)
    .single()

  if (error) {
    throw error
  }

  const workspace = data as unknown as WorkspaceDetailsRow

  return {
    id: workspace.id,
    name: workspace.name,
    objectType: workspace.kind,
    organization: workspace.organizations?.name ?? null,
    targetCountry: workspace.target_country ?? "",
    financiers: parseFinanciers(workspace.financiers),
    themes: workspace.themes ?? [],
    expectedLanguages: workspace.expected_languages ?? [],
    stage: workspace.declared_stage ?? "implementation",
    startYear: workspace.start_year ?? new Date().getFullYear(),
    endYear: workspace.end_year ?? new Date().getFullYear(),
  }
}

export async function updateWorkspace(
  workspaceId: string,
  input: UpdateWorkspaceInput
) {
  const financiers = input.financiers.map((financier) => ({
    ...(financier.code ? { code: financier.code } : {}),
    name: financier.name.trim(),
    principal: financier.principal,
  }))
  const { error } = await supabase
    .from("workspaces")
    .update({
      name: input.name.trim(),
      target_country: input.targetCountry,
      expected_donor:
        financiers.find((financier) => financier.principal)?.name ??
        financiers.at(0)?.name ??
        null,
      financiers,
      themes: input.themes,
      expected_languages: input.expectedLanguages,
      declared_stage: input.stage,
      start_year: input.startYear,
      end_year: input.endYear,
    })
    .eq("id", workspaceId)

  if (error) {
    throw error
  }
}

export async function deleteWorkspace(workspaceId: string) {
  const { error } = await supabase.rpc("delete_workspace", {
    target_workspace_id: workspaceId,
  })

  if (error) {
    throw error
  }
}

export async function enqueuePillarGeneration(
  workspaceId: string
): Promise<PillarGenerationJob> {
  const { data, error } = await supabase.rpc("enqueue_pillar_generation", {
    target_workspace_id: workspaceId,
  })

  if (error) {
    throw error
  }

  return data as PillarGenerationJob
}

export async function getPillarGenerationJob(
  jobId: string
): Promise<PillarGenerationJob> {
  const { data, error } = await supabase
    .from("pillar_generation_jobs")
    .select(
      "id, workspace_id, approach_id, framework_id, status, error_message"
    )
    .eq("id", jobId)
    .single()

  if (error) {
    throw error
  }

  return data as PillarGenerationJob
}

export async function getLatestPillarGenerationJob(
  workspaceId: string
): Promise<PillarGenerationJob | null> {
  const { data, error } = await supabase
    .from("pillar_generation_jobs")
    .select(
      "id, workspace_id, approach_id, framework_id, status, error_message"
    )
    .eq("workspace_id", workspaceId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data as PillarGenerationJob | null
}

export type WorkspaceEntitlementReason =
  | "SUBSCRIPTION_REQUIRED"
  | "SUBSCRIPTION_PAST_DUE"
  | "EVALUATION_QUOTA_REACHED"

export const workspaceEntitlementReasons: readonly WorkspaceEntitlementReason[] =
  ["SUBSCRIPTION_REQUIRED", "SUBSCRIPTION_PAST_DUE", "EVALUATION_QUOTA_REACHED"]

export type WorkspaceEntitlement = {
  /** false : organisation hors controle (contrat negocie, pilote). */
  required: boolean
  allowed: boolean
  reason: WorkspaceEntitlementReason | null
  evaluationsUsed: number | null
  evaluationsIncluded: number | null
}

type WorkspaceEntitlementRow = {
  required: boolean
  allowed: boolean
  reason: WorkspaceEntitlementReason | null
  evaluations_used?: number
  evaluations_included?: number | null
}

export const workspaceEntitlementQueryKey = [
  "workspaces",
  "creation-entitlement",
] as const

/**
 * Droit de creer un espace (une evaluation) : abonnement en cours et quota
 * restant pour une organisation inscrite en ligne. Le trigger
 * enforce_workspace_entitlement applique la meme regle a l'insertion.
 */
export async function getWorkspaceCreationEntitlement(): Promise<WorkspaceEntitlement> {
  const { data, error } = await supabase.rpc("workspace_creation_entitlement")

  if (error) {
    throw error
  }

  const row = data as WorkspaceEntitlementRow

  return {
    required: row.required,
    allowed: row.allowed,
    reason: row.reason,
    evaluationsUsed: row.evaluations_used ?? null,
    evaluationsIncluded: row.evaluations_included ?? null,
  }
}

/** Code du refus renvoye par le trigger a l'insertion, sinon null. */
export function workspaceEntitlementError(
  error: unknown
): WorkspaceEntitlementReason | null {
  const message =
    error && typeof error === "object" && "message" in error
      ? String((error as { message: unknown }).message)
      : ""

  return (
    workspaceEntitlementReasons.find((reason) => message.includes(reason)) ??
    null
  )
}
