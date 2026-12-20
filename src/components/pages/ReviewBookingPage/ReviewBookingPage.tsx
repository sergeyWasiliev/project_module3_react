/**
 * Страница «Review your booking»: поезд из URL + store, иначе редирект на Home.
 * Review смотрит URL, payment и success смотрят черновик.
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
  // Поезд и класс берём из адресной строки, даже если черновик уже знает этот выбор
  const booking = findTrainAndTravelClass(trains, train_id, class_code)

  const draftReady =
    booking !== undefined &&
    bookingDraft.trainId === booking.train.id &&
    bookingDraft.classCode === booking.travelClass.type &&
    bookingDraft.passengers.length === passengerCount

  const bookingTrainId = booking?.train.id
  const bookingClassCode = booking?.travelClass.type

  // Прямой заход по URL или возврат назад: черновик мог ещё не совпасть с адресом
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

  // Неверный id в URL или нет поезда в списке
  if (!booking) {
    return <Navigate to="/" replace />
  }

  return (
    <main className={s.page}>
      <div className={s.content}>
        <h1 className={s.title}>Review your booking</h1>
        {draftReady ? (
          <ReviewBookingForm train={booking.train} travelClass={booking.travelClass} />
        ) : null}
      </div>
    </main>
  )
}
