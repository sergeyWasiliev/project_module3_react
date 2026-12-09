/**
 * Контент страницы оплаты: билет, чек, способ оплаты.
 * Данные из bookingDraft; доступ только при paymentAllowed после Continue на review.
 */
import { type FormEvent, useCallback, useEffect, useMemo } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import PaymentConfirmHeading from '../PaymentConfirmHeading/PaymentConfirmHeading.tsx'
import PaymentTicketBlock from '../blocks/PaymentTicketBlock/PaymentTicketBlock.tsx'
import PaymentOffersBillBlock from '../blocks/PaymentOffersBillBlock/PaymentOffersBillBlock.tsx'
import PaymentMethodBlock from '../blocks/PaymentMethodBlock/PaymentMethodBlock.tsx'
import BookingPolicyLinks from '../../review-booking/BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildBillDetails } from '../../review-booking/billing/buildBillDetails.ts'
import { buildPaymentTicketSummary } from '../buildPaymentTicketSummary.ts'
import type { PaymentPassengerSnapshot } from '../paymentTypes.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import { parseBookingKey } from '../../../utils/bookingKey.ts'
import {
  ensureBookingDraft,
  setExtraBaggageAdded,
  setPromoCode,
} from '../../../store/slices/bookingDraftSlice.ts'
import s from './PaymentPageContent.module.css'

export default function PaymentPageContent() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)
  const bookingDraft = useAppSelector((state) => state.bookingDraft)
  const passengerCount = useAppSelector((state) => state.searchForm.passengers)

  const parsed = useMemo(
    () =>
      bookingDraft.bookingKey
        ? parseBookingKey(bookingDraft.bookingKey)
        : undefined,
    [bookingDraft.bookingKey],
  )

  const booking = parsed
    ? findTrainAndTravelClass(trains, parsed.trainId, parsed.classCode)
    : undefined

  useEffect(() => {
    if (!bookingDraft.bookingKey) {
      return
    }
    dispatch(
      ensureBookingDraft({
        bookingKey: bookingDraft.bookingKey,
        passengerCount: Math.max(passengerCount, 1),
      }),
    )
  }, [dispatch, bookingDraft.bookingKey, passengerCount])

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

  const handleExtraBaggageToggle = useCallback(() => {
    dispatch(setExtraBaggageAdded(!bookingDraft.extraBaggageAdded))
  }, [bookingDraft.extraBaggageAdded, dispatch])

  const handlePromoCodeChange = useCallback(
    (value: string) => {
      dispatch(setPromoCode(value))
    },
    [dispatch],
  )

  const handleCancel = useCallback(() => {
    if (!parsed) {
      return
    }
    navigate(`/review-booking/${parsed.trainId}/${parsed.classCode}`)
  }, [navigate, parsed])

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      navigate('/success')
    },
    [navigate],
  )

  if (!parsed || !booking || !bill) {
    return <Navigate to="/" replace />
  }

  if (!bookingDraft.paymentAllowed) {
    return (
      <Navigate
        to={`/review-booking/${parsed.trainId}/${parsed.classCode}`}
        replace
      />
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
      <PaymentConfirmHeading total={bill.total} />
      <div className={s.blocks}>
        <PaymentTicketBlock
          train={booking.train}
          travelClass={booking.travelClass}
          summary={ticketSummary}
        />
        <PaymentOffersBillBlock
          bill={bill}
          extraBaggageAdded={checkout.extraBaggageAdded}
          promoCode={checkout.promoCode}
          onExtraBaggageToggle={handleExtraBaggageToggle}
          onPromoCodeChange={handlePromoCodeChange}
        />
        <PaymentMethodBlock onCancel={handleCancel} />
        <BookingPolicyLinks />
      </div>
    </form>
  )
}