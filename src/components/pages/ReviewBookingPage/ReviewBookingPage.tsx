/**
 * Страница review: поезд и класс из URL.
 */
import { useLayoutEffect } from 'react'
import ReviewBookingForm from '../../review-booking/ReviewBookingForm/ReviewBookingForm.tsx'
import { Navigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import { ensureBookingDraft } from '../../../store/slices/bookingDraftSlice.ts'
import { findTrainAndTravelClass } from '../../../utils/findTrainAndTravelClass.ts'
import s from './ReviewBookingPage.module.css'

export default function ReviewBookingPage() {
  const dispatch = useAppDispatch()
  const { train_id, class_code } = useParams()
  const trains = useAppSelector((state) => state.trainsSearchResults.trains)
  const passengerCount = useAppSelector((state) => state.searchForm.passengers)
  const bookingDraft = useAppSelector((state) => state.bookingDraft)
  const booking = findTrainAndTravelClass(trains, train_id, class_code)

  // Форму показываем после ensureBookingDraft в layout effect
  const draftReady =
    booking !== undefined &&
    bookingDraft.trainId === booking.train.id &&
    bookingDraft.classCode === booking.travelClass.type &&
    bookingDraft.passengers.length === passengerCount

  const bookingTrainId = booking?.train.id
  const bookingClassCode = booking?.travelClass.type

  // Подогнать черновик под поезд и число пассажиров из URL
  useLayoutEffect(() => {
    if (bookingTrainId === undefined || bookingClassCode === undefined) {
      return
    }
    dispatch(
      ensureBookingDraft({
        trainId: bookingTrainId,
        classCode: bookingClassCode,
        passengerCount,
      }),
    )
  }, [bookingTrainId, bookingClassCode, dispatch, passengerCount])

  if (!booking) {
    return <Navigate to="/" replace />
  }

  return (
    <main className={s.page} data-node-id="2231-1448">
      <div className={s.content}>
        <h1 className={s.title}>Review your booking</h1>
        {draftReady ? (
          <ReviewBookingForm train={booking.train} travelClass={booking.travelClass} />
        ) : null}
      </div>
    </main>
  )
}
