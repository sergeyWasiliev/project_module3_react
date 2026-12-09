/**
 * Страница успешной оплаты: подтверждение и детали билета.
 */
import SuccessPageContent from '../../success/SuccessPageContent/SuccessPageContent.tsx'
import s from './SuccessPage.module.css'

export default function SuccessPage() {
  return (
    <main className={s.page}>
      <div className={s.content}>
        <SuccessPageContent />
      </div>
    </main>
  )
}