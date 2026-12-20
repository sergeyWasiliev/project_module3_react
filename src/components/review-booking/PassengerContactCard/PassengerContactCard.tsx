/**
 * Анкета одного пассажира.
 * Значения приходят из bookingDraft.passengers, изменения уходят через onFieldChange в Redux.
 * Обязательно только Full Name — без него браузер не отправит форму review.
 */
import { type ChangeEvent } from 'react'
import FormInput from '../../shared/FormInput/FormInput.tsx'
import { passengerFieldName } from '../passenger/passengerFieldNames.ts'
import type { PassengerContactDraft } from '../../../types/passengerContactTypes.ts'
import type { PassengerContactField } from '../../../store/slices/bookingDraftSlice.ts'
import s from './PassengerContactCard.module.css'

export interface PassengerContactCardProps {
  passengerIndex: number
  values: PassengerContactDraft
  onFieldChange: (field: PassengerContactField, value: string) => void
}

export default function PassengerContactCard({
  passengerIndex,
  values,
  onFieldChange,
}: PassengerContactCardProps) {
  const handleChange = (field: PassengerContactField) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      onFieldChange(field, event.target.value)
    }

  return (
    <article className={s.card}>
      <header className={s.header}>
        <h2 className={s.heading}>Passenger {passengerIndex + 1}</h2>
        <p className={s.subheading}>Please enter your contact info</p>
      </header>

      <div className={s.form}>
        <FormInput
          description="Full Name"
          type="text"
          name={passengerFieldName(passengerIndex, 'fullName')}
          placeholder="Your name"
          autoComplete="name"
          required
          value={values.fullName}
          onChange={handleChange('fullName')}
        />
        <FormInput
          description="Phone Number"
          type="tel"
          name={passengerFieldName(passengerIndex, 'phone')}
          placeholder="+91"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange('phone')}
        />
        <FormInput
          description="Email"
          type="email"
          name={passengerFieldName(passengerIndex, 'email')}
          placeholder="john.doe@company.com"
          autoComplete="email"
          value={values.email}
          onChange={handleChange('email')}
        />
        <FormInput
          description="Date of birth"
          type="date"
          name={passengerFieldName(passengerIndex, 'dateOfBirth')}
          autoComplete="bday"
          value={values.dateOfBirth}
          onChange={handleChange('dateOfBirth')}
        />
      </div>
    </article>
  )
}