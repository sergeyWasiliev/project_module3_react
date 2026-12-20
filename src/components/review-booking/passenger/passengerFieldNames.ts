/**
 * Имена полей анкеты: у первого пассажира fullName, дальше passenger2-fullName.
 * Нужны браузеру, чтобы отличать пассажиров. В Redux ключ — это поле объекта, не эта строка.
 */
export function passengerFieldName(passengerIndex: number, base: string): string {
  // На экране пассажиры с 1, в массиве индекс с 0
  const passengerNumber = passengerIndex + 1
  return passengerNumber > 1 ? `passenger${passengerNumber}-${base}` : base
}