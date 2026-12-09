/**
 * Логотип Bitcoin в trailing у соответствующего radio.
 */
import bitcoinLogo from '../../../../media/bitcoin.png'
import s from './BitcoinLogo.module.css'

export default function BitcoinLogo() {
  return (
    <img
      className={s.logo}
      src={bitcoinLogo}
      alt=""
      decoding="async"
    />
  )
}