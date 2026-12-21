/**
 * Связи станций по расписанию поездов.
 * Нужны форме поиска: в списке станции, до которых ходит минимум
 * MIN_TRAINS_TO_STATION поездов.
 * По сути stationRoutes.ts и searchTrains.ts это имитация работы бэкенда
 */
import type { Station } from '../types/stationsTypes.ts'
import type { TrainApiRecord, TrainApiRunningDays } from '../types/trainsApiTypes.ts'

type Weekday = keyof TrainApiRunningDays

const MIN_TRAINS_TO_STATION = 3

// Без даты в форме — не отсекаем по runningDays
function trainRunsOn(train: TrainApiRecord, weekday?: Weekday): boolean {
  return weekday ? train.runningDays[weekday] : true
}

// +1 поезд для станции в общей карте счётчиков
function addTrainCount(counts: Map<string, number>, code: string) {
  counts.set(code, (counts.get(code) ?? 0) + 1)
}

// Оставляем коды, куда ходит не меньше MIN_TRAINS_TO_STATION поездов
function codesWithMinTrains(counts: Map<string, number>): Set<string> {
  const codes = new Set<string>()
  for (const [code, count] of counts) {
    if (count >= MIN_TRAINS_TO_STATION) {
      codes.add(code)
    }
  }
  return codes
}

// Станции сети: встречаются на маршрутах достаточно часто
export function collectRouteStationCodes(trains: TrainApiRecord[]): Set<string> {
  const counts = new Map<string, number>()
  for (const train of trains) {
    const seen = new Set<string>()
    for (const stop of train.completeOrderedRoute) {
      if (seen.has(stop.stationCode)) {
        continue
      }
      seen.add(stop.stationCode)
      addTrainCount(counts, stop.stationCode)
    }
  }
  return codesWithMinTrains(counts)
}

// Коды станций «куда» после fromCode по ходу состава
export function collectReachableCodes(
  trains: TrainApiRecord[],
  fromCode: string,
  weekday?: Weekday,
): Set<string> {
  const counts = new Map<string, number>()
  for (const train of trains) {
    if (!trainRunsOn(train, weekday)) {
      continue
    }
    const fromIndex = train.completeOrderedRoute.findIndex(
      (stop) => stop.stationCode === fromCode,
    )
    if (fromIndex === -1) {
      continue
    }
    const seen = new Set<string>()
    for (let index = fromIndex + 1; index < train.completeOrderedRoute.length; index++) {
      const code = train.completeOrderedRoute[index].stationCode
      if (seen.has(code)) {
        continue
      }
      seen.add(code)
      addTrainCount(counts, code)
    }
  }
  return codesWithMinTrains(counts)
}

// Коды станций «откуда» до toCode по ходу состава
export function collectOriginCodes(
  trains: TrainApiRecord[],
  toCode: string,
  weekday?: Weekday,
): Set<string> {
  const counts = new Map<string, number>()
  for (const train of trains) {
    if (!trainRunsOn(train, weekday)) {
      continue
    }
    const toIndex = train.completeOrderedRoute.findIndex(
      (stop) => stop.stationCode === toCode,
    )
    if (toIndex <= 0) {
      continue
    }
    const seen = new Set<string>()
    for (let index = 0; index < toIndex; index++) {
      const code = train.completeOrderedRoute[index].stationCode
      if (seen.has(code)) {
        continue
      }
      seen.add(code)
      addTrainCount(counts, code)
    }
  }
  return codesWithMinTrains(counts)
}

// Имена и коды для селекта по набору кодов
export function filterStationsByCodes(
  stations: Station[],
  codes: Set<string>,
): Station[] {
  return stations.filter((station) => codes.has(station.code))
}
