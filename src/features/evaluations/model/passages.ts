/** Marqueur de sources dans un texte redige par l'IA : « ⟦1,2⟧ ». */
export const CITATION_MARKER = /⟦(\d+(?:,\d+)*)⟧/g

/** Texte de l'IA sans ses marqueurs de sources (resume non cliquable). */
export function withoutMarkers(text: string): string {
  return text.replace(/[^\S\n]*⟦\d+(?:,\d+)*⟧/g, "")
}

/** Paragraphes d'un texte de l'IA, separes par une ligne vide. */
export function paragraphs(text: string): string[] {
  return text
    .split(/\n[^\S\n]*\n\s*/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}
