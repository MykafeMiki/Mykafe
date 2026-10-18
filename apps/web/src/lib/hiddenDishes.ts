// Piatti nascosti dal menu perche' contengono un ingrediente con "hideDishes" attivo:
// quelli che lo hanno tra le voci della descrizione italiana, ricontrollati a ogni
// lettura con la regola delle voci intere (nascondendo "Pomodoro" restano i
// piatti con "Pomodorini ciliegia"). Non contano le spunte degli ingredienti
// nella scheda piatto, rimaste indietro rispetto alle descrizioni, ne' la
// tabella IngredientHiddenItem pre-calcolata dall'edge function con la regola
// vecchia.

import { descriptionMentions, type IngredientNames } from '@/lib/menuDescription'

// Select da usare per leggere gli ingredienti che nascondono piatti.
export const HIDING_INGREDIENTS_SELECT = 'id, name, nameEn, nameFr, nameEs, nameHe'

export function buildHiddenItemIds(
  rows: IngredientNames[] | null | undefined,
  items: { id: string; description?: string | null }[]
): Set<string> {
  const hidden = new Set<string>()
  for (const row of rows || []) {
    for (const item of items) {
      if (descriptionMentions(item, row)) hidden.add(item.id)
    }
  }
  return hidden
}
