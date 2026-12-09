/**
 * Строка «билет уйдёт на email». Родитель рисует её, только если email заполнен.
 */
import s from './PaymentETicketDelivery.module.css'

export interface PaymentETicketDeliveryProps {
  email: string
}

export default function PaymentETicketDelivery({
  email,
}: PaymentETicketDeliveryProps) {
  return (
    <p className={s.row}>
      <span className={s.label}>E-Tickets will be sent to:</span>
      <span className={s.email}>{email}</span>
    </p>
  )
}