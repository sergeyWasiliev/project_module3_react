import s from './PaymentMethodBlock.module.css'

export default function PaymentMethodBlock() {
  return (
    <section className={s.block} aria-label="Payment method">
      <header className={s.header}>
        <h2 className={s.title}>Payment Method</h2>
        <p className={s.subtitle}>Please enter your payment method</p>
      </header>
    </section>
  )
}