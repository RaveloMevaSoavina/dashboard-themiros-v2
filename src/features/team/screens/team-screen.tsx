import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  Ban,
  ChevronDown,
  LockOpen,
  MoreHorizontal,
  Send,
  Trash2,
  UserPlus,
  X,
} from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

import { CorpusPageHeader } from "@/features/corpus/components/corpus-page-header"
import { InviteCollaboratorDialog } from "@/features/team/components/invite-collaborator-dialog"
import {
  type InvitationRole,
  invitationRoles,
} from "@/features/team/services/invitation-service"
import {
  blockMember,
  deleteMember,
  getTeam,
  resendInvitation,
  revokeInvitation,
  setMemberRole,
  type TeamInvitation,
  type TeamMember,
  teamQueryKey,
  unblockMember,
} from "@/features/team/services/team-service"
import { useWorkspaces } from "@/features/workspaces/model/workspace-provider"
import { ApiError } from "@/shared/lib/api"
import { Badge } from "@/shared/ui/base/badge"
import { Button } from "@/shared/ui/base/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/base/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/base/dropdown-menu"
import { Skeleton } from "@/shared/ui/base/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/base/table"

const knownErrors = new Set([
  "CANNOT_MANAGE_SELF",
  "CANNOT_MANAGE_SUPERADMIN",
  "MEMBER_NOT_FOUND",
  "PROFILE_HAS_RECORDS",
  "INVITATION_NOT_FOUND",
  "INVITATION_NOT_PENDING",
  "INVITATION_EMAIL_FAILED",
  "INVITATION_NOT_CONFIGURED",
  "USER_BAN_FAILED",
])

const selectClassName =
  "h-8 w-full min-w-40 appearance-none rounded-lg border border-input bg-background pr-8 pl-2.5 text-[13px] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"

type PendingAction =
  | { kind: "block" | "delete"; member: TeamMember }
  | { kind: "revoke"; invitation: TeamInvitation }

/**
 * Equipe de l'organisation, reservee a ses administrateurs : membres (role,
 * blocage, suppression) et invitations en attente (renvoi, annulation).
 * Jamais d'action sur son propre compte : l'organisation garde toujours un
 * administrateur.
 */
export function TeamScreen() {
  const { t, i18n } = useTranslation()
  const queryClient = useQueryClient()
  const { isOrganizationAdmin, isLoading: accountLoading } = useWorkspaces()
  const [inviteOpen, setInviteOpen] = useState(false)
  const [pending, setPending] = useState<PendingAction | null>(null)

  const team = useQuery({
    queryKey: teamQueryKey,
    queryFn: getTeam,
    enabled: isOrganizationAdmin,
  })

  const dateFormatter = new Intl.DateTimeFormat(i18n.resolvedLanguage ?? "fr", {
    dateStyle: "medium",
  })
  const formatDate = (value: string | null) =>
    value ? dateFormatter.format(new Date(value)) : "—"

  const errorMessage = (error: unknown) =>
    error instanceof ApiError && knownErrors.has(error.code)
      ? t(`team.screen.errors.${error.code}`)
      : t("team.screen.errors.generic")

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: teamQueryKey })

  const action = useMutation({
    mutationFn: async (
      input:
        | { kind: "role"; member: TeamMember; role: InvitationRole }
        | { kind: "block" | "unblock" | "delete"; member: TeamMember }
        | { kind: "resend" | "revoke"; invitation: TeamInvitation }
    ) => {
      switch (input.kind) {
        case "role":
          return setMemberRole(input.member.id, input.role)
        case "block":
          return blockMember(input.member.id)
        case "unblock":
          return unblockMember(input.member.id)
        case "delete":
          return deleteMember(input.member.id)
        case "resend":
          return resendInvitation(input.invitation.id)
        case "revoke":
          return revokeInvitation(input.invitation.id)
      }
    },
    onSuccess: async (_, input) => {
      const target =
        "member" in input
          ? input.member.fullName || input.member.email
          : input.invitation.email
      toast.success(t(`team.screen.success.${input.kind}`, { name: target }))
      setPending(null)
      await refresh()
    },
    onError: (error, input) => {
      toast.error(errorMessage(error))
      // Membre auteur de donnees : on propose de le bloquer a la place.
      if (
        input.kind === "delete" &&
        error instanceof ApiError &&
        error.code === "PROFILE_HAS_RECORDS"
      ) {
        setPending({ kind: "block", member: input.member })
      }
      // Un role refuse revient a sa valeur.
      void refresh()
    },
  })

  const roleName = (role: TeamMember["role"]) =>
    role === null
      ? "—"
      : role === "admin" || role === "superadmin"
        ? t(`account.profilePage.roles.${role}`)
        : t(`personas.${role}.name`)

  const header = (
    <CorpusPageHeader
      action={
        isOrganizationAdmin ? (
          <Button onClick={() => setInviteOpen(true)}>
            <UserPlus />
            {t("team.invite.button")}
          </Button>
        ) : null
      }
      description={t("team.screen.description")}
      eyebrow={t("team.screen.eyebrow")}
      title={t("team.screen.title")}
    />
  )

  if (!accountLoading && !isOrganizationAdmin) {
    return (
      <div className="mx-auto w-full max-w-5xl">
        {header}
        <p className="mt-8 rounded-xl border border-border p-5 text-sm text-muted-foreground">
          {t("team.screen.adminOnly")}
        </p>
      </div>
    )
  }

  const members = team.data?.members ?? []
  const invitations = team.data?.invitations ?? []

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10">
      {header}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold">
          {t("team.screen.members", { count: members.length })}
        </h2>
        {team.isPending ? (
          <Skeleton className="h-40 w-full rounded-xl" />
        ) : team.isError ? (
          <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">
            {errorMessage(team.error)}
          </p>
        ) : (
          <div className="rounded-xl border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("team.screen.columns.member")}</TableHead>
                  <TableHead>{t("team.screen.columns.role")}</TableHead>
                  <TableHead>{t("team.screen.columns.status")}</TableHead>
                  <TableHead>{t("team.screen.columns.lastSignIn")}</TableHead>
                  <TableHead className="text-right">
                    {t("team.screen.columns.workspaces")}
                  </TableHead>
                  <TableHead className="w-10">
                    <span className="sr-only">
                      {t("team.screen.columns.actions")}
                    </span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium">
                          {member.fullName || member.email}
                          {member.isSelf ? (
                            <span className="ml-2 text-[11px] font-normal text-muted-foreground">
                              {t("team.screen.you")}
                            </span>
                          ) : null}
                        </p>
                        <p className="truncate text-[12px] text-muted-foreground">
                          {member.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {member.isSelf || member.role === "superadmin" ? (
                        <span className="text-[13px]">
                          {roleName(member.role)}
                        </span>
                      ) : (
                        <div className="relative">
                          <select
                            aria-label={t("team.screen.columns.role")}
                            className={selectClassName}
                            disabled={action.isPending}
                            onChange={(event) =>
                              action.mutate({
                                kind: "role",
                                member,
                                role: event.target.value as InvitationRole,
                              })
                            }
                            value={member.role ?? ""}
                          >
                            {member.role === null ? (
                              <option disabled value="">
                                —
                              </option>
                            ) : null}
                            {invitationRoles.map((role) => (
                              <option key={role} value={role}>
                                {roleName(role)}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden
                            className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
                          />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      {member.blockedAt ? (
                        <Badge variant="warning">
                          {t("team.screen.status.blocked")}
                        </Badge>
                      ) : member.lastSignInAt ? (
                        <Badge variant="secondary">
                          {t("team.screen.status.active")}
                        </Badge>
                      ) : (
                        <Badge variant="outline">
                          {t("team.screen.status.neverSignedIn")}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-[13px] text-muted-foreground">
                      {formatDate(member.lastSignInAt)}
                    </TableCell>
                    <TableCell className="text-right text-[13px] tabular-nums">
                      {member.workspaceCount}
                    </TableCell>
                    <TableCell>
                      {member.isSelf || member.role === "superadmin" ? null : (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              aria-label={t("team.screen.columns.actions")}
                              disabled={action.isPending}
                              size="icon"
                              variant="ghost"
                            >
                              <MoreHorizontal />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {member.blockedAt ? (
                              <DropdownMenuItem
                                onSelect={() =>
                                  action.mutate({ kind: "unblock", member })
                                }
                              >
                                <LockOpen />
                                {t("team.screen.actions.unblock")}
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem
                                onSelect={() =>
                                  setPending({ kind: "block", member })
                                }
                              >
                                <Ban />
                                {t("team.screen.actions.block")}
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onSelect={() =>
                                setPending({ kind: "delete", member })
                              }
                              variant="destructive"
                            >
                              <Trash2 />
                              {t("team.screen.actions.delete")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold">
          {t("team.screen.invitations", { count: invitations.length })}
        </h2>
        {team.isPending ? null : invitations.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-5 text-[13px] text-muted-foreground">
            {t("team.screen.noInvitations")}
          </p>
        ) : (
          <div className="rounded-xl border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("team.screen.columns.email")}</TableHead>
                  <TableHead>{t("team.screen.columns.role")}</TableHead>
                  <TableHead>{t("team.screen.columns.status")}</TableHead>
                  <TableHead>{t("team.screen.columns.sentAt")}</TableHead>
                  <TableHead>{t("team.screen.columns.invitedBy")}</TableHead>
                  <TableHead className="w-10">
                    <span className="sr-only">
                      {t("team.screen.columns.actions")}
                    </span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invitations.map((invitation) => (
                  <TableRow key={invitation.id}>
                    <TableCell>
                      <p className="truncate text-[13px] font-medium">
                        {invitation.email}
                      </p>
                      {invitation.fullName ? (
                        <p className="truncate text-[12px] text-muted-foreground">
                          {invitation.fullName}
                        </p>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-[13px]">
                      {roleName(invitation.role)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          invitation.status === "expired"
                            ? "warning"
                            : "outline"
                        }
                      >
                        {t(`team.screen.status.${invitation.status}`)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-[13px] text-muted-foreground">
                      {formatDate(invitation.lastSentAt)}
                    </TableCell>
                    <TableCell className="text-[13px] text-muted-foreground">
                      {invitation.invitedByName ?? "—"}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-label={t("team.screen.columns.actions")}
                            disabled={action.isPending}
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onSelect={() =>
                              action.mutate({ kind: "resend", invitation })
                            }
                          >
                            <Send />
                            {t("team.screen.actions.resend")}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onSelect={() =>
                              setPending({ kind: "revoke", invitation })
                            }
                            variant="destructive"
                          >
                            <X />
                            {t("team.screen.actions.revoke")}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <Dialog
        onOpenChange={(open) => {
          if (!open && !action.isPending) setPending(null)
        }}
        open={pending !== null}
      >
        <DialogContent>
          {pending ? (
            <>
              <DialogHeader>
                <DialogTitle>
                  {t(`team.screen.confirm.${pending.kind}.title`)}
                </DialogTitle>
                <DialogDescription>
                  {t(`team.screen.confirm.${pending.kind}.description`, {
                    name:
                      pending.kind === "revoke"
                        ? pending.invitation.email
                        : pending.member.fullName || pending.member.email,
                  })}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button
                  disabled={action.isPending}
                  onClick={() => setPending(null)}
                  variant="outline"
                >
                  {t("team.invite.cancel")}
                </Button>
                <Button
                  disabled={action.isPending}
                  onClick={() => action.mutate(pending)}
                  variant={pending.kind === "block" ? "default" : "destructive"}
                >
                  {t(`team.screen.confirm.${pending.kind}.confirm`)}
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <InviteCollaboratorDialog
        onOpenChange={setInviteOpen}
        open={inviteOpen}
      />
    </div>
  )
}
