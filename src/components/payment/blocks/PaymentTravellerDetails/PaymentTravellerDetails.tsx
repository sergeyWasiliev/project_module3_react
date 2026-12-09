/**
 * Список пассажиров и допов на оплате. Только показ, поля не редактируются.
 */
import type {
  PaymentExtraServiceRow,
  PaymentTravellerRow,
} from '../../buildPaymentTicketSummary.ts'
import s from './PaymentTravellerDetails.module.css'

export interface PaymentTravellerDetailsProps {
  travellers: PaymentTravellerRow[]
  extraServices: PaymentExtraServiceRow[]
}

export default function PaymentTravellerDetails({
  travellers,
  extraServices,
}: PaymentTravellerDetailsProps) {
  return (
    <section className={s.section} aria-label="Traveller details">
      <h2 className={s.title}>Traveller Details</h2>

      <ul className={s.list}>
        {travellers.map((traveller, index) => (
          <li key={`${traveller.name}-${index}`} className={s.row}>
            <span className={s.label}>{traveller.name}</span>
            {traveller.ageLabel ? (
              <span className={s.value}>{traveller.ageLabel}</span>
            ) : null}
          </li>
        ))}
        {extraServices.map((service) => (
          <li key={service.label} className={s.row}>
            <span className={s.label}>{service.label}</span>
            <span className={s.value}>{service.quantity}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}