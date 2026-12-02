import { useMutation } from "@tanstack/react-query"
import { ChevronDown, Eye, EyeOff, LoaderCircle, MailCheck } from "lucide-react"
import { type ComponentProps, type ReactNode, useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import { toast } from "sonner"

import {
  type OrganizationType,
  organizationTypes,
  signUpOrganization,
} from "@/features/auth/services/auth-service"
import { countryCodes } from "@/shared/data/country-codes"
import { ApiError } from "@/shared/lib/api"
import { Button } from "@/shared/ui/base/button"
import { Input } from "@/shared/ui/base/input"
import { Label } from "@/shared/ui/base/label"
import { BrandMark } from "@/shared/ui/brand-mark"

const MIN_PASSWORD_LENGTH = 8

const labelClassName =
  "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"

const selectClassName =
  "h-10 w-full appearance-none rounded-lg border border-input bg-background pr-9 pl-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

function NativeSelect(props: ComponentProps<"select">) {
  return (
    <div className="relative w-full">
      <select className={selectClassName} {...props} />
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  )
}

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string
  label: string
  optional?: string
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label className={labelClassName} htmlFor={id}>
        {label}
        {optional ? (
          <span className="ml-1 font-normal normal-case tracking-normal">
            ({optional})
          </span>
        ) : null}
      </Label>
      {children}
    </div>
  )
}

export function SignupScreen() {
  const { i18n, t } = useTranslation()
  const [organizationName, setOrganizationName] = useState("")
  const [organizationType, setOrganizationType] = useState<
    OrganizationType | ""
  >("")
  const [country, setCountry] = useState("")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  // Honeypot : champ cache, rempli seulement par les robots.
  const [website, setWebsite] = useState("")
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(
    null
  )

  const lang = (i18n.resolvedLanguage ?? i18n.language).startsWith("en")
    ? "en"
    : "fr"

  const countryOptions = useMemo(() => {
    const displayNames = new Intl.DisplayNames([lang], { type: "region" })
    const collator = new Intl.Collator(lang)

    return countryCodes
      .map((code) => ({ code, label: displayNames.of(code) ?? code }))
      .sort((first, second) => collator.compare(first.label, second.label))
  }, [lang])

  const signUpMutation = useMutation({
    mutationFn: () =>
      signUpOrganization({
        fullName,
        email,
        password,
        lang,
        acceptedTerms,
        website,
        organization: {
          name: organizationName,
          type: organizationType || null,
          country: country || null,
        },
      }),
  })

  function validate() {
    if (organizationName.trim().length < 2) {
      return t("auth.signup.errors.organizationName")
    }
    if (fullName.trim().length < 2) {
      return t("auth.signup.errors.fullName")
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return t("auth.signup.errors.passwordLength", {
        count: MIN_PASSWORD_LENGTH,
      })
    }
    if (password !== passwordConfirmation) {
      return t("auth.signup.errors.passwordMismatch")
    }
    if (!acceptedTerms) {
      return t("auth.signup.errors.terms")
    }
    return null
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)

    const validationError = validate()
    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    try {
      await signUpMutation.mutateAsync()
      // Nouvelle adresse ou deja inscrite : meme reponse de l'API, l'e-mail
      // recu dit la suite.
      setConfirmationEmail(email.trim())
    } catch (error) {
      const message = signupErrorMessage(error)
      setErrorMessage(message)
      toast.error(message)
    }
  }

  function signupErrorMessage(error: unknown) {
    if (!(error instanceof ApiError)) {
      return t("auth.signup.failure")
    }
    switch (error.code) {
      case "SIGNUP_EMAIL_DOMAIN_BLOCKED":
        return t("auth.signup.errors.disposableEmail")
      case "WEAK_PASSWORD":
        return t("auth.signup.errors.weakPassword")
      case "VALIDATION_ERROR":
        return t("auth.signup.errors.invalid")
      case "SIGNUP_BLOCKED":
      case "SIGNUP_GLOBAL_LIMIT":
        return t("auth.signup.errors.tooManyAttempts")
      case "SIGNUP_NOT_CONFIGURED":
      case "SIGNUP_EMAIL_FAILED":
        return t("auth.signup.errors.unavailable")
      default:
        return t("auth.signup.failure")
    }
  }

  if (confirmationEmail) {
    return (
      <main className="flex min-h-svh flex-col items-center justify-center bg-background px-6 py-24">
        <section className="w-full max-w-sm text-center">
          <MailCheck
            aria-hidden="true"
            className="mx-auto h-10 w-10 text-muted-foreground"
          />
          <h1 className="mt-6 text-xl font-semibold tracking-tight">
            {t("auth.signup.confirmation.title")}
          </h1>
          <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
            {t("auth.signup.confirmation.description", {
              email: confirmationEmail,
            })}
          </p>
          <Button asChild className="mt-8 w-full" size="lg" variant="outline">
            <Link to="/login">{t("auth.signup.confirmation.backToLogin")}</Link>
          </Button>
        </section>
      </main>
    )
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-4 text-center">
          <BrandMark size={48} />
          <h1 className="text-[26px] font-semibold leading-none tracking-tight">
            {t("auth.signup.title")}
          </h1>
          <p className="text-[13px] text-muted-foreground">
            {t("auth.signup.description")}
          </p>
        </div>

        <form
          className="mt-10 space-y-8"
          noValidate
          onSubmit={(event) => {
            void handleSubmit(event)
          }}
        >
          {/* Honeypot : hors ecran, ignore des lecteurs d'ecran et du clavier. */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          >
            <label htmlFor="website">Website</label>
            <input
              autoComplete="off"
              id="website"
              name="website"
              onChange={(event) => setWebsite(event.target.value)}
              tabIndex={-1}
              type="text"
              value={website}
            />
          </div>
          <fieldset className="space-y-5">
            <legend className="mb-4 text-[13px] font-semibold">
              {t("auth.signup.organizationSection")}
            </legend>
            <Field
              id="organization-name"
              label={t("auth.signup.organizationNameLabel")}
            >
              <Input
                autoComplete="organization"
                className="h-10"
                id="organization-name"
                maxLength={160}
                onChange={(event) => setOrganizationName(event.target.value)}
                required
                value={organizationName}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="organization-type"
                label={t("auth.signup.organizationTypeLabel")}
                optional={t("auth.signup.optional")}
              >
                <NativeSelect
                  id="organization-type"
                  onChange={(event) =>
                    setOrganizationType(
                      event.target.value as OrganizationType | ""
                    )
                  }
                  value={organizationType}
                >
                  <option value="">{t("auth.signup.selectPlaceholder")}</option>
                  {organizationTypes.map((type) => (
                    <option key={type} value={type}>
                      {t(`auth.signup.organizationTypes.${type}`)}
                    </option>
                  ))}
                </NativeSelect>
              </Field>
              <Field
                id="organization-country"
                label={t("auth.signup.countryLabel")}
                optional={t("auth.signup.optional")}
              >
                <NativeSelect
                  autoComplete="country"
                  id="organization-country"
                  onChange={(event) => setCountry(event.target.value)}
                  value={country}
                >
                  <option value="">{t("auth.signup.selectPlaceholder")}</option>
                  {countryOptions.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.label}
                    </option>
                  ))}
                </NativeSelect>
              </Field>
            </div>
          </fieldset>

          <fieldset className="space-y-5">
            <legend className="mb-1 text-[13px] font-semibold">
              {t("auth.signup.adminSection")}
            </legend>
            <p className="text-[12px] text-muted-foreground">
              {t("auth.signup.adminHint")}
            </p>
            <Field id="full-name" label={t("auth.signup.fullNameLabel")}>
              <Input
                autoComplete="name"
                className="h-10"
                id="full-name"
                onChange={(event) => setFullName(event.target.value)}
                required
                value={fullName}
              />
            </Field>
            <Field id="email" label={t("auth.login.emailLabel")}>
              <Input
                autoComplete="email"
                className="h-10"
                id="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t("auth.login.emailPlaceholder")}
                required
                type="email"
                value={email}
              />
            </Field>
            <Field id="password" label={t("auth.login.passwordLabel")}>
              <div className="relative">
                <Input
                  autoComplete="new-password"
                  className="h-10 pr-10"
                  id="password"
                  minLength={MIN_PASSWORD_LENGTH}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type={isPasswordVisible ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={
                    isPasswordVisible
                      ? t("auth.login.hidePassword")
                      : t("auth.login.showPassword")
                  }
                  aria-pressed={isPasswordVisible}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  onClick={() => setIsPasswordVisible((visible) => !visible)}
                  tabIndex={-1}
                  type="button"
                >
                  {isPasswordVisible ? (
                    <EyeOff aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <Eye aria-hidden="true" className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="text-[12px] text-muted-foreground">
                {t("auth.signup.passwordHint", { count: MIN_PASSWORD_LENGTH })}
              </p>
            </Field>
            <Field
              id="password-confirmation"
              label={t("auth.signup.passwordConfirmationLabel")}
            >
              <Input
                autoComplete="new-password"
                className="h-10"
                id="password-confirmation"
                onChange={(event) =>
                  setPasswordConfirmation(event.target.value)
                }
                required
                type={isPasswordVisible ? "text" : "password"}
                value={passwordConfirmation}
              />
            </Field>
          </fieldset>

          <label className="flex items-start gap-3 text-[13px] leading-5 text-muted-foreground">
            <input
              checked={acceptedTerms}
              className="mt-0.5 h-4 w-4 accent-foreground"
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              type="checkbox"
            />
            <span>{t("auth.signup.terms")}</span>
          </label>

          {errorMessage ? (
            <p className="text-[13px] text-foreground" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <Button
            className="h-11 w-full text-[15px] font-semibold"
            disabled={signUpMutation.isPending}
            size="lg"
            type="submit"
          >
            {signUpMutation.isPending ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : null}
            {t("auth.signup.submit")}
          </Button>

          <p className="text-center text-[13px] text-muted-foreground">
            {t("auth.signup.hasAccount")}{" "}
            <Link
              className="font-medium text-foreground underline-offset-4 hover:underline"
              to="/login"
            >
              {t("auth.login.submit")}
            </Link>
          </p>
        </form>
      </div>
    </main>
  )
}
