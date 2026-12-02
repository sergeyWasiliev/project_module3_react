import BoardingDetailsCard from '../BoardingDetailsCard/BoardingDetailsCard.tsx'
import PassengerContactCard from '../PassengerContactCard/PassengerContactCard.tsx'
import MealAddOnsContainer from '../MealAddOnsContainer/MealAddOnsContainer.tsx'
import OffersBillContainer from '../OffersBillContainer/OffersBillContainer.tsx'
import BookingPolicyLinks from '../BookingPolicyLinks/BookingPolicyLinks.tsx'
import type { Train, TrainClass } from '../../types/trainsTypes.ts'
import s from './ReviewBookingForm.module.css'

export interface ReviewBookingFormProps {
  train: Train
  travelClass: TrainClass
}

export default function ReviewBookingForm({
  train,
  travelClass,
}: ReviewBookingFormProps) {
  return (
    <div className={s.form}>
      <BoardingDetailsCard train={train} travelClass={travelClass} />
      <PassengerContactCard />
      <MealAddOnsContainer />
      <OffersBillContainer />
      <BookingPolicyLinks />
    </div>
  )
}