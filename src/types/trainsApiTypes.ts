/**
 * Формат поезда и остановки в trains.json.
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
