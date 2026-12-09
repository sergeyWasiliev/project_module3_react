/**
 * Проверка «сессии поиска» в Redux для guard маршрутов после Home.
 */
import type { RootState } from '../store/store.ts'

// true, если города и дата туда заполнены; после F5 — false
export function hasSearchSession(state: RootState): boolean {
  const { from, to, departureDate } = state.searchForm
  return from.length > 0 && to.length > 0 && departureDate !== null
}