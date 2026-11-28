import { type SubmitEvent, useEffect, useId, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import DateRangePicker from '../DateRangePicker/DateRangePicker.tsx'
import SelectInput from '../SelectInput/SelectInput.tsx'
import PersonIcon from './icons/PersonIcon.tsx'
import s from './TicketsSearchForm.module.css'
import type { HeaderPage } from '../Header/Header.tsx'
import { getStations } from '../../api/stationsAPI.ts'
import { useAppDispatch, useAppSelector } from '../../store/hook.ts'
import { setFrom, setTo } from '../../store/slices/searchCitiesSlice.ts'

interface Props {
    page: HeaderPage
}

export default function TicketsSearchForm({ page }: Props) {
    const tripRoundId = useId()
    const tripOneWayId = useId()
    const [passengers, setPassengers] = useState(1)
    const [isRoundTrip, setIsRoundTrip] = useState(true)

    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const from = useAppSelector((store) => store.searchCities.from)
    const to = useAppSelector((store) => store.searchCities.to)

    const { data: stations, isError, isLoading } = useQuery({
        queryKey: ['stations'],
        queryFn: getStations,
    })

    useEffect(() => {
        console.log('searchCities', { from, to })
    }, [from, to])

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        navigate('/search-results')
    }

    return (
        <form
            className={`${s.tickets_form} ${s[page]}`}
            onSubmit={handleSubmit}
        >
            <div className={s.trip_row}>
                <div className={s.trip_type}>
                    <label className={s.radio_label} htmlFor={tripRoundId}>
                        <input
                            id={tripRoundId}
                            className={s.radio_input}
                            type="radio"
                            name="trip_type"
                            value="round"
                            checked={isRoundTrip}
                            onChange={() => setIsRoundTrip(true)}
                        />
                        <span className={s.radio_mark}/>
                        Round trip
                    </label>
                    <label className={s.radio_label} htmlFor={tripOneWayId}>
                        <input
                            id={tripOneWayId}
                            className={s.radio_input}
                            type="radio"
                            name="trip_type"
                            value="one_way"
                            checked={!isRoundTrip}
                            onChange={() => setIsRoundTrip(false)}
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
                            onClick={() => setPassengers((n) => Math.max(1, n - 1))}
                            aria-label="Fewer passengers"
                        >
                            -
                        </button>
                        <span className={s.counter_value}>{passengers}</span>
                        <button
                            type="button"
                            className={s.counter_btn}
                            onClick={() => setPassengers((n) => Math.min(9, n + 1))}
                            aria-label="More passengers"
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>

            <div className={s.cities_row}>
                <SelectInput
                    label="Departure"
                    value={from}
                    stations={stations}
                    isLoading={isLoading}
                    isError={isError}
                    emptyOptionLabel="Your city/Station"
                    required
                    onChange={(value) => dispatch(setFrom(value))}
                />
                <SelectInput
                    label="Arrival"
                    value={to}
                    stations={stations}
                    isLoading={isLoading}
                    isError={isError}
                    emptyOptionLabel="Where to?"
                    required
                    onChange={(value) => dispatch(setTo(value))}
                />
            </div>

            <div className={s.dates_section}>
                <p className={s.dates_title}>Pick your lucky day</p>
                <DateRangePicker isRoundTrip={isRoundTrip}/>
            </div>

            <button type="submit" className={s.submit_btn}>
                Ticket, Please!
            </button>
        </form>
    )
}