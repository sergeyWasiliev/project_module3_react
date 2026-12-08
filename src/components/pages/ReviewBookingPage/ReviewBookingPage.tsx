import ReviewBookingForm from '../../review-booking/ReviewBookingForm/ReviewBookingForm.tsx'
import { useParams } from 'react-router-dom'
import { useAppSelector } from '../../../store/hook.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import s from './ReviewBookingPage.module.css'

export default function ReviewBookingPage() {
  const { train_id, class_code } = useParams()
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)

  const booking = findTrainAndTravelClass(trains, train_id, class_code)

  if (!booking) {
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
        <ReviewBookingForm train={booking.train} travelClass={booking.travelClass} />
      </div>
    </main>
  )
}