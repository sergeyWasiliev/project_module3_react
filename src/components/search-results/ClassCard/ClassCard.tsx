/**
 * Кликабельный класс (цена, Avl или WL).
 * Клик пишет черновик в Redux и открывает /review-booking/номер/класс.
 */
import type { TrainClass } from '../../../types/trainsTypes'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import { ensureBookingDraft } from '../../../store/slices/bookingDraftSlice.ts'
import s from './ClassCard.module.css'

interface Props extends TrainClass {
  train_id: number
}

export default function ClassCard({
  train_id,
  type,
  status,
  availability,
  fareType,
  price,
}: Props) {
  const dispatch = useAppDispatch()
  const passengerCount = useAppSelector((state) => state.searchForm.passengers)

  // 46 → «046», чтобы подпись выглядела как в макете: Avl - 046 или WL - 036
  const availabilityCode = String(availability).padStart(3, '0')
  const availabilityLabel =
    status === 'available' ? `Avl - ${availabilityCode}` : `WL - ${availabilityCode}`

  // Черновик готовим до перехода: на review анкеты уже есть, поезд страница всё равно читает из URL
  const handleSelectClass = () => {
    dispatch(
      ensureBookingDraft({
        trainId: train_id,
        classCode: type,
        passengerCount,
      }),
    )
  }

  return (
    <Link
      to={`/review-booking/${train_id}/${type}`}
      className={s.card}
      data-type={type}
      onClick={handleSelectClass}
    >
      <div className={s.row}>
        <span>{type}</span>
        <span>{availabilityLabel}</span>
      </div>
      <div className={s.row}>
        <span>{fareType}</span>
        <span>₹{price}</span>
      </div>
    </Link>
  )
}
