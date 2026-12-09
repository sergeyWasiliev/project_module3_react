/**
 * Блок QR-кода и действий на Success: скачать билет, новое бронирование.
 */
import { Link } from 'react-router-dom'
import barCodeImage from '../../../media/BarCode.png'
import s from './SuccessBarcodeBlock.module.css'

export default function SuccessBarcodeBlock() {
  return (
    <section
      className={s.block}
      aria-label="Ticket QR code and actions"
      data-node-id="271-2042"
    >
      <img
        className={s.image}
        src={barCodeImage}
        alt=""
        width={160}
        height={160}
      />
      <div className={s.actions}>
        <Link className={s.action_btn} to="/">
          Book another ticket
        </Link>
        <button type="button" className={s.action_btn}>
          Download Ticket
        </button>
      </div>
    </section>
  )
}