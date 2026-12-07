import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { LoaderCircle, LogOut } from "lucide-react"
import { type FormEvent, type ReactNode, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

import { useAuth } from "@/features/auth/model/auth-provider"
import {
  getAccountProfile,
  renameOrganization,
  updateFullName,
  updatePassword,
} from "@/features/auth/services/profile-service"
import { teamQueryKey } from "@/features/team/services/team-service"
import { Button } from "@/shared/ui/base/button"
import { Input } from "@/shared/ui/base/input"
import { Label } from "@/shared/ui/base/label"
import { Skeleton } from "@/shared/ui/base/skeleton"

const MIN_PASSWORD_LENGTH = 8

const labelClassName =
  "text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="rounded-xl border border-border p-5">
      <h2 className="text-[13px] font-semibold">{title}</h2>
      {description ? (
        <p className="mt-1 text-[12px] text-muted-foreground">{description}</p>
      ) : null}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  )
}

function ReadOnlyField({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p className={labelClassName}>{label}</p>
      <p className="mt-2 text-sm">{value}</p>
    </div>
  )
}

/**
 * Libellé du pays. Les organisations créées avant l'inscription en ligne
 * (backoffice, imports) peuvent stocker un nom en clair plutôt qu'un code
 * ISO : DisplayNames.of lève alors une RangeError, on affiche la valeur brute.
 */
function regionName(country: string, lang: string) {
  try {
    return (
      new Intl.DisplayNames([lang], { type: "region" }).of(
        country.toUpperCase()
      ) ?? country
    )
  } catch {
    return country
  }
}

function errorCode(error: unknown) {
  if (error && typeof error === "object" && "code" in error) {
    return String((error as { code: unknown }).code)
  }
  return null
}

export function ProfileScreen() {
  const { i18n, t } = useTranslation()
  const queryClient = useQueryClient()
  const { session, signOut } = useAuth()
  const userId = session?.user.id ?? ""
  const metadata = session?.user.user_metadata
  const email = session?.user.email ?? ""
  const lang = (i18n.resolvedLanguage ?? i18n.language).startsWith("en")
    ? "en"
    : "fr"

  const profileQuery = useQuery({
    queryKey: ["account", "profile", userId],
    queryFn: () => getAccountProfile(userId),
    enabled: Boolean(userId),
  })
  const profile = profileQuery.data

  const accountName =
    profile?.fullName ??
    metadata?.full_name ??
    metadata?.name ??
    metadata?.display_name ??
    email.split("@")[0]
  const name = accountName || t("account.fallbackName")

  // Nom modifiable : initialisé une fois le profil chargé.
  const [fullName, setFullName] = useState("")
  useEffect(() => {
    setFullName(profile?.fullName ?? metadata?.full_name ?? "")
  }, [profile?.fullName, metadata?.full_name])

  const nameMutation = useMutation({
    mutationFn: () => updateFullName(userId, fullName),
    onSuccess: async () => {
      toast.success(t("account.profilePage.identity.saved"))
      await queryClient.invalidateQueries({
        queryKey: ["account", "profile", userId],
      })
    },
    onError: () => {
      toast.error(t("account.profilePage.identity.saveFailed"))
    },
  })

  // Nom de l'organisation : modifiable par son administrateur seulement (la
  // base le vérifie aussi, organization_rename).
  const isOrganizationAdmin =
    profile?.role === "admin" || profile?.role === "superadmin"
  const [organizationName, setOrganizationName] = useState("")
  useEffect(() => {
    setOrganizationName(profile?.organization?.name ?? "")
  }, [profile?.organization?.name])

  const organizationMutation = useMutation({
    mutationFn: () => renameOrganization(organizationName),
    onSuccess: async () => {
      toast.success(t("account.profilePage.organization.saved"))
      // Le nom apparaît aussi dans les espaces et leur contexte de création.
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["account", "profile"] }),
        queryClient.invalidateQueries({ queryKey: ["workspaces"] }),
        queryClient.invalidateQueries({ queryKey: teamQueryKey }),
      ])
    },
    onError: () => {
      toast.error(t("account.profilePage.organization.saveFailed"))
    },
  })

  const trimmedOrganizationName = organizationName.trim()
  const organizationNameChanged =
    trimmedOrganizationName.length > 0 &&
    trimmedOrganizationName !== (profile?.organization?.name ?? "")

  function submitOrganizationName(event: FormEvent) {
    event.preventDefault()
    if (organizationNameChanged) {
      organizationMutation.mutate()
    }
  }

  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [passwordError, setPasswordError] = useState<string | null>(null)

  const passwordMutation = useMutation({
    mutationFn: () => updatePassword(password),
    onSuccess: () => {
      setPassword("")
      setPasswordConfirmation("")
      setPasswordError(null)
      toast.success(t("account.profilePage.security.saved"))
    },
    onError: (error) => {
      const code = errorCode(error)
      if (code === "same_password") {
        setPasswordError(t("account.profilePage.security.errors.samePassword"))
      } else if (code === "weak_password") {
        setPasswordError(t("account.profilePage.security.errors.weak"))
      } else if (code === "reauthentication_needed") {
        setPasswordError(
          t("account.profilePage.security.errors.reauthentication")
        )
      } else {
        setPasswordError(t("account.profilePage.security.errors.failed"))
      }
    },
  })

  const trimmedName = fullName.trim()
  const nameChanged =
    trimmedName.length > 0 &&
    trimmedName !== (profile?.fullName ?? metadata?.full_name ?? "")

  function submitName(event: FormEvent) {
    event.preventDefault()
    if (nameChanged) {
      nameMutation.mutate()
    }
  }

  function submitPassword(event: FormEvent) {
    event.preventDefault()
    if (password.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(
        t("account.profilePage.security.errors.length", {
          count: MIN_PASSWORD_LENGTH,
        })
      )
      return
    }
    if (password !== passwordConfirmation) {
      setPasswordError(t("account.profilePage.security.errors.mismatch"))
      return
    }
    setPasswordError(null)
    passwordMutation.mutate()
  }

  const notProvided = (
    <span className="text-muted-foreground">
      {t("account.profilePage.notProvided")}
    </span>
  )

  const roleLabel = profile?.role
    ? profile.role === "admin" || profile.role === "superadmin"
      ? t(`account.profilePage.roles.${profile.role}`)
      : t(`personas.${profile.role}.name`)
    : null

  const organization = profile?.organization ?? null
  const countryLabel = organization?.country
    ? regionName(organization.country, lang)
    : null

  const memberSince = profile?.createdAt
    ? new Intl.DateTimeFormat(lang, { dateStyle: "long" }).format(
        new Date(profile.createdAt)
      )
    : null

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {t("account.profile")}
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{name}</h1>
      {memberSince ? (
        <p className="mt-1 text-[13px] text-muted-foreground">
          {t("account.profilePage.memberSince", { date: memberSince })}
        </p>
      ) : null}

      <div className="mt-8 space-y-6">
        <Section title={t("account.profilePage.identity.title")}>
          <form className="space-y-2" onSubmit={submitName}>
            <Label className={labelClassName} htmlFor="profile-full-name">
              {t("account.profilePage.identity.fullName")}
            </Label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                autoComplete="name"
                className="h-10"
                disabled={profileQuery.isLoading}
                id="profile-full-name"
                maxLength={160}
                onChange={(event) => setFullName(event.target.value)}
                value={fullName}
              />
              <Button
                className="h-10 shrink-0"
                disabled={!nameChanged || nameMutation.isPending}
                type="submit"
              >
                {nameMutation.isPending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : null}
                {t("account.profilePage.save")}
              </Button>
            </div>
          </form>
          <div className="grid gap-5 sm:grid-cols-2">
            <ReadOnlyField label={t("account.email")} value={email} />
            <ReadOnlyField
              label={t("account.profilePage.identity.role")}
              value={
                profileQuery.isLoading ? (
                  <Skeleton className="h-4 w-32" />
                ) : (
                  (roleLabel ?? notProvided)
                )
              }
            />
          </div>
        </Section>

        <Section
          description={
            organization && isOrganizationAdmin
              ? t("account.profilePage.organization.adminDescription")
              : t("account.profilePage.organization.description")
          }
          title={t("account.profilePage.organization.title")}
        >
          {profileQuery.isLoading ? (
            <Skeleton className="h-4 w-48" />
          ) : organization ? (
            <>
              {isOrganizationAdmin ? (
                <form className="space-y-2" onSubmit={submitOrganizationName}>
                  <Label
                    className={labelClassName}
                    htmlFor="profile-organization-name"
                  >
                    {t("account.profilePage.organization.name")}
                  </Label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Input
                      autoComplete="organization"
                      className="h-10"
                      id="profile-organization-name"
                      maxLength={160}
                      onChange={(event) =>
                        setOrganizationName(event.target.value)
                      }
                      value={organizationName}
                    />
                    <Button
                      className="h-10 shrink-0"
                      disabled={
                        !organizationNameChanged ||
                        organizationMutation.isPending
                      }
                      type="submit"
                    >
                      {organizationMutation.isPending ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      ) : null}
                      {t("account.profilePage.save")}
                    </Button>
                  </div>
                </form>
              ) : null}
              <div className="grid gap-5 sm:grid-cols-3">
                {isOrganizationAdmin ? null : (
                  <ReadOnlyField
                    label={t("account.profilePage.organization.name")}
                    value={organization.name}
                  />
                )}
                <ReadOnlyField
                  label={t("account.profilePage.organization.type")}
                  value={
                    organization.type
                      ? t(`auth.signup.organizationTypes.${organization.type}`)
                      : notProvided
                  }
                />
                <ReadOnlyField
                  label={t("account.profilePage.organization.country")}
                  value={countryLabel ?? notProvided}
                />
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {t("account.profilePage.organization.none")}
            </p>
          )}
        </Section>

        <Section
          description={t("account.profilePage.security.description")}
          title={t("account.profilePage.security.title")}
        >
          <form className="space-y-5" onSubmit={submitPassword}>
            {/* Aide les gestionnaires de mots de passe à associer le compte. */}
            <input
              autoComplete="username"
              hidden
              readOnly
              type="email"
              value={email}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className={labelClassName} htmlFor="profile-password">
                  {t("account.profilePage.security.newPassword")}
                </Label>
                <Input
                  autoComplete="new-password"
                  className="h-10"
                  id="profile-password"
                  minLength={MIN_PASSWORD_LENGTH}
                  onChange={(event) => setPassword(event.target.value)}
                  type="password"
                  value={password}
                />
              </div>
              <div className="space-y-2">
                <Label
                  className={labelClassName}
                  htmlFor="profile-password-confirmation"
                >
                  {t("account.profilePage.security.confirmPassword")}
                </Label>
                <Input
                  autoComplete="new-password"
                  className="h-10"
                  id="profile-password-confirmation"
                  onChange={(event) =>
                    setPasswordConfirmation(event.target.value)
                  }
                  type="password"
                  value={passwordConfirmation}
                />
              </div>
            </div>
            {passwordError ? (
              <p className="text-[13px] text-foreground" role="alert">
                {passwordError}
              </p>
            ) : null}
            <Button
              className="h-10"
              disabled={!password || passwordMutation.isPending}
              type="submit"
              variant="outline"
            >
              {passwordMutation.isPending ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : null}
              {t("account.profilePage.security.submit")}
            </Button>
          </form>
        </Section>

        <div className="flex justify-end">
          <Button
            className="h-10"
            onClick={() => {
              void signOut()
            }}
            type="button"
            variant="ghost"
          >
            <LogOut className="h-4 w-4" />
            {t("auth.logout")}
          </Button>
        </div>
      </div>
    </div>
  )
}
