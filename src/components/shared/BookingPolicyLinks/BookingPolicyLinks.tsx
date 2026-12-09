/**
 * Ссылки на политики бронирования внизу шагов checkout.
 */
import s from './BookingPolicyLinks.module.css'

const POLICY_LINKS = [
  { id: 'cancellation', label: 'Cancellation Policy', href: '#' },
  { id: 'terms', label: 'Terms & Conditions', href: '#' },
  { id: 'insurance', label: 'Travel Insurance', href: '#' },
] as const

export default function BookingPolicyLinks() {
  return (
    <nav className={s.nav} aria-label="Booking policies">
      <ul className={s.list}>
        {POLICY_LINKS.map((link) => (
          <li key={link.id}>
            <a className={s.link} href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}