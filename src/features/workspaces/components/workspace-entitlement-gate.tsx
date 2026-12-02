import { CreditCard, LockKeyhole } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

import { BILLING_PAGE_ENABLED } from "@/features/billing/model/visibility"
import type { WorkspaceEntitlement } from "@/features/workspaces/services/workspace-service"
import { Button } from "@/shared/ui/base/button"

type WorkspaceEntitlementGateProps = {
  entitlement: WorkspaceEntitlement
  isOrganizationAdmin: boolean
}

/**
 * Remplace le parcours de creation quand l'organisation n'a pas le droit
 * d'ouvrir un espace : pas d'abonnement en cours, paiement en retard ou
 * quota d'evaluations atteint. Les espaces existants restent ouverts.
 */
export function WorkspaceEntitlementGate({
  entitlement,
  isOrganizationAdmin,
}: WorkspaceEntitlementGateProps) {
  const { t } = useTranslation()
  const reason = entitlement.reason ?? "SUBSCRIPTION_REQUIRED"
  const canManageBilling = isOrganizationAdmin && BILLING_PAGE_ENABLED

  return (
    <section className="mx-auto w-full max-w-lg rounded-xl border border-border p-8 text-center">
      <div className="mx-auto flex size-10 items-center justify-center rounded-xl border border-border">
        <LockKeyhole aria-hidden="true" className="size-5" />
      </div>
      <h1 className="mt-6 text-xl font-semibold tracking-tight">
        {t(`workspaces.entitlement.${reason}.title`)}
      </h1>
      <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
        {t(`workspaces.entitlement.${reason}.description`, {
          used: entitlement.evaluationsUsed ?? 0,
          included: entitlement.evaluationsIncluded ?? 0,
        })}
      </p>
      {canManageBilling ? (
        <Button asChild className="mt-8" size="lg">
          <Link to="/billing">
            <CreditCard />
            {t(`workspaces.entitlement.${reason}.action`)}
          </Link>
        </Button>
      ) : (
        <p className="mt-6 text-[13px] text-muted-foreground">
          {isOrganizationAdmin
            ? t("workspaces.entitlement.contactSales")
            : t("workspaces.entitlement.contactAdmin")}
        </p>
      )}
    </section>
  )
}
