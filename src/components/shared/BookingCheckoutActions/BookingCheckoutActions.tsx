import s from './BookingCheckoutActions.module.css'

export interface BookingCheckoutActionsProps {
  onCancel: () => void
  bookNowType?: 'submit' | 'button'
  onBookNow?: () => void
  showSafeDataBadge?: boolean
}

export default function BookingCheckoutActions({
  onCancel,
  bookNowType = 'submit',
  onBookNow,
  showSafeDataBadge = false,
}: BookingCheckoutActionsProps) {
  return (
    <footer className={s.footer}>
      {showSafeDataBadge ? (
        <p className={s.safe_data}>All your data are safe</p>
      ) : null}
      <p className={s.checkout_note}>
        Discounts, offers and price concessions will be applied later during
        payment
      </p>
      <button
        type={bookNowType}
        className={s.book_btn}
        onClick={bookNowType === 'button' ? onBookNow : undefined}
      >
        Book Now
      </button>
      <button type="button" className={s.cancel_btn} onClick={onCancel}>
        Cancel
      </button>
    </footer>
  )
}