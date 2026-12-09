/**
 * Карточка билета на Success: маршрут и пассажиры без фона payment-блока.
 */
import type { PaymentTicketSummary } from '../../payment/buildPaymentTicketSummary.ts'
import type { Train, TrainClass } from '../../../types/trainsTypes.ts'
import { formatRupee } from '../../../utils/formatRupee.ts'
import s from './SuccessTicketCard.module.css'

export interface SuccessTicketCardProps {
  train: Train
  travelClass: TrainClass
  summary: PaymentTicketSummary
  totalFare: number
}

export default function SuccessTicketCard({
  train,
  travelClass,
  summary,
  totalFare,
}: SuccessTicketCardProps) {
  const { id, name, departure, duration, arrival } = train
  const seatCoach = `Class ${travelClass.type} & ${travelClass.fareType} Quota`

  return (
    <article className={s.card} aria-label="Ticket details" data-node-id="271-2028">
      <div className={s.meta_row}>
        <p className={s.meta_text}>PNR No: 1234567890</p>
        <p className={`${s.meta_text} ${s.meta_text_end}`}>
          Transaction ID : 351511859256378
        </p>
      </div>

      <p className={s.train_name}>
        {id} - {name}
      </p>

      <div className={s.route_row}>
        <div className={s.station_block}>
          <p className={s.station_date}>{departure.date}</p>
          <p className={s.station_lines}>
            <span className={s.station_time}>{departure.time}</span>
            <br />
            {departure.station} - {departure.code}
          </p>
        </div>

        <p className={s.duration}>{duration}</p>

        <div className={`${s.station_block} ${s.station_block_end}`}>
          <p className={s.station_date}>{arrival.date}</p>
          <p className={s.station_lines}>
            <span className={s.station_time}>{arrival.time}</span>
            <br />
            {arrival.station} - {arrival.code}
          </p>
        </div>
      </div>

      <section className={s.traveller_section} aria-label="Traveller details">
        <h2 className={s.section_title}>Traveller Details</h2>

        {summary.travellers.map((traveller, index) => (
          <p key={`${traveller.name}-${index}`} className={s.traveller_name}>
            {traveller.name}
          </p>
        ))}

        <ul className={s.traveller_meta}>
          <li>Booking Status : Confirmed (CNF)</li>
          <li>Seat/Coach no. : {seatCoach}</li>
          {summary.extraServices.map((service) => (
            <li key={service.label}>
              {service.label}: {service.quantity}
            </li>
          ))}
        </ul>
      </section>

      {summary.ticketEmail ? (
        <p className={s.email_row}>
          <span className={s.email_label}>E-Tickets has been sent to:</span>
          <span className={s.email_value}>{summary.ticketEmail}</span>
        </p>
      ) : null}

      <p className={s.total_row}>
        <span className={s.total_label}>Total Fare</span>
        <span className={s.total_amount}>{formatRupee(totalFare)}</span>
      </p>
    </article>
  )
}