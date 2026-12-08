import { type FormEvent, useCallback, useEffect, useMemo } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import PaymentConfirmHeading from '../PaymentConfirmHeading/PaymentConfirmHeading.tsx'
import PaymentTicketBlock from '../blocks/PaymentTicketBlock/PaymentTicketBlock.tsx'
import PaymentOffersBillBlock from '../blocks/PaymentOffersBillBlock/PaymentOffersBillBlock.tsx'
import PaymentMethodBlock from '../blocks/PaymentMethodBlock/PaymentMethodBlock.tsx'
import BookingPolicyLinks from '../../review-booking/BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildBillDetails } from '../../review-booking/billing/buildBillDetails.ts'
import { buildPaymentTicketSummary } from '../buildPaymentTicketSummary.ts'
import { readPaymentRouteState } from '../paymentRouteState.ts'
import {
  paymentBookingKey,
  resolvePaymentCheckout,
  resolvePaymentPassengers,
} from '../resolvePaymentCheckout.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import {
  ensureBookingDraft,
  setExtraBaggageAdded,
  setPromoCode,
} from '../../../store/slices/bookingDraftSlice.ts'
import s from './PaymentPageContent.module.css'

export default function PaymentPageContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const paymentRoute = useMemo(
    () => readPaymentRouteState(location.state),
    [location.state],
  )
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)
  const bookingDraft = useAppSelector((state) => state.bookingDraft)
  const passengerCount = useAppSelector((state) => state.searchForm.passengers)
  const routePassengerCount = paymentRoute?.passengers.length ?? 0

  const booking = paymentRoute
    ? findTrainAndTravelClass(
        trains,
        paymentRoute.trainId,
        paymentRoute.classCode,
      )
    : undefined

  const bookingKey = paymentRoute ? paymentBookingKey(paymentRoute) : ''

  useEffect(() => {
    if (!paymentRoute) {
      return
    }
    dispatch(
      ensureBookingDraft({
        bookingKey,
        passengerCount: Math.max(passengerCount, routePassengerCount, 1),
      }),
    )
  }, [dispatch, bookingKey, passengerCount, routePassengerCount])

  const checkout = useMemo(() => {
    if (!paymentRoute) {
      return undefined
    }
    return resolvePaymentCheckout(paymentRoute, bookingDraft)
  }, [paymentRoute, bookingDraft])

  const bill = useMemo(() => {
    if (!booking || !checkout) {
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
    if (!checkout) {
      return
    }
    dispatch(setExtraBaggageAdded(!checkout.extraBaggageAdded))
  }, [checkout, dispatch])

  const handlePromoCodeChange = useCallback(
    (value: string) => {
      dispatch(setPromoCode(value))
    },
    [dispatch],
  )

  const handleCancel = useCallback(() => {
    if (!paymentRoute) {
      return
    }
    navigate(
      `/review-booking/${paymentRoute.trainId}/${paymentRoute.classCode}`,
    )
  }, [navigate, paymentRoute])

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      navigate('/success')
    },
    [navigate],
  )

  if (paymentRoute === undefined || !booking || !checkout || !bill) {
    return <Navigate to="/search-results" replace />
  }

  const passengers = resolvePaymentPassengers(paymentRoute, bookingDraft)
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