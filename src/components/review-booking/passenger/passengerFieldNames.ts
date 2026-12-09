/**
 * Имена полей анкеты: passenger-1-fullName и т.д.
 * Нужны браузеру, чтобы отличать пассажиров. В Redux ключ — это поле объекта, не эта строка.
 */
export function passengerFieldName(passengerIndex: number, base: string): string {
  return passengerIndex > 1 ? `passenger${passengerIndex}-${base}` : base
}