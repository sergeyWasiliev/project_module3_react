/**
 * Поезд и класс по номеру и коду класса в списке результатов.
 */
import type { Train, TrainClass } from '../types/trainsTypes.ts'

export type TrainBookingSelection = {
  train: Train
  travelClass: TrainClass
}

// trainId из URL приходит строкой, из Redux — числом, поэтому принимаем оба вида
// Данные для review/payment по id поезда и коду класса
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