/**
 * Контент Success: иллюстрация, билет, QR-код.
 * Данные из bookingDraft; доступ после оплаты (paymentAllowed).
 */
import { useMemo } from 'react'
import { Navigate } from 'react-router-dom'
import BookingPolicyLinks from '../../shared/BookingPolicyLinks/BookingPolicyLinks.tsx'
import SuccessBarcodeBlock from '../SuccessBarcodeBlock/SuccessBarcodeBlock.tsx'
import SuccessTicketCard from '../SuccessTicketCard/SuccessTicketCard.tsx'
import { buildPaymentTicketSummary } from '../../payment/buildPaymentTicketSummary.ts'
import type { PaymentPassengerSnapshot } from '../../payment/paymentTypes.ts'
import { useAppSelector } from '../../../store/hook.ts'
import { buildBillDetails } from '../../review-booking/billing/buildBillDetails.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import successIllustration from '../../../media/success.png'
import s from './SuccessPageContent.module.css'

export default function SuccessPageContent() {
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)
  const bookingDraft = useAppSelector((state) => state.bookingDraft)
  const { trainId, classCode } = bookingDraft

  const booking = useMemo(() => {
    if (trainId === null || classCode === null) {
      return undefined
    }
    return findTrainAndTravelClass(trains, trainId, classCode)
  }, [trains, trainId, classCode])

  const checkout = useMemo(
    () => ({
      addedMealIds: bookingDraft.addedMealIds,
      extraBaggageAdded: bookingDraft.extraBaggageAdded,
      promoCode: bookingDraft.promoCode,
    }),
    [
      bookingDraft.addedMealIds,
      bookingDraft.extraBaggageAdded,
      bookingDraft.promoCode,
    ],
  )

  const bill = useMemo(() => {
    if (!booking) {
      return undefined
    }
    return buildBillDetails({
      baseFare: booking.travelClass.price,
      addedMealIds: new Set(checkout.addedMealIds),
      extraBaggageAdded: checkout.extraBaggageAdded,
      promoCode: checkout.promoCode,
    })
  }, [booking, checkout])

  if (trainId === null || classCode === null || !booking || !bill) {
    return <Navigate to="/" replace />
  }

  if (!bookingDraft.paymentAllowed) {
    return (
      <Navigate to={`/review-booking/${trainId}/${classCode}`} replace />
    )
  }

  const passengers: PaymentPassengerSnapshot[] = bookingDraft.passengers.map(
    ({ fullName, email, dateOfBirth }) => ({
      fullName,
      email,
      dateOfBirth,
    }),
  )
  const ticketSummary = buildPaymentTicketSummary(checkout, passengers)

  return (
    <div className={s.page_frame} data-node-id="271-1906">
      <section className={s.hero} aria-label="Booking confirmed" data-node-id="271-2004">
        <img
          className={s.hero_image}
          src={successIllustration}
          alt=""
          width={200}
          height={200}
        />
        <h1 className={s.hero_message}>
          Congratulations!
          <br />
          You have successfully booked tickets
        </h1>
      </section>

      <div className={s.blocks}>
        <div className={s.ticket_wrap} data-node-id="271-2031">
          <SuccessTicketCard
            train={booking.train}
            travelClass={booking.travelClass}
            summary={ticketSummary}
            totalFare={bill.total}
          />
        </div>

        <SuccessBarcodeBlock />
        <BookingPolicyLinks />
      </div>
    </div>
  )
}