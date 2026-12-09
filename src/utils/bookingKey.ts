export function makeBookingKey(trainId: number, classCode: string): string {
  return `${trainId}-${classCode}`
}

export function parseBookingKey(
  bookingKey: string,
): { trainId: number; classCode: string } | undefined {
  const dashIndex = bookingKey.indexOf('-')
  if (dashIndex === -1) {
    return undefined
  }

  const trainId = Number(bookingKey.slice(0, dashIndex))
  const classCode = bookingKey.slice(dashIndex + 1)
  if (!Number.isFinite(trainId) || classCode.length === 0) {
    return undefined
  }

  return { trainId, classCode }
}