/**
 * Visa и Mastercard справа у способа «Credit Card».
 */
import visaLogo from '../../../media/payment-visa.svg'
import mastercardLogo from '../../../media/payment-mastercard.svg'
import s from './CardBrandLogos.module.css'

export default function CardBrandLogos() {
  return (
    <div className={s.brands} aria-hidden data-node-id="2232-2057">
      <img className={s.visa} src={visaLogo} alt="" decoding="async" />
      <img className={s.mastercard} src={mastercardLogo} alt="" decoding="async" />
    </div>
  )
}