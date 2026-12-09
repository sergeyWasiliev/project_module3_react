/**
 * Логотип PayPal в trailing у соответствующего radio.
 */
import paypalLogo from '../../../../media/PayPal-Logo.png'
import s from './PayPalLogo.module.css'

export default function PayPalLogo() {
  return (
    <img
      className={s.logo}
      src={paypalLogo}
      alt=""
      decoding="async"
    />
  )
}