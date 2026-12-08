import { useCallback, useMemo, useState } from 'react'
import BoardingDetailsCard from '../BoardingDetailsCard/BoardingDetailsCard.tsx'
import PassengerContactCard from '../PassengerContactCard/PassengerContactCard.tsx'
import MealAddOnsContainer from '../meal-add-ons/MealAddOnsContainer/MealAddOnsContainer.tsx'
import OffersBillContainer from '../offers-and-bill/OffersBillContainer/OffersBillContainer.tsx'
import BookingPolicyLinks from '../BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildBillDetails } from '../billing/buildBillDetails.ts'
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
  const [addedMealIds, setAddedMealIds] = useState<Set<string>>(() => new Set())
  const [extraBaggageAdded, setExtraBaggageAdded] = useState(false)
  const [promoCode, setPromoCode] = useState('')

  const toggleMeal = useCallback((id: string) => {
    setAddedMealIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const toggleExtraBaggage = useCallback(() => {
    setExtraBaggageAdded((value) => !value)
  }, [])

  const bill = useMemo(
    () =>
      buildBillDetails({
        baseFare: travelClass.price,
        addedMealIds,
        extraBaggageAdded,
        promoCode,
      }),
    [travelClass.price, addedMealIds, extraBaggageAdded, promoCode],
  )

  return (
    <div className={s.form}>
      <BoardingDetailsCard train={train} travelClass={travelClass} />
      <PassengerContactCard />
      <MealAddOnsContainer addedIds={addedMealIds} onToggleMeal={toggleMeal} />
      <OffersBillContainer
        bill={bill}
        extraBaggageAdded={extraBaggageAdded}
        onExtraBaggageToggle={toggleExtraBaggage}
        promoCode={promoCode}
        onPromoCodeChange={setPromoCode}
      />
      <BookingPolicyLinks />
    </div>
  )
}