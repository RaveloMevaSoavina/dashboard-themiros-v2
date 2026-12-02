import { useTranslation } from "react-i18next"

import {
  type CitationSources,
  Interpretation,
} from "@/features/evaluations/components/cited-text"
import type { Evidence, Span } from "@/features/evaluations/model/types"
import { cn } from "@/shared/lib/utils"

/**
 * Lecture d'une preuve : ce que le segment etablit sur le projet
 * (interpretation de l'IA, en paragraphe). L'extrait brut n'est jamais
 * affiche : les marqueurs de l'interpretation (« [Source 1] ») ouvrent le
 * document a la phrase qui la fonde, surlignee (`onOpen`). Sans
 * interpretation : « Interpretation indisponible » si le run en attendait
 * une (`interpretationExpected`), sinon rien ; le document reste accessible
 * depuis la carte.
 */
export function EvidenceReading({
  evidence,
  size = "base",
  interpretationExpected = false,
  onOpen,
}: {
  evidence: Evidence
  size?: "base" | "sm"
  /** L'IA a lu les segments de ce run : une interpretation est attendue. */
  interpretationExpected?: boolean
  /** Ouvre le document de la preuve, ces phrases surlignees. */
  onOpen?: (spans: Span[]) => void
}) {
  const { t } = useTranslation()
  // Les sources d'une interpretation sont des phrases de la preuve elle-meme.
  const sources: CitationSources = {
    evidence: (id) => (id === evidence.id && onOpen ? evidence : undefined),
    open: (citation) => onOpen?.(citation.spans),
  }

  if (!evidence.interpretation?.trim())
    return (
      <Interpretation
        citations={undefined}
        expected={interpretationExpected}
        sources={sources}
        text={null}
      />
    )

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
        {t("evaluation.evidence.interpretation")}
      </p>
      <Interpretation
        citations={evidence.interpretationCitations}
        className={cn(
          "mt-2",
          size === "sm" ? "text-[13px] leading-6" : "text-[14px] leading-7"
        )}
        sources={sources}
        text={evidence.interpretation}
      />
    </div>
  )
}
