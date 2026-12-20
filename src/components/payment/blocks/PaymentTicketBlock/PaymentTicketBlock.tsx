/**
 * Общая карточка билета на оплате: посадка + пассажиры + email.
 * Склеивает три части в один article.
 */
import BoardingDetailsCard from '../../../review-booking/BoardingDetailsCard/BoardingDetailsCard.tsx'
import PaymentTravellerDetails from '../PaymentTravellerDetails/PaymentTravellerDetails.tsx'
import type { PaymentTicketSummary } from '../../buildPaymentTicketSummary.ts'
import type { Train, TrainClass } from '../../../../types/trainsTypes.ts'
import s from './PaymentTicketBlock.module.css'

export interface PaymentTicketBlockProps {
  train: Train
  travelClass: TrainClass
  summary: PaymentTicketSummary
}

export default function PaymentTicketBlock({
  train,
  travelClass,
  summary,
}: PaymentTicketBlockProps) {
  return (
    <article className={s.ticket} aria-label="Booking summary">
      <BoardingDetailsCard train={train} travelClass={travelClass} embedded />
      <PaymentTravellerDetails
        travellers={summary.travellers}
        extraServices={summary.extraServices}
      />
      {summary.ticketEmail ? (
        <p className={s.email_row}>
          <span className={s.email_label}>E-Tickets will be sent to:</span>
          <span className={s.email_value}>{summary.ticketEmail}</span>
        </p>
      ) : null}
    </article>
  )
}