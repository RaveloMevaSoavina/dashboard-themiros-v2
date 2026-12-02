import { ExternalLink, FileText, FileWarning, RotateCcw } from "lucide-react"
import { useTranslation } from "react-i18next"

import {
  EvidenceDocumentPanel,
  useDrawerDocument,
} from "@/features/evaluations/components/evidence-document-dialog"
import { EvidenceReading } from "@/features/evaluations/components/evidence-reading"
import type { Evidence, LayerAScore } from "@/features/evaluations/model/types"
import { Button } from "@/shared/ui/base/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/base/sheet"
import { Skeleton } from "@/shared/ui/base/skeleton"

/** Toutes les preuves qui fondent la note d'un pilier, listees d'un bloc. */
export function PillarEvidenceDrawer({
  score,
  ...props
}: {
  /** Pilier dont on lit les preuves ; `null` ferme le drawer. */
  score: LayerAScore | null
  evidences: Evidence[]
  isLoading: boolean
  isError: boolean
  interpretationExpected?: boolean
  onRetry: () => void
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  return (
    <EvidenceListDrawer
      {...props}
      description={
        score
          ? t("evaluation.evidence.pillarSummary", {
              count: props.evidences.length,
              score: score.score === null ? "—" : Math.round(score.score),
              confidence: Math.round(score.confidence * 100),
            })
          : null
      }
      emptyLabel={t("evaluation.evidence.noneForScore")}
      open={Boolean(score)}
      title={score?.pillarName ?? ""}
    />
  )
}

/** Liste de preuves dans un drawer a droite (pilier ou critere). */
export function EvidenceListDrawer({
  open,
  title,
  description,
  emptyLabel,
  evidences,
  isLoading,
  isError,
  interpretationExpected = false,
  onRetry,
  onOpenChange,
}: {
  open: boolean
  title: string
  description: string | null
  emptyLabel: string
  evidences: Evidence[]
  isLoading: boolean
  isError: boolean
  /** L'IA a lu les segments du run : une interpretation est attendue. */
  interpretationExpected?: boolean
  onRetry: () => void
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  // A chaque ouverture, le document de la premiere preuve.
  const viewer = useDrawerDocument(evidences[0] ?? null, `${open}:${title}`)

  return (
    <Sheet onOpenChange={onOpenChange} open={open}>
      <SheetContent className="w-full gap-0 sm:max-w-xl! lg:w-full! lg:max-w-none! lg:flex-row lg:border-0! lg:bg-transparent lg:shadow-none">
        <EvidenceDocumentPanel
          evidence={viewer.evidence}
          onDismiss={() => onOpenChange(false)}
          spans={viewer.spans}
        />
        <div className="flex h-full w-full shrink-0 flex-col gap-4 bg-popover lg:w-xl lg:border-l lg:border-border lg:shadow-lg">
          <SheetHeader className="border-b border-border pr-12">
            <SheetTitle>{title}</SheetTitle>
            <SheetDescription>{description}</SheetDescription>
          </SheetHeader>

          {isLoading ? (
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              <Skeleton className="h-36 rounded-xl" />
              <Skeleton className="h-36 rounded-xl" />
              <Skeleton className="h-36 rounded-xl" />
            </div>
          ) : isError ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <FileWarning className="size-7 text-muted-foreground" />
              <p className="mt-4 text-sm font-semibold">
                {t("evaluation.evidence.loadError")}
              </p>
              <Button className="mt-4" onClick={onRetry} variant="outline">
                <RotateCcw /> {t("workspaces.error.retry")}
              </Button>
            </div>
          ) : evidences.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <FileWarning className="size-7 text-muted-foreground" />
              <p className="mt-4 text-sm font-semibold">{emptyLabel}</p>
            </div>
          ) : (
            <ol className="flex-1 space-y-3 overflow-y-auto p-5">
              {evidences.map((evidence, index) => (
                <li
                  className="rounded-xl border border-border p-4"
                  key={evidence.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2">
                      <FileText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium">
                          {evidence.documentName ??
                            t("evaluation.evidence.unavailable")}
                        </p>
                        <p className="mt-0.5 text-[12px] text-muted-foreground">
                          {[
                            evidence.page
                              ? `${t("evaluation.evidence.page")} ${evidence.page}`
                              : null,
                            evidence.section,
                            evidence.criterionName ??
                              evidence.variableLabel ??
                              evidence.variableCode,
                          ]
                            .filter(Boolean)
                            .join(" · ") || "—"}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                      {index + 1}/{evidences.length}
                    </span>
                  </div>
                  <div className="mt-3">
                    <EvidenceReading
                      evidence={evidence}
                      interpretationExpected={interpretationExpected}
                      onOpen={(spans) => viewer.show(evidence, spans)}
                      size="sm"
                    />
                  </div>
                  <Button
                    className="mt-3"
                    disabled={!evidence.storagePath}
                    onClick={() => viewer.show(evidence)}
                    size="sm"
                    variant="outline"
                  >
                    <ExternalLink /> {t("evaluation.evidence.openDocument")}
                  </Button>
                </li>
              ))}
            </ol>
          )}
        </div>
        {viewer.dialog}
      </SheetContent>
    </Sheet>
  )
}
