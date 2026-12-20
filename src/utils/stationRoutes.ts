/**
 * Связи станций по расписанию поездов.
 * Нужны форме поиска: в списке станции, до которых ходит минимум три поезда.
 */
import type { Station } from '../types/stationsTypes.ts'
import type { TrainApiRecord, TrainApiRunningDays } from '../types/trainsApiTypes.ts'

type Weekday = keyof TrainApiRunningDays

const MIN_TRAINS_TO_STATION = 3

function trainRunsOn(train: TrainApiRecord, weekday?: Weekday): boolean {
  return weekday ? train.runningDays[weekday] : true
}

function addTrainCount(counts: Map<string, number>, code: string) {
  counts.set(code, (counts.get(code) ?? 0) + 1)
}

// В списке оставляем станцию, только если до неё ходит минимум три поезда
function codesWithMinTrains(counts: Map<string, number>): Set<string> {
  const codes = new Set<string>()
  for (const [code, count] of counts) {
    if (count >= MIN_TRAINS_TO_STATION) {
      codes.add(code)
    }
  }
  return codes
}

// Станции, до которых по расписанию ходит хотя бы три поезда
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

// Станции, куда с fromCode можно уехать минимум тремя поездами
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

// Станции, с которых на toCode ходит минимум три поезда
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

export function filterStationsByCodes(
  stations: Station[],
  codes: Set<string>,
): Station[] {
  return stations.filter((station) => codes.has(station.code))
}
