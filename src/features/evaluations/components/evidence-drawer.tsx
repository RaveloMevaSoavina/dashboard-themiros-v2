import { ChevronLeft, ChevronRight, FileWarning } from "lucide-react"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  type CitationSources,
  Interpretation,
  useCitationSources,
} from "@/features/evaluations/components/cited-text"
import {
  EvidenceDocumentPanel,
  useDrawerDocument,
} from "@/features/evaluations/components/evidence-document-dialog"
import { EvidenceReading } from "@/features/evaluations/components/evidence-reading"
import type { Evidence, Span } from "@/features/evaluations/model/types"
import { Badge } from "@/shared/ui/base/badge"
import { Button } from "@/shared/ui/base/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/base/sheet"

export function EvidenceDrawer({
  open,
  evidences,
  interpretationExpected = false,
  onOpenChange,
}: {
  open: boolean
  evidences: Evidence[]
  /** L'IA a lu les segments du run : une interpretation est attendue. */
  interpretationExpected?: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (open) setIndex(0)
  }, [open])
  const evidence = evidences[index]
  // Le document affiche a gauche suit la preuve courante.
  const viewer = useDrawerDocument(evidence ?? null, `${open}:${index}`)
  function go(step: number) {
    setIndex(
      (current) => (current + step + evidences.length) % evidences.length
    )
  }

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
            <SheetTitle>{t("evaluation.evidence.title")}</SheetTitle>
            <SheetDescription>
              {evidence
                ? [
                    evidences.length > 1
                      ? t("evaluation.evidence.position", {
                          current: index + 1,
                          total: evidences.length,
                        })
                      : null,
                    evidence.documentName,
                    evidence.page
                      ? `${t("evaluation.evidence.page")} ${evidence.page}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")
                : t("evaluation.evidence.unavailable")}
            </SheetDescription>
          </SheetHeader>
          {!evidence ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <FileWarning className="size-7 text-muted-foreground" />
              <p className="mt-4 text-sm font-semibold">
                {t("evaluation.evidence.unavailable")}
              </p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <EvidenceContext
                evidence={evidence}
                interpretationExpected={interpretationExpected}
                onOpen={(cited, spans) => viewer.show(cited, spans)}
              />
              <div className="pt-5">
                <EvidenceReading
                  evidence={evidence}
                  interpretationExpected={interpretationExpected}
                  key={evidence.id}
                  onOpen={(spans) => viewer.show(evidence, spans)}
                />
              </div>
            </div>
          )}
          {evidences.length > 1 ? (
            <SheetFooter className="border-t border-border">
              <div className="grid grid-cols-2 gap-2">
                <Button onClick={() => go(-1)} variant="outline">
                  <ChevronLeft /> {t("evaluation.evidence.previous")}
                </Button>
                <Button onClick={() => go(1)} variant="outline">
                  {t("evaluation.evidence.next")} <ChevronRight />
                </Button>
              </div>
            </SheetFooter>
          ) : null}
        </div>
        {viewer.dialog}
      </SheetContent>
    </Sheet>
  )
}

const LABEL =
  "text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"

/**
 * Ce que la preuve vient etayer : le critere, la sous-question et sa
 * reponse (couche B), ou le pilier et la variable (couche A). Les sources
 * de la reponse s'ouvrent dans le document, a cote du drawer.
 */
function EvidenceContext({
  evidence,
  interpretationExpected,
  onOpen,
}: {
  evidence: Evidence
  interpretationExpected: boolean
  onOpen: (evidence: Evidence, spans: Span[]) => void
}) {
  const { t, i18n } = useTranslation()
  const answer = evidence.answer ?? null
  const cited = useCitationSources(
    [answer?.interpretationCitations],
    i18n.resolvedLanguage ?? "fr"
  )
  const sources: CitationSources = {
    evidence: cited.sources.evidence,
    open: (citation) => {
      const source = cited.sources.evidence(citation.evidenceId)
      if (source) onOpen(source, citation.spans)
    },
  }
  const subject = evidence.criterionName
    ? {
        label: t("evaluation.evidence.criterion"),
        name: evidence.criterionName,
      }
    : evidence.pillarName
      ? { label: t("evaluation.evidence.pillar"), name: evidence.pillarName }
      : null
  const variable = answer
    ? null
    : (evidence.variableLabel ?? evidence.variableCode)
  if (!subject && !answer && !variable) return null

  return (
    <div className="flex flex-col gap-4 border-b border-border pb-5">
      {subject ? (
        <div>
          <p className={LABEL}>{subject.label}</p>
          <p className="mt-1 text-[14px] font-medium">{subject.name}</p>
        </div>
      ) : null}
      {answer ? (
        <>
          <div>
            <p className={LABEL}>{t("evaluation.evidence.question")}</p>
            <p className="mt-1 text-[14px] leading-6">{answer.question}</p>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className={LABEL}>{t("evaluation.evidence.answer")}</p>
              <Badge variant="outline">
                {t(`evaluation.answerStatus.${answer.status}`)}
              </Badge>
            </div>
            <Interpretation
              citations={answer.interpretationCitations}
              className="mt-2 text-[14px] leading-7"
              expected={interpretationExpected}
              sources={sources}
              text={answer.interpretation}
            />
          </div>
        </>
      ) : variable ? (
        <div>
          <p className={LABEL}>{t("evaluation.evidence.variable")}</p>
          <p className="mt-1 text-[14px] leading-6">{variable}</p>
        </div>
      ) : null}
    </div>
  )
}
