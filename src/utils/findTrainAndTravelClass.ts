import type { Train, TrainClass } from '../types/trainsTypes.ts'

export type TrainBookingSelection = {
  train: Train
  travelClass: TrainClass
}

export function findTrainAndTravelClass(
  trains: Train[],
  trainId: number | string | undefined,
  classCode: string | undefined,
): TrainBookingSelection | undefined {
  if (trainId === undefined || classCode === undefined) {
    return undefined
  }

  const parsedId = typeof trainId === 'number' ? trainId : Number(trainId)
  if (!Number.isFinite(parsedId)) {
    return undefined
  }

  const train = trains.find((item) => item.id === parsedId)
  if (!train) {
    return undefined
  }

  const travelClass = train.classes.find((item) => item.type === classCode)
  if (!travelClass) {
    return undefined
  }

  return { train, travelClass }
}