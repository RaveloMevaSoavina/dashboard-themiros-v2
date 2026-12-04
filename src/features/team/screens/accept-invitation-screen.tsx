import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { LinkIcon, LoaderCircle } from "lucide-react"
import { type FormEvent, useState } from "react"
import { useTranslation } from "react-i18next"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "sonner"

import { useAuth } from "@/features/auth/model/auth-provider"
import {
  signInWithPassword,
  signOut,
} from "@/features/auth/services/auth-service"
import {
  acceptInvitation,
  type InvitationPreview,
  type InvitationRole,
  previewInvitation,
} from "@/features/team/services/invitation-service"
import { ApiError } from "@/shared/lib/api"
import { Button } from "@/shared/ui/base/button"
import { Input } from "@/shared/ui/base/input"
import { Label } from "@/shared/ui/base/label"
import { BrandMark } from "@/shared/ui/brand-mark"
import { GlobalLoader } from "@/shared/ui/global-loader"

const knownErrors = new Set([
  "INVITATION_NOT_FOUND",
  "INVITATION_EXPIRED",
  "INVITATION_REVOKED",
  "INVITATION_ALREADY_ACCEPTED",
  "INVITATION_EMAIL_MISMATCH",
  "INVITATION_SIGN_IN_REQUIRED",
  "USER_IN_OTHER_ORGANIZATION",
  "WEAK_PASSWORD",
])

const labelClassName =
  "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"

/**
 * Lien de l'e-mail d'invitation : /invitation?token=... Rien n'existe avant
 * l'acceptation : sans compte, l'invite choisit son mot de passe et le
 * compte est cree a cet instant ; avec un compte, il se connecte. L'API
 * rattache alors le compte a l'organisation, avec son role et ses espaces.
 */
export function AcceptInvitationScreen() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const token = searchParams.get("token") ?? ""

  const preview = useQuery({
    queryKey: ["invitation", "preview", token],
    queryFn: () => previewInvitation(token),
    enabled: token.length > 0,
    retry: false,
    staleTime: Number.POSITIVE_INFINITY,
  })

  if (token && preview.isPending) {
    return <GlobalLoader message={t("team.accept.loading")} />
  }

  if (!token || preview.isError || !preview.data) {
    return <InvitationMessage code="INVITATION_NOT_FOUND" />
  }

  if (preview.data.status !== "pending") {
    return (
      <InvitationMessage
        code={
          preview.data.status === "accepted"
            ? "INVITATION_ALREADY_ACCEPTED"
            : preview.data.status === "revoked"
              ? "INVITATION_REVOKED"
              : "INVITATION_EXPIRED"
        }
      />
    )
  }

  return <AcceptInvitationForm invitation={preview.data} token={token} />
}

function AcceptInvitationForm({
  invitation,
  token,
}: {
  invitation: InvitationPreview
  token: string
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { session } = useAuth()
  const [fullName, setFullName] = useState(invitation.full_name ?? "")
  const [password, setPassword] = useState("")
  const [confirmation, setConfirmation] = useState("")
  const [localError, setLocalError] = useState<string | null>(null)

  const sessionEmail = session?.user.email?.toLowerCase() ?? null
  const signedInAsInvitee = sessionEmail === invitation.email
  const signedInAsOther = sessionEmail !== null && !signedInAsInvitee

  const acceptance = useMutation({
    mutationFn: async () => {
      if (invitation.mode === "password") {
        await acceptInvitation({ token, fullName, password, accessToken: null })
        // Un autre compte ouvert sur ce navigateur : on le ferme, puis on
        // connecte le compte qui vient d'etre cree.
        if (session) await signOut()
        await signInWithPassword(invitation.email, password)
        return
      }
      const accessToken = signedInAsInvitee
        ? (session?.access_token ?? null)
        : ((await signInWithPassword(invitation.email, password))
            ?.access_token ?? null)
      await acceptInvitation({ token, accessToken })
    },
    onSuccess: async () => {
      // Le profil (organisation, role) et la liste des espaces changent.
      await queryClient.invalidateQueries()
      toast.success(
        t("team.accept.success", {
          organization: invitation.organization_name,
        })
      )
      void navigate("/workspaces", { replace: true })
    },
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLocalError(null)
    if (invitation.mode === "password" && password !== confirmation) {
      setLocalError(t("team.accept.passwordMismatch"))
      return
    }
    acceptance.mutate()
  }

  const errorMessage =
    localError ??
    (acceptance.error
      ? acceptance.error instanceof ApiError
        ? knownErrors.has(acceptance.error.code)
          ? t(`team.accept.errors.${acceptance.error.code}`)
          : t("team.accept.errors.generic")
        : invitation.mode === "sign_in"
          ? t("team.accept.errors.signIn")
          : t("team.accept.errors.generic")
      : null)

  const roleName = (role: InvitationRole) =>
    role === "admin"
      ? t("account.profilePage.roles.admin")
      : t(`personas.${role}.name`)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-background px-6 py-24">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-5 text-center">
          <BrandMark size={56} />
          <h1 className="text-[22px] font-semibold leading-tight tracking-tight">
            {t("team.accept.title", {
              organization: invitation.organization_name,
            })}
          </h1>
          <p className="text-[13px] leading-6 text-muted-foreground">
            {invitation.inviter_name
              ? t("team.accept.byInviter", {
                  inviter: invitation.inviter_name,
                  role: roleName(invitation.role),
                })
              : t("team.accept.asRole", { role: roleName(invitation.role) })}
          </p>
        </div>

        {signedInAsOther && invitation.mode === "sign_in" ? (
          <div className="mt-10 space-y-4 text-center">
            <p className="text-[13px] leading-6">
              {t("team.accept.otherAccount", {
                current: sessionEmail,
                email: invitation.email,
              })}
            </p>
            <Button
              className="w-full"
              onClick={() => void signOut()}
              size="lg"
              variant="outline"
            >
              {t("team.accept.signOut")}
            </Button>
          </div>
        ) : (
          <form className="mt-10 space-y-5" onSubmit={submit}>
            <div className="space-y-2">
              <Label className={labelClassName} htmlFor="invitation-email">
                {t("team.invite.email")}
              </Label>
              <Input
                className="h-10"
                disabled
                id="invitation-email"
                value={invitation.email}
              />
            </div>

            {invitation.mode === "password" ? (
              <>
                <div className="space-y-2">
                  <Label className={labelClassName} htmlFor="invitation-name">
                    {t("team.accept.fullName")}
                  </Label>
                  <Input
                    autoComplete="name"
                    className="h-10"
                    id="invitation-name"
                    maxLength={200}
                    onChange={(event) => setFullName(event.target.value)}
                    required
                    value={fullName}
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    className={labelClassName}
                    htmlFor="invitation-password"
                  >
                    {t("team.accept.newPassword")}
                  </Label>
                  <Input
                    autoComplete="new-password"
                    className="h-10"
                    id="invitation-password"
                    maxLength={72}
                    minLength={8}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    type="password"
                    value={password}
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    className={labelClassName}
                    htmlFor="invitation-confirmation"
                  >
                    {t("team.accept.confirmPassword")}
                  </Label>
                  <Input
                    autoComplete="new-password"
                    className="h-10"
                    id="invitation-confirmation"
                    maxLength={72}
                    minLength={8}
                    onChange={(event) => setConfirmation(event.target.value)}
                    required
                    type="password"
                    value={confirmation}
                  />
                </div>
              </>
            ) : signedInAsInvitee ? null : (
              <div className="space-y-2">
                <p className="text-[13px] leading-6 text-muted-foreground">
                  {t("team.accept.existingAccount")}
                </p>
                <Label className={labelClassName} htmlFor="invitation-password">
                  {t("auth.login.passwordLabel")}
                </Label>
                <Input
                  autoComplete="current-password"
                  className="h-10"
                  id="invitation-password"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type="password"
                  value={password}
                />
              </div>
            )}

            {errorMessage ? (
              <p className="text-[13px] text-destructive" role="alert">
                {errorMessage}
              </p>
            ) : null}

            <Button
              className="h-11 w-full text-[15px] font-semibold"
              disabled={acceptance.isPending}
              size="lg"
              type="submit"
            >
              {acceptance.isPending ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : null}
              {t("team.accept.submit")}
            </Button>
          </form>
        )}
      </div>
    </main>
  )
}

function InvitationMessage({ code }: { code: string }) {
  const { t } = useTranslation()

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-6 py-24">
      <section className="w-full max-w-sm text-center">
        <LinkIcon
          aria-hidden="true"
          className="mx-auto h-10 w-10 text-muted-foreground"
        />
        <h1 className="mt-6 text-xl font-semibold tracking-tight">
          {t("team.accept.unavailableTitle")}
        </h1>
        <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
          {t(`team.accept.errors.${code}`)}
        </p>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link to="/login">{t("auth.signup.confirmation.backToLogin")}</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
