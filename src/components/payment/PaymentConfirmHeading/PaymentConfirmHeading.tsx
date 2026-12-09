/**
 * Заголовок «Total Charge» на оплате. Сумма уже посчитана в buildBillDetails.
 */
import { formatRupee } from '../../../utils/formatRupee.ts'
import s from './PaymentConfirmHeading.module.css'

export interface PaymentConfirmHeadingProps {
  total: number
}

export default function PaymentConfirmHeading({
  total,
}: PaymentConfirmHeadingProps) {
  return (
    <h1 className={s.heading}>
      Pay {formatRupee(total)} to confirm booking
    </h1>
  )
}