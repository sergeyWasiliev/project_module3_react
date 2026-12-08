import { type FormEvent, useCallback, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import BoardingDetailsCard from '../BoardingDetailsCard/BoardingDetailsCard.tsx'
import PassengerContactCard from '../PassengerContactCard/PassengerContactCard.tsx'
import MealAddOnsContainer from '../meal-add-ons/MealAddOnsContainer/MealAddOnsContainer.tsx'
import OffersBillContainer from '../offers-and-bill/OffersBillContainer/OffersBillContainer.tsx'
import BookingPolicyLinks from '../BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildBillDetails } from '../billing/buildBillDetails.ts'
import { createEmptyPassengerContact } from '../../../types/passengerContactTypes.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import {
  ensureBookingDraft,
  setExtraBaggageAdded,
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
  const passengerCount = useAppSelector((state) => state.searchForm.passengers)
  const bookingDraft = useAppSelector((state) => state.bookingDraft)

  const bookingKey = `${train.id}-${travelClass.type}`

  useEffect(() => {
    dispatch(ensureBookingDraft({ bookingKey, passengerCount }))
  }, [dispatch, bookingKey, passengerCount])

  const addedMealIds = useMemo(
    () => new Set(bookingDraft.addedMealIds),
    [bookingDraft.addedMealIds],
  )

  const toggleMeal = useCallback(
    (id: string) => {
      dispatch(toggleMealId(id))
    },
    [dispatch],
  )

  const toggleExtraBaggage = useCallback(() => {
    dispatch(setExtraBaggageAdded(!bookingDraft.extraBaggageAdded))
  }, [dispatch, bookingDraft.extraBaggageAdded])

  const handleCancel = useCallback(() => {
    navigate('/search-results')
  }, [navigate])

  const bill = useMemo(
    () =>
      buildBillDetails({
        baseFare: travelClass.price,
        addedMealIds,
        extraBaggageAdded: bookingDraft.extraBaggageAdded,
        promoCode: bookingDraft.promoCode,
      }),
    [
      travelClass.price,
      addedMealIds,
      bookingDraft.extraBaggageAdded,
      bookingDraft.promoCode,
    ],
  )

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const passengers = bookingDraft.passengers.map(
        ({ fullName, email, dateOfBirth }) => ({
          fullName,
          email,
          dateOfBirth,
        }),
      )

      navigate('/payment', {
        state: {
          totalCharge: bill.total,
          trainId: train.id,
          classCode: travelClass.type,
          passengers,
          extraBaggageAdded: bookingDraft.extraBaggageAdded,
          addedMealIds: [...bookingDraft.addedMealIds],
          promoCode: bookingDraft.promoCode,
        },
      })
    },
    [
      navigate,
      bill.total,
      train.id,
      travelClass.type,
      bookingDraft.passengers,
      bookingDraft.extraBaggageAdded,
      bookingDraft.addedMealIds,
      bookingDraft.promoCode,
    ],
  )

  return (
    <form className={s.form} onSubmit={handleSubmit} noValidate>
      <BoardingDetailsCard train={train} travelClass={travelClass} />
      {Array.from({ length: passengerCount }, (_, index) => {
        const passengerIndex = index + 1
        const values =
          bookingDraft.passengers[index] ?? createEmptyPassengerContact()

        return (
          <PassengerContactCard
            key={passengerIndex}
            passengerIndex={passengerIndex}
            values={values}
            onFieldChange={(field, value) =>
              dispatch(
                updatePassengerField({ passengerIndex, field, value }),
              )
            }
          />
        )
      })}
      <MealAddOnsContainer addedIds={addedMealIds} onToggleMeal={toggleMeal} />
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