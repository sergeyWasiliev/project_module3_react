import BoardingDetailsCard from '../../BoardingDetailsCard/BoardingDetailsCard.tsx'
import PassengerContactCard from '../../PassengerContactCard/PassengerContactCard.tsx'
import MealAddOnsContainer from '../../MealAddOnsContainer/MealAddOnsContainer.tsx'
import OffersBillContainer from '../../OffersBillContainer/OffersBillContainer.tsx'
import BookingPolicyLinks from '../../BookingPolicyLinks/BookingPolicyLinks.tsx'
import { useParams } from 'react-router-dom'
import { useAppSelector } from '../../../store/hook.ts'
import type { Train } from '../../../types/trainsTypes.ts'
import s from './ReviewBookingPage.module.css'

export default function ReviewBookingPage() {
  const { train_id, class_code } = useParams()
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)

  const targetTrain = trains.find((train: Train) => train.id === Number(train_id))
  const travelClass = targetTrain?.classes.find((item) => item.type === class_code)

  if (!targetTrain || !travelClass) {
    return (
      <main className={s.page}>
        <p>Train or class not found</p>
      </main>
    )
  }

  return (
    <main className={s.page}>
      <div className={s.content}>
        <h1 className={s.title}>Review your booking</h1>
        <div className={s.booking_sections}>
          <BoardingDetailsCard train={targetTrain} travelClass={travelClass} />
          <PassengerContactCard />
          <MealAddOnsContainer />
          <OffersBillContainer />
          <BookingPolicyLinks />
        </div>
      </div>
    </main>
  )
}