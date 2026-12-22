/**
 * hasSearchSession проверяет выбраны ли города и даты,
 * если есть незаполненные navigate — на главную.
 */
import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '../../store/hook.ts'
import { hasSearchSession } from '../../utils/hasSearchSession.ts'

export default function SearchFlowLayout() {
  const sessionReady = useAppSelector(hasSearchSession)

  // Нет городов или даты туда — дальше по воронке нельзя
  if (!sessionReady) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}