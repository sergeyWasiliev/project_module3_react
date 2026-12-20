/**
 * Поезд и остановка из GitHub trains.json.
 * В файл нет классов и цен — их собирает поиск уже для карточки.
 * В кэш React Query попадают только записи с числовым trainNumber.
 */
export interface TrainApiStationStop {
  sequence: number
  stationCode: string
  stationName: string
  arrivalTime: string | null
  departureTime: string | null
  journeyDay: number
  distance: number
}

export interface TrainApiRunningDays {
  SUN: boolean
  MON: boolean
  TUE: boolean
  WED: boolean
  THU: boolean
  FRI: boolean
  SAT: boolean
}

export interface TrainApiRecord {
  trainNumber: string
  trainName: string
  type: string
  runningDays: TrainApiRunningDays
  completeOrderedRoute: TrainApiStationStop[]
}
