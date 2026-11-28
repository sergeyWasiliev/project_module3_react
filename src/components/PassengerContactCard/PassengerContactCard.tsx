import s from './PassengerContactCard.module.css'

export interface PassengerContactCardProps {
  passengerIndex?: number
}

export default function PassengerContactCard({
  passengerIndex = 1,
}: PassengerContactCardProps) {
  return (
    <article className={s.card}>
      <header className={s.header}>
        <h2 className={s.heading}>Passenger {passengerIndex}</h2>
        <p className={s.subheading}>Please enter your contact info</p>
      </header>

      <div className={s.form}>
        <label className={s.field}>
          <span className={s.label}>Full Name</span>
          <input
            className={s.input}
            type="text"
            name="fullName"
            autoComplete="name"
            placeholder="Your name"
          />
        </label>

        <label className={s.field}>
          <span className={s.label}>Phone Number</span>
          <input
            className={s.input}
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
          />
        </label>

        <label className={s.field}>
          <span className={s.label}>Email</span>
          <input
            className={s.input}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="john.doe@company.com"
          />
        </label>

        <label className={s.field}>
          <span className={s.label}>Date of birth</span>
          <input
            className={s.input}
            type="date"
            name="dateOfBirth"
            autoComplete="bday"
          />
        </label>
      </div>
    </article>
  )
}