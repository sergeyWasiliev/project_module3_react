/**
 * Форма поиска.
 * Читает и пишет Redux searchForm: города, даты, пассажиры, round trip.
 * Список станций и расписание поездов берёт из React Query, полные списки в store не кладёт.
 * Второй селект показывает только станции, до которых с первой ходит минимум три поезда.
 * Submit не бронирует билет — только проверяет поля и открывает /search-results.
 */
import { type SubmitEvent, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import DateRangePicker from '../DateRangePicker/DateRangePicker.tsx'
import SelectInput from '../SelectInput/SelectInput.tsx'
import PersonIcon from '../icons/PersonIcon.tsx'
import s from './TicketsSearchForm.module.css'
import type { HeaderPage } from '../../layout/Header/Header.tsx'
import { getStations } from '../../../api/stationsAPI.ts'
import { getTrains } from '../../../api/trainsAPI.ts'
import { parseTicketDate } from '../DateRangePicker/dateRangeFormat.ts'
import {
    collectOriginCodes,
    collectReachableCodes,
    collectRouteStationCodes,
    filterStationsByCodes,
} from '../../../utils/stationRoutes.ts'
import type { TrainApiRunningDays } from '../../../types/trainsApiTypes.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import {setFrom, setTo, setPassengers, setIsRoundTrip, setDepartureDate, setReturnDate} from '../../../store/slices/searchFormSlice.ts'

interface Props {
    page: HeaderPage
}

const DAY_KEYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const

function weekdayFromDate(departureDate: string | null): keyof TrainApiRunningDays | undefined {
    if (!departureDate) {
        return undefined
    }
    const parsedDate = parseTicketDate(departureDate)
    return parsedDate ? DAY_KEYS[parsedDate.getDay()] : undefined
}

export default function TicketsSearchForm({ page }: Props) {
    const navigate = useNavigate()
    // dispatch пишет в Redux. useAppSelector читает уже сохранённые поля поиска
    const dispatch = useAppDispatch()

    // В store коды станций — на /search-results селекты покажут те же пункты
    const from = useAppSelector((store) => store.searchForm.from)
    const to = useAppSelector((store) => store.searchForm.to)

    const passengers = useAppSelector((store) => store.searchForm.passengers)
    const isRoundTrip = useAppSelector((store) => store.searchForm.isRoundTrip)

    const departureDate = useAppSelector((s) => s.searchForm.departureDate)
    const returnDate = useAppSelector((s) => s.searchForm.returnDate)

    const [dateError, setDateError] = useState('')
    const weekday = weekdayFromDate(departureDate)

    // Станции с сервера, кэш React Query (ключ 'stations'), в Redux список не кладём
    const { data: stations, isError, isLoading } = useQuery({
        queryKey: ['stations'],
        queryFn: getStations,
    })

    // Расписание тяжёлое: качаем один раз и держим в кэше React Query
    const {
        data: trains,
        isLoading: isTrainsLoading,
        isError: isTrainsError,
    } = useQuery({
        queryKey: ['trains'],
        queryFn: getTrains,
        staleTime: Infinity,
    })

    // В списках станции, до которых ходит минимум три поезда
    const routeStations = useMemo(() => {
        if (!stations || !trains) {
            return undefined
        }
        return filterStationsByCodes(stations, collectRouteStationCodes(trains))
    }, [stations, trains])

    const fromStations = useMemo(() => {
        if (!routeStations || !trains) {
            return undefined
        }
        if (!to) {
            return routeStations
        }
        const originCodes = collectOriginCodes(trains, to, weekday)
        if (from) {
            originCodes.add(from)
        }
        return filterStationsByCodes(routeStations, originCodes)
    }, [from, routeStations, to, trains, weekday])

    const toStations = useMemo(() => {
        if (!routeStations || !trains) {
            return undefined
        }
        if (!from) {
            return routeStations
        }
        const reachableCodes = collectReachableCodes(trains, from, weekday)
        if (to) {
            reachableCodes.add(to)
        }
        return filterStationsByCodes(routeStations, reachableCodes)
    }, [from, routeStations, to, trains, weekday])

    useEffect(() => {
        console.log('searchFrom', { isRoundTrip, passengers, from, to })
    }, [isRoundTrip, passengers, from, to])

    // Города — required на select; даты — hidden (браузер часто их не проверяет → проверяем вручную)
    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget

        if (!form.reportValidity()) {
            return
        }

        if (!departureDate) {
            setDateError('Choose a departure date and press Apply.')
            return
        }
        if (isRoundTrip && !returnDate) {
            setDateError('Choose a return date and press Apply.')
            return
        }
        if (from === to) {
            setDateError('Choose different departure and arrival stations.')
            return
        }

        setDateError('')
        navigate('/search-results')
    }

    return (
        <form
            className={`${s.tickets_form} ${s[page]}`}
            onSubmit={handleSubmit}
        >
            <div className={s.trip_row}>
                <div className={s.trip_type}>
                    {/* Клик по тексту переключает radio: поле лежит внутри label */}
                    <label className={s.radio_label}>
                        <input
                            className={s.radio_input}
                            type="radio"
                            name="trip_type"
                            value="round"
                            checked={isRoundTrip}
                            onChange={() => dispatch(setIsRoundTrip(true))}
                        />
                        <span className={s.radio_mark}/>
                        Round trip
                    </label>
                    <label className={s.radio_label}>
                        <input
                            className={s.radio_input}
                            type="radio"
                            name="trip_type"
                            value="one_way"
                            checked={!isRoundTrip}
                            onChange={() => dispatch(setIsRoundTrip(false))}
                        />
                        <span className={s.radio_mark}/>
                        One Way
                    </label>
                </div>

                <div className={s.counter_block}>
                    <PersonIcon className={s.person_icon}/>
                    <div className={s.counter_controls}>
                        <button
                            type="button"
                            className={s.counter_btn}
                            onClick={() => dispatch(setPassengers(Math.max(1, passengers - 1)))}
                            aria-label="Fewer passengers" // подпись кнопке «-», внутри только символ
                        >
                            -
                        </button>
                        <span className={s.counter_value}>{passengers}</span>
                        <button
                            type="button"
                            className={s.counter_btn}
                            onClick={() => dispatch(setPassengers(Math.min(9, passengers + 1)))}
                            aria-label="More passengers" // подпись кнопке «+», внутри только символ
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>

            <div className={s.cities_row}>
                {/* from/to — коды из Redux; в списке видны имена станций */}
                <SelectInput
                    label="Departure"
                    value={from}
                    stations={fromStations}
                    isLoading={isLoading || isTrainsLoading}
                    isError={isError || isTrainsError}
                    emptyOptionLabel="Your city/Station"
                    required
                    onChange={(value) => {
                        dispatch(setFrom(value))
                        // Старая станция прибытия может иметь меньше трёх поездов с нового пункта
                        if (value && to && trains && !collectReachableCodes(trains, value, weekday).has(to)) {
                            dispatch(setTo(''))
                        }
                    }}
                />
                <SelectInput
                    label="Arrival"
                    value={to}
                    stations={toStations}
                    isLoading={isLoading || isTrainsLoading}
                    isError={isError || isTrainsError}
                    emptyOptionLabel="Where to?"
                    required
                    onChange={(value) => {
                        dispatch(setTo(value))
                        if (value && from && trains && !collectOriginCodes(trains, value, weekday).has(from)) {
                            dispatch(setFrom(''))
                        }
                    }}
                />
            </div>

            <div className={s.dates_section}>
                <p className={s.dates_title}>Pick your lucky day</p>
                {dateError ? (
                    <p className={s.dates_error} role="alert">
                        {dateError}
                    </p>
                ) : null}
                <DateRangePicker
                    isRoundTrip={isRoundTrip}
                    departureDate={departureDate}
                    returnDate={returnDate}
                    onDatesApplied={() => setDateError('')}
                    onCommitDeparture={(value) => dispatch(setDepartureDate(value))}
                    onCommitReturn={(value) => dispatch(setReturnDate(value))}
                />
            </div>

            <button
                type="submit"
                className={s.submit_btn}
                disabled={isTrainsLoading || isTrainsError}
            >
                {isTrainsLoading ? 'Loading trains…' : 'Ticket, Please!'}
            </button>
        </form>
    )
}