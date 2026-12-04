import { useMutation, useQueryClient } from "@tanstack/react-query"
import { LoaderCircle, Send } from "lucide-react"
import { type FormEvent, useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

import {
  type InvitationRole,
  invitationRoles,
  inviteCollaborator,
} from "@/features/team/services/invitation-service"
import { teamQueryKey } from "@/features/team/services/team-service"
import { ApiError } from "@/shared/lib/api"
import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/base/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/base/dialog"
import { Input } from "@/shared/ui/base/input"
import { Label } from "@/shared/ui/base/label"

const knownErrors = new Set([
  "INVITATION_ALREADY_EXISTS",
  "USER_ALREADY_IN_ORGANIZATION",
  "USER_IN_OTHER_ORGANIZATION",
  "DATABASE_ACCESS_DENIED",
  "INVITATION_EMAIL_FAILED",
  "INVITATION_NOT_CONFIGURED",
])

/**
 * Invitation d'un collaborateur par l'administrateur de l'organisation :
 * adresse, nom et rôle. Le rôle détermine l'affichage (persona) ; l'accès
 * couvre tous les espaces de l'organisation.
 */
export function InviteCollaboratorDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [email, setEmail] = useState("")
  const [fullName, setFullName] = useState("")
  const [role, setRole] = useState<InvitationRole>("analyste")

  const invitation = useMutation({
    mutationFn: inviteCollaborator,
    onSuccess: ({ delivery }, input) => {
      const address = input.email.trim().toLowerCase()
      toast.success(
        delivery === "sent"
          ? t("team.invite.sent", { email: address })
          : t("team.invite.attached", { email: address })
      )
      reset()
      onOpenChange(false)
      void queryClient.invalidateQueries({ queryKey: teamQueryKey })
    },
  })

  const reset = () => {
    setEmail("")
    setFullName("")
    setRole("analyste")
    invitation.reset()
  }

  const errorCode =
    invitation.error instanceof ApiError &&
    knownErrors.has(invitation.error.code)
      ? invitation.error.code
      : "generic"

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    invitation.mutate({ email, fullName, role })
  }

  const roleName = (value: InvitationRole) =>
    value === "admin"
      ? t("account.profilePage.roles.admin")
      : t(`personas.${value}.name`)

  const roleDescription = (value: InvitationRole) =>
    value === "admin"
      ? t("team.invite.adminDescription")
      : t(`personas.${value}.description`)

  return (
    <Dialog
      onOpenChange={(next) => {
        if (invitation.isPending) return
        if (!next) reset()
        onOpenChange(next)
      }}
      open={open}
    >
      <DialogContent>
        <form onSubmit={submit}>
          <DialogHeader>
            <DialogTitle>{t("team.invite.title")}</DialogTitle>
            <DialogDescription>
              {t("team.invite.description")}
            </DialogDescription>
          </DialogHeader>

          <DialogBody className="space-y-4 pb-5">
            <div className="space-y-1.5">
              <Label htmlFor="invite-email">{t("team.invite.email")}</Label>
              <Input
                autoComplete="off"
                autoFocus
                id="invite-email"
                maxLength={320}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t("team.invite.emailPlaceholder")}
                required
                type="email"
                value={email}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="invite-name">{t("team.invite.fullName")}</Label>
              <Input
                autoComplete="off"
                id="invite-name"
                maxLength={200}
                onChange={(event) => setFullName(event.target.value)}
                value={fullName}
              />
            </div>

            <fieldset className="space-y-1.5">
              <legend className="mb-1.5 text-sm font-medium">
                {t("team.invite.role")}
              </legend>
              <div className="grid gap-2" role="radiogroup">
                {invitationRoles.map((value) => (
                  <label
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-lg border border-border px-3 py-2.5 transition-colors",
                      role === value
                        ? "border-primary bg-primary/5"
                        : "hover:bg-muted/50"
                    )}
                    key={value}
                  >
                    <input
                      checked={role === value}
                      className="mt-0.5 accent-primary"
                      name="invite-role"
                      onChange={() => setRole(value)}
                      type="radio"
                      value={value}
                    />
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium">
                        {roleName(value)}
                      </span>
                      <span className="block text-[12px] leading-5 text-muted-foreground">
                        {roleDescription(value)}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {invitation.isError ? (
              <p className="text-[12px] text-destructive" role="alert">
                {t(`team.invite.errors.${errorCode}`)}
              </p>
            ) : null}
          </DialogBody>

          <DialogFooter>
            <Button
              disabled={invitation.isPending}
              onClick={() => {
                reset()
                onOpenChange(false)
              }}
              type="button"
              variant="outline"
            >
              {t("team.invite.cancel")}
            </Button>
            <Button disabled={invitation.isPending} type="submit">
              {invitation.isPending ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <Send />
              )}
              {t("team.invite.submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
