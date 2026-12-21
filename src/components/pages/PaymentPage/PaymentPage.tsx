/**
 * Оболочка /payment. Логика оплаты и проверка paymentAllowed — в PaymentPageContent.
 */
import PaymentPageContent from '../../payment/PaymentPageContent/PaymentPageContent.tsx'
import s from './PaymentPage.module.css'

export default function PaymentPage() {
  return (
    <main className={s.page} data-node-id="2232-2053">
      <PaymentPageContent />
    </main>
  )
}