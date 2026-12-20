/**
 * Загрузка расписания поездов с GitHub.
 * React Query кэширует список; в кэш попадают только поезда с числовым номером.
 */
import type { TrainApiRecord } from '../types/trainsApiTypes.ts'

// Номер вроде 11039-Slip не подходит: в карточке и в URL нужен числовой id
function hasNumericTrainNumber(train: TrainApiRecord): boolean {
  return /^\d+$/.test(train.trainNumber)
}

export const getTrains = async (): Promise<TrainApiRecord[]> => {
  const res = await fetch(
    'https://raw.githubusercontent.com/prasenjit-27/Indian-Railway-Data/main/trains.json',
  )

  if (!res.ok) {
    throw new Error('Ошибка загрузки поездов')
  }

  const trains = (await res.json()) as TrainApiRecord[]
  return trains.filter(hasNumericTrainNumber)
}
