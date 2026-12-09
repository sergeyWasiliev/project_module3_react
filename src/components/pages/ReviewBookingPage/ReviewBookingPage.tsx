/**
 * Страница «Review your booking»: поезд из URL + store, иначе редирект на Home.
 */
import ReviewBookingForm from '../../review-booking/ReviewBookingForm/ReviewBookingForm.tsx'
import { Navigate, useParams } from 'react-router-dom'
import { useAppSelector } from '../../../store/hook.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import s from './ReviewBookingPage.module.css'

export default function ReviewBookingPage() {
  const { train_id, class_code } = useParams()
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)
  const booking = findTrainAndTravelClass(trains, train_id, class_code)

  // Неверный id в URL или нет поезда в списке
  if (!booking) {
    return <Navigate to="/" replace />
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