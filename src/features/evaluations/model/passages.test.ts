import assert from "node:assert/strict"
import test from "node:test"
import { paragraphs, withoutMarkers } from "./passages.ts"

test("un paragraphe de l'IA se lit sans ses marqueurs de sources", () => {
  assert.equal(
    withoutMarkers("Le taux progresse ⟦1⟧, mais reste bas ⟦1,2⟧."),
    "Le taux progresse, mais reste bas."
  )
})

test("une interpretation garde ses paragraphes", () => {
  assert.deepEqual(paragraphs("Premier ⟦1⟧.\n\n  \nSecond ⟦2⟧.\nSuite."), [
    "Premier ⟦1⟧.",
    "Second ⟦2⟧.\nSuite.",
  ])
  assert.deepEqual(paragraphs("  "), [])
})
