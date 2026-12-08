export interface PassengerContactDraft {
  fullName: string
  phone: string
  email: string
  dateOfBirth: string
}

export function createEmptyPassengerContact(): PassengerContactDraft {
  return {
    fullName: '',
    phone: '',
    email: '',
    dateOfBirth: '',
  }
}