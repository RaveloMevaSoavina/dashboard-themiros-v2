import { useQuery, useQueryClient } from "@tanstack/react-query"
import { AlertTriangle } from "lucide-react"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"

import { LaunchAnalysisButton } from "@/features/evaluations/components/launch-analysis-button"
import { isEvaluationDemo } from "@/features/evaluations/services/evaluation-demo"
import { getAnalysisOutdated } from "@/features/evaluations/services/evaluation-service"
import { useWorkspaces } from "@/features/workspaces/model/workspace-provider"

export const analysisOutdatedQueryKey = (workspaceId: string) =>
  ["evaluation", workspaceId, "analysis-outdated"] as const

/* Les documents changent aussi en arriere-plan (traitement, qualification). */
const REFRESH_INTERVAL = 30_000

/**
 * Bandeau en tête de chaque écran de l'espace : le corpus ou un paramètre
 * (cadre, fiche de l'espace) a changé depuis la dernière analyse, les
 * résultats affichés ne le reflètent pas. Disparaît dès qu'une analyse est
 * relancée (le lancement et la fin d'un run invalident
 * ["evaluation", workspaceId]).
 */
export function AnalysisOutdatedBanner() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { activeWorkspace } = useWorkspaces()
  const workspaceId = activeWorkspace?.id ?? ""
  const outdated = useQuery({
    queryKey: analysisOutdatedQueryKey(workspaceId),
    queryFn: () => getAnalysisOutdated(workspaceId),
    enabled: Boolean(workspaceId) && !isEvaluationDemo,
    refetchInterval: REFRESH_INTERVAL,
  })

  // Toute action sur le corpus (import, suppression, décision) invalide
  // ["corpus", workspaceId] : le bandeau suit sans attendre l'intervalle.
  useEffect(() => {
    if (!workspaceId) return
    return queryClient.getQueryCache().subscribe((event) => {
      if (
        event.type === "updated" &&
        event.action.type === "invalidate" &&
        event.query.queryKey[0] === "corpus" &&
        event.query.queryKey[1] === workspaceId
      ) {
        void queryClient.invalidateQueries({
          queryKey: analysisOutdatedQueryKey(workspaceId),
        })
      }
    })
  }, [queryClient, workspaceId])

  const { corpus = false, parameters = false } = outdated.data ?? {}
  if (!workspaceId || !(corpus || parameters)) return null

  const cause = corpus && parameters ? "both" : corpus ? "corpus" : "parameters"

  return (
    <div
      className="flex flex-wrap items-center gap-3 border-b border-amber-400/60 bg-amber-300/20 px-4 py-2.5 text-[13px] text-amber-950 sm:px-6 dark:text-amber-100"
      role="alert"
    >
      <AlertTriangle className="size-4 shrink-0" />
      <p className="min-w-0 flex-1 leading-5">
        <span className="font-semibold">
          {t(`evaluation.run.outdated.${cause}`)}
        </span>{" "}
        {t("evaluation.run.outdated.description")}
      </p>
      <LaunchAnalysisButton
        className="h-8 shrink-0"
        label={t("evaluation.run.relaunch")}
        variant="outline"
        workspaceId={workspaceId}
      />
    </div>
  )
}
