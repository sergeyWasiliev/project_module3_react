/**
 * Заполнены ли станции и дата отправления в форме поиска.
 */
import type { RootState } from '../store/store.ts'

export function hasSearchSession(state: RootState): boolean {
  const { from, to, departureDate } = state.searchForm
  return from.length > 0 && to.length > 0 && departureDate !== null
}