/**
 * Ищет в списке поездов пару «номер поезда + класс».
 * Нужна на review, payment и success, чтобы показать цену и маршрут.
 * Review смотрит URL, payment и success смотрят черновик.
 */
import type { Train, TrainClass } from '../types/trainsTypes.ts'

export type TrainBookingSelection = {
  train: Train
  travelClass: TrainClass
}

// trainId из URL приходит строкой, из Redux — числом, поэтому принимаем оба вида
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