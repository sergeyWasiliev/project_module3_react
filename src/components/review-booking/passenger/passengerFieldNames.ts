export function passengerFieldName(passengerIndex: number, base: string): string {
  return passengerIndex > 1 ? `passenger${passengerIndex}-${base}` : base
}