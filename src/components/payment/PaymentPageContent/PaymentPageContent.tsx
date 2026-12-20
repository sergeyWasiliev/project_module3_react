/**
 * Контент страницы оплаты: билет, чек, способ оплаты.
 * Данные из bookingDraft; доступ только при paymentAllowed после Continue на review.
 * Review смотрит URL, payment и success смотрят черновик.
 */
import { type FormEvent, useCallback, useMemo } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import PaymentTicketBlock from '../blocks/PaymentTicketBlock/PaymentTicketBlock.tsx'
import OffersBillContainer from '../../review-booking/offers-and-bill/OffersBillContainer/OffersBillContainer.tsx'
import PaymentMethodBlock from '../blocks/PaymentMethodBlock/PaymentMethodBlock.tsx'
import BookingPolicyLinks from '../../shared/BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildBillDetails } from '../../review-booking/billing/buildBillDetails.ts'
import { formatRupee } from '../../../utils/formatRupee.ts'
import { buildPaymentTicketSummary } from '../buildPaymentTicketSummary.ts'
import type { PaymentPassengerSnapshot } from '../paymentTypes.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import {
  setExtraBaggageAdded,
  setPromoCode,
} from '../../../store/slices/bookingDraftSlice.ts'
import s from './PaymentPageContent.module.css'

export default function PaymentPageContent() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  // Поезд — из статического списка. Заказ — из черновика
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
      addedMealIds: checkout.addedMealIds,
      extraBaggageAdded: checkout.extraBaggageAdded,
      promoCode: checkout.promoCode,
    })
  }, [booking, checkout])

  const handleExtraBaggageToggle = useCallback(() => {
    dispatch(setExtraBaggageAdded(!bookingDraft.extraBaggageAdded))
  }, [bookingDraft.extraBaggageAdded])

  const handlePromoCodeChange = useCallback(
    (value: string) => {
      dispatch(setPromoCode(value))
    },
    [],
  )

  const handleCancel = useCallback(() => {
    if (trainId === null || classCode === null) {
      return
    }
    navigate(`/review-booking/${trainId}/${classCode}`)
  }, [navigate, trainId, classCode])

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      navigate('/success')
    },
    [navigate],
  )

  if (trainId === null || classCode === null || !booking || !bill) {
    return <Navigate to="/" replace />
  }

  // Второй замок: /payment только после Continue на review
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
    <form className={s.page_frame} aria-label="Payment" onSubmit={handleSubmit} noValidate>
      <h1 className={s.heading}>
        Pay {formatRupee(bill.total)} to confirm booking
      </h1>
      <div className={s.blocks}>
        <PaymentTicketBlock
          train={booking.train}
          travelClass={booking.travelClass}
          summary={ticketSummary}
        />
        {/* На оплате тот же чек, что на review, но без кнопок Continue/Cancel */}
        <OffersBillContainer
          bill={bill}
          extraBaggageAdded={checkout.extraBaggageAdded}
          promoCode={checkout.promoCode}
          onExtraBaggageToggle={handleExtraBaggageToggle}
          onPromoCodeChange={handlePromoCodeChange}
          onCancel={() => undefined}
          showCheckoutActions={false}
        />
        <PaymentMethodBlock onCancel={handleCancel} />
        <BookingPolicyLinks />
      </div>
    </form>
  )
}