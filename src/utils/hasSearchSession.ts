import type { RootState } from '../store/store.ts'

/** True after the user submitted a search; cleared on full page reload (Redux reset). */
export function hasSearchSession(state: RootState): boolean {
  const { from, to, departureDate } = state.searchForm
  return from.length > 0 && to.length > 0 && departureDate !== null
}