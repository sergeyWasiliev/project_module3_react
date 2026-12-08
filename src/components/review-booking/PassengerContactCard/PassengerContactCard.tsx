import FormInput from '../../shared/FormInput/FormInput.tsx'
import s from './PassengerContactCard.module.css'

export interface PassengerContactCardProps {
  passengerIndex?: number
}

function fieldName(passengerIndex: number, base: string) {
  return passengerIndex > 1 ? `passenger${passengerIndex}-${base}` : base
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
        <FormInput
          description="Full Name"
          type="text"
          name={fieldName(passengerIndex, 'fullName')}
          placeholder="Your name"
          autoComplete="name"
        />
        <FormInput
          description="Phone Number"
          type="tel"
          name={fieldName(passengerIndex, 'phone')}
          placeholder="+91"
          autoComplete="tel"
        />
        <FormInput
          description="Email"
          type="email"
          name={fieldName(passengerIndex, 'email')}
          placeholder="john.doe@company.com"
          autoComplete="email"
        />
        <FormInput
          description="Date of birth"
          type="date"
          name={fieldName(passengerIndex, 'dateOfBirth')}
          autoComplete="bday"
        />
      </div>
    </article>
  )
}