/**
 * Поля анкеты одного пассажира в черновике брони (bookingDraft.passengers).
 */
export interface PassengerContactDraft {
  fullName: string
  phone: string
  email: string
  dateOfBirth: string
}

// Пустая анкета, когда пассажиров стало больше, чем уже заполненных карточек
export function createEmptyPassengerContact(): PassengerContactDraft {
  return {
    fullName: '',
    phone: '',
    email: '',
    dateOfBirth: '',
  }
}