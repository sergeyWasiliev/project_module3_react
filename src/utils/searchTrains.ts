/**
 * Поиск поездов по станциям и дате, сборка карточек для /search-results.
 * Классы и цены в API нет — задаём сами, одинаково на всех шагах брони.
 * По сути stationRoutes.ts и searchTrains.ts это имитация работы бэкенда
 */
import { addDays, format } from 'date-fns'
import type { Station } from '../types/stationsTypes.ts'
import type { Train, TrainClass } from '../types/trainsTypes.ts'
import type {
  TrainApiRecord,
  TrainApiRunningDays,
  TrainApiStationStop,
} from '../types/trainsApiTypes.ts'
import { parseTicketDate } from '../components/search/DateRangePicker/dateRangeFormat.ts'

const DAY_KEYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const
const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const CLASS_TYPES = ['3A', '2A', '1A'] as const
const MAX_SEARCH_RESULTS = 20

interface SearchTrainsInput {
  trains: TrainApiRecord[]
  stations: Station[]
  fromCode: string
  toCode: string
  departureDate: string
}

// Одинаковый номер поезда всегда даёт те же классы и цены на review и payment
function createSeededRandom(seed: number): () => number {
  let value = seed % 2147483647
  if (value <= 0) {
    value += 2147483646
  }

  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

// Сид для псевдослучайных цен по номеру поезда
function hashTrainNumber(trainNumber: string): number {
  let hash = 0
  for (const char of trainNumber) {
    hash = (hash * 31 + char.charCodeAt(0)) | 0
  }
  return Math.abs(hash) || 1
}

// «14:30» → минуты от полуночи
function parseClock(value: string | null): number | undefined {
  if (!value) {
    return undefined
  }
  const [hours, minutes] = value.split(':').map(Number)
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return undefined
  }
  return hours * 60 + minutes
}

// Время для карточки: «11:25 PM»
function formatClock(value: string | null): string {
  const minutes = parseClock(value)
  if (minutes === undefined) {
    return ''
  }
  const date = new Date(2000, 0, 1, Math.floor(minutes / 60), minutes % 60)
  return format(date, 'h:mm a')
}

// Подпись «Runs on» на карточке
function formatRunsOn(runningDays: TrainApiRunningDays): string {
  const labels = DAY_KEYS.flatMap((key, index) =>
    runningDays[key] ? [DAY_LABELS[index]] : [],
  )
  return labels.length === 7 ? 'Everyday' : labels.join(', ')
}

// «8 hours» или «8 hours 15 min»
function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (minutes === 0) {
    return `${hours} hours`
  }
  return `${hours} hours ${minutes} min`
}

// Позиция станции на маршруте поезда
function findStopIndex(
  route: TrainApiStationStop[],
  stationCode: string,
): number {
  return route.findIndex((stop) => stop.stationCode === stationCode)
}

// В отправлении приоритет departureTime, иначе arrival
function stopClock(stop: TrainApiStationStop): string | null {
  return stop.departureTime ?? stop.arrivalTime
}

// У части остановок в trains.json нет времени — берём ближайшую соседнюю с часами
function resolveStopMoment(
  route: TrainApiStationStop[],
  index: number,
  minIndex: number,
  maxIndex: number,
  preferForward: boolean,
): { time: string; journeyDay: number } | undefined {
  const current = route[index]
  const currentTime = stopClock(current)
  if (currentTime && parseClock(currentTime) !== undefined) {
    return { time: currentTime, journeyDay: current.journeyDay || 1 }
  }

  const directions = preferForward ? [1, -1] : [-1, 1]
  for (const step of directions) {
    for (
      let next = index + step;
      next >= minIndex && next <= maxIndex;
      next += step
    ) {
      const time = stopClock(route[next])
      if (time && parseClock(time) !== undefined) {
        return { time, journeyDay: route[next].journeyDay || 1 }
      }
    }
  }

  return undefined
}

// Имя станции из справочника или из маршрута поезда
function stationLabel(
  stationsByCode: Map<string, string>,
  stop: TrainApiStationStop,
): string {
  return stationsByCode.get(stop.stationCode) ?? stop.stationName
}

// Цена растёт со временем в пути; 2A и 1A дороже 3A
function buildRandomClasses(
  trainNumber: string,
  durationMinutes: number,
): TrainClass[] {
  const random = createSeededRandom(hashTrainNumber(trainNumber))
  const hours = Math.max(durationMinutes / 60, 1)
  const baseFare = Math.round((350 + hours * 90 + random() * 180) / 10) * 10

  const selectedTypes = CLASS_TYPES.filter(() => random() > 0.35)
  const classTypes = selectedTypes.length > 0 ? selectedTypes : (['3A'] as const)

  return classTypes.map((type) => {
    const multiplier = type === '1A' ? 1.8 : type === '2A' ? 1.35 : 1
    const availability = Math.floor(random() * 180)
    const waiting = availability === 0 || random() < 0.18

    return {
      type,
      status: waiting ? 'waiting' : 'available',
      availability: waiting ? Math.max(1, Math.floor(random() * 36)) : availability,
      fareType: random() < 0.5 ? 'Tatkal' : 'General',
      price: Math.round((baseFare * multiplier) / 10) * 10,
    }
  })
}

// Одна карточка Train для участка from → to на выбранную дату
function buildTrainCard(
  train: TrainApiRecord,
  fromIndex: number,
  toIndex: number,
  departureDate: Date,
  stationsByCode: Map<string, string>,
): Train | undefined {
  const trainId = Number(train.trainNumber)
  const fromStop = train.completeOrderedRoute[fromIndex]
  const toStop = train.completeOrderedRoute[toIndex]
  // Время ищем внутри выбранного участка, чтобы отправление не оказалось позже прибытия
  const departureMoment = resolveStopMoment(
    train.completeOrderedRoute,
    fromIndex,
    0,
    toIndex - 1,
    true,
  )
  const arrivalMoment = resolveStopMoment(
    train.completeOrderedRoute,
    toIndex,
    fromIndex + 1,
    train.completeOrderedRoute.length - 1,
    false,
  )

  const departureMinutes = departureMoment ? parseClock(departureMoment.time) : undefined
  const arrivalMinutes = arrivalMoment ? parseClock(arrivalMoment.time) : undefined
  const dayOffset =
    departureMoment && arrivalMoment
      ? Math.max(0, arrivalMoment.journeyDay - departureMoment.journeyDay)
      : 0
  const durationMinutes =
    departureMinutes !== undefined && arrivalMinutes !== undefined
      ? arrivalMinutes - departureMinutes + dayOffset * 24 * 60
      : 0
  // Поезд на маршруте есть, даже если в данных нет часов на этом участке
  const hasSchedule = durationMinutes > 0
  const arrivalDate = addDays(departureDate, hasSchedule ? dayOffset : 0)
  const durationForFare = hasSchedule ? durationMinutes : 60

  return {
    id: trainId,
    name: train.trainName,
    runsOn: formatRunsOn(train.runningDays),
    departure: {
      date: format(departureDate, 'MMM d'),
      time: hasSchedule && departureMoment ? formatClock(departureMoment.time) : '—',
      station: stationLabel(stationsByCode, fromStop),
      code: fromStop.stationCode,
    },
    arrival: {
      date: format(arrivalDate, 'MMM d'),
      time: hasSchedule && arrivalMoment ? formatClock(arrivalMoment.time) : '—',
      station: stationLabel(stationsByCode, toStop),
      code: toStop.stationCode,
    },
    duration: hasSchedule ? formatDuration(durationMinutes) : '—',
    classes: buildRandomClasses(train.trainNumber, durationForFare),
  }
}

// Список поездов на маршрут и дату (до MAX_SEARCH_RESULTS)
export function searchTrains({
  trains,
  stations,
  fromCode,
  toCode,
  departureDate,
}: SearchTrainsInput): Train[] {
  const parsedDate = parseTicketDate(departureDate)
  if (!parsedDate || fromCode === toCode) {
    return []
  }

  const weekday = DAY_KEYS[parsedDate.getDay()]
  const stationsByCode = new Map(stations.map((station) => [station.code, station.name]))
  const result: Train[] = []

  for (const train of trains) {
    if (!train.runningDays[weekday]) {
      continue
    }

    const fromIndex = findStopIndex(train.completeOrderedRoute, fromCode)
    const toIndex = findStopIndex(train.completeOrderedRoute, toCode)
    if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) {
      continue
    }

    const card = buildTrainCard(
      train,
      fromIndex,
      toIndex,
      parsedDate,
      stationsByCode,
    )
    if (card) {
      result.push(card)
    }

    if (result.length === MAX_SEARCH_RESULTS) {
      break
    }
  }

  return result
}
