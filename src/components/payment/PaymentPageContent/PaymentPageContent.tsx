import { Navigate, useLocation } from 'react-router-dom'
import PaymentConfirmHeading from '../PaymentConfirmHeading/PaymentConfirmHeading.tsx'
import PaymentTicketBlock from '../blocks/PaymentTicketBlock/PaymentTicketBlock.tsx'
import PaymentOffersBillBlock from '../blocks/PaymentOffersBillBlock/PaymentOffersBillBlock.tsx'
import PaymentMethodBlock from '../blocks/PaymentMethodBlock/PaymentMethodBlock.tsx'
import BookingPolicyLinks from '../../review-booking/BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildPaymentTicketSummary } from '../buildPaymentTicketSummary.ts'
import { readPaymentRouteState } from '../paymentRouteState.ts'
import { useAppSelector } from '../../../store/hook.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import s from './PaymentPageContent.module.css'

export default function PaymentPageContent() {
  const location = useLocation()
  const paymentRoute = readPaymentRouteState(location.state)
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)

  if (paymentRoute === undefined) {
    return <Navigate to="/search-results" replace />
  }

  const booking = findTrainAndTravelClass(
    trains,
    paymentRoute.trainId,
    paymentRoute.classCode,
  )

  if (!booking) {
    return <Navigate to="/search-results" replace />
  }

  const ticketSummary = buildPaymentTicketSummary(paymentRoute)

  return (
    <div className={s.page_frame} aria-label="Payment">
      <PaymentConfirmHeading total={paymentRoute.totalCharge} />
      <div className={s.blocks}>
        <PaymentTicketBlock
          train={booking.train}
          travelClass={booking.travelClass}
          summary={ticketSummary}
        />
        <PaymentOffersBillBlock />
        <PaymentMethodBlock />
        <BookingPolicyLinks />
      </div>
    </div>
  )
}