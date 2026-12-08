import PaymentPageContent from '../../payment/PaymentPageContent/PaymentPageContent.tsx'
import s from './PaymentPage.module.css'

export default function PaymentPage() {
  return (
    <main className={s.page}>
      <PaymentPageContent />
    </main>
  )
}