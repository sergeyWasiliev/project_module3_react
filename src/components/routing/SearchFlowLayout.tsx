/**
 * Обёртка маршрутов после поиска. Без «сессии поиска» в Redux — редирект на Home.
 */
import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '../../store/hook.ts'
import { hasSearchSession } from '../../utils/hasSearchSession.ts'

export default function SearchFlowLayout() {
  const sessionReady = useAppSelector(hasSearchSession)

  if (!sessionReady) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}