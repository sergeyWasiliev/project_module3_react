export type PaymentPassengerSnapshot = {
  fullName: string
  email: string
  dateOfBirth: string
}

export type PaymentRouteState = {
  totalCharge: number
  trainId: number
  classCode: string
  passengers: PaymentPassengerSnapshot[]
  extraBaggageAdded: boolean
  addedMealIds: string[]
  promoCode: string
}

function readPassengerSnapshot(value: unknown): PaymentPassengerSnapshot | undefined {
  if (value === null || typeof value !== 'object') {
    return undefined
  }
  const raw = value as PaymentPassengerSnapshot
  if (typeof raw.fullName !== 'string') {
    return undefined
  }
  if (typeof raw.email !== 'string') {
    return undefined
  }
  if (typeof raw.dateOfBirth !== 'string') {
    return undefined
  }
  return {
    fullName: raw.fullName,
    email: raw.email,
    dateOfBirth: raw.dateOfBirth,
  }
}

function readPassengers(value: unknown): PaymentPassengerSnapshot[] {
  if (!Array.isArray(value)) {
    return []
  }
  return value
    .map((item) => readPassengerSnapshot(item))
    .filter((item): item is PaymentPassengerSnapshot => item !== undefined)
}

function readMealIds(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return []
  }
  return value.filter((item): item is string => typeof item === 'string')
}

export function readPaymentRouteState(
  state: unknown,
): PaymentRouteState | undefined {
  if (state === null || typeof state !== 'object') {
    return undefined
  }
  const raw = state as PaymentRouteState
  const {
    totalCharge,
    trainId,
    classCode,
    extraBaggageAdded,
    passengers,
    addedMealIds,
    promoCode,
  } = raw
  if (typeof totalCharge !== 'number' || !Number.isFinite(totalCharge)) {
    return undefined
  }
  if (typeof trainId !== 'number' || !Number.isFinite(trainId)) {
    return undefined
  }
  if (typeof classCode !== 'string' || classCode.length === 0) {
    return undefined
  }
  return {
    totalCharge,
    trainId,
    classCode,
    passengers: readPassengers(passengers),
    extraBaggageAdded: extraBaggageAdded === true,
    addedMealIds: readMealIds(addedMealIds),
    promoCode: typeof promoCode === 'string' ? promoCode : '',
  }
}