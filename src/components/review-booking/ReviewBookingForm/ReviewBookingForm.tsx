/**
 * Форма review: пассажиры, еда, чек и переход на оплату.
 */
import { type FormEvent, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import BoardingDetailsCard from '../BoardingDetailsCard/BoardingDetailsCard.tsx'
import PassengerContactCard from '../PassengerContactCard/PassengerContactCard.tsx'
import MealAddOnsContainer from '../MealAddOnsContainer/MealAddOnsContainer.tsx'
import OffersBillContainer from '../OffersBillContainer/OffersBillContainer.tsx'
import BookingPolicyLinks from '../../shared/BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildBillDetails } from '../buildBillDetails.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import {
  setExtraBaggageAdded,
  setPaymentAllowed,
  setPromoCode,
  toggleMealId,
  updatePassengerField,
} from '../../../store/slices/bookingDraftSlice.ts'
import type { Train, TrainClass } from '../../../types/trainsTypes.ts'
import s from './ReviewBookingForm.module.css'

export interface ReviewBookingFormProps {
  train: Train
  travelClass: TrainClass
}

export default function ReviewBookingForm({
  train,
  travelClass,
}: ReviewBookingFormProps) {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const bookingDraft = useAppSelector((state) => state.bookingDraft)
  const passengerCount = useAppSelector((state) => state.searchForm.passengers)

  const toggleMeal = useCallback(
    (id: string) => {
      dispatch(toggleMealId(id))
    },
    [],
  )

  const toggleExtraBaggage = useCallback(() => {
    dispatch(setExtraBaggageAdded(!bookingDraft.extraBaggageAdded))
  }, [bookingDraft.extraBaggageAdded])

  const handleCancel = useCallback(() => {
    navigate('/search-results')
  }, [navigate])

  const bill = useMemo(
    () =>
      buildBillDetails({
        baseFare: travelClass.price,
        passengerCount,
        addedMealIds: bookingDraft.addedMealIds,
        extraBaggageAdded: bookingDraft.extraBaggageAdded,
        promoCode: bookingDraft.promoCode,
      }),
    [
      travelClass.price,
      passengerCount,
      bookingDraft.addedMealIds,
      bookingDraft.extraBaggageAdded,
      bookingDraft.promoCode,
    ],
  )

  // Разрешаем payment и переходим на оплату
  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      dispatch(setPaymentAllowed(true))
      navigate('/payment')
    },
    [navigate],
  )

  return (
    <form className={s.form} onSubmit={handleSubmit}>
      <BoardingDetailsCard train={train} travelClass={travelClass} />
      {bookingDraft.passengers.map((values, index) => (
        <PassengerContactCard
          key={index}
          passengerIndex={index}
          values={values}
          onFieldChange={(field, value) =>
            dispatch(
              updatePassengerField({ passengerIndex: index, field, value }),
            )
          }
        />
      ))}
      <MealAddOnsContainer
        addedIds={bookingDraft.addedMealIds}
        onToggleMeal={toggleMeal}
      />
      <OffersBillContainer
        bill={bill}
        extraBaggageAdded={bookingDraft.extraBaggageAdded}
        onExtraBaggageToggle={toggleExtraBaggage}
        promoCode={bookingDraft.promoCode}
        onPromoCodeChange={(value) => dispatch(setPromoCode(value))}
        onCancel={handleCancel}
      />
      <BookingPolicyLinks />
    </form>
  )
}