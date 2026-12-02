import type { EmailOtpType } from "@supabase/supabase-js"
import { LinkIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "sonner"

import { confirmSignup } from "@/features/auth/services/auth-service"
import { Button } from "@/shared/ui/base/button"
import { GlobalLoader } from "@/shared/ui/global-loader"

const confirmationTypes: EmailOtpType[] = ["signup", "email", "magiclink"]

/**
 * Lien de l'e-mail d'inscription envoye par l'API :
 * /auth/confirm?token_hash=...&type=signup. Confirme l'adresse, ouvre la
 * session, puis mene a l'accueil (creation du premier espace).
 */
export function ConfirmSignupScreen() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [failed, setFailed] = useState(false)
  // Jeton a usage unique : StrictMode monte deux fois l'effet en dev.
  const started = useRef(false)

  useEffect(() => {
    if (started.current) {
      return
    }
    started.current = true

    const tokenHash = searchParams.get("token_hash")
    const type = searchParams.get("type") as EmailOtpType | null

    if (!tokenHash || !type || !confirmationTypes.includes(type)) {
      setFailed(true)
      return
    }

    confirmSignup(tokenHash, type)
      .then(() => {
        toast.success(t("auth.signup.confirm.success"))
        void navigate("/welcome", { replace: true })
      })
      .catch(() => setFailed(true))
  }, [navigate, searchParams, t])

  if (!failed) {
    return <GlobalLoader message={t("auth.signup.confirm.loading")} />
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-6 py-24">
      <section className="w-full max-w-sm text-center">
        <LinkIcon
          aria-hidden="true"
          className="mx-auto h-10 w-10 text-muted-foreground"
        />
        <h1 className="mt-6 text-xl font-semibold tracking-tight">
          {t("auth.signup.confirm.invalidTitle")}
        </h1>
        <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
          {t("auth.signup.confirm.invalidDescription")}
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Button asChild size="lg">
            <Link to="/signup">{t("auth.signup.confirm.backToSignup")}</Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link to="/login">{t("auth.signup.confirmation.backToLogin")}</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
