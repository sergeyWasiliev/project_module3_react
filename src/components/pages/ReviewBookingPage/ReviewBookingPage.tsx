import ReviewBookingForm from '../../review-booking/ReviewBookingForm/ReviewBookingForm.tsx'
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
        <ReviewBookingForm train={targetTrain} travelClass={travelClass} />
      </div>
    </main>
  )
}