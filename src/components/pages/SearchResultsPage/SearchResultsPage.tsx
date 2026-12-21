/**
 * Результаты поиска: та же форма, промо и поезда по выбранным станциям и дате.
 */
import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import TicketsSearchForm from '../../search/TicketsSearchForm/TicketsSearchForm.tsx'
import TrainCardsContainer from '../../search-results/TrainCardsContainer/TrainCardsContainer.tsx'
import SearchResultsPromoContainer from '../../search-results/SearchResultsPromoContainer/SearchResultsPromoContainer.tsx'
import BookingPolicyLinks from '../../shared/BookingPolicyLinks/BookingPolicyLinks.tsx'
import { getStations } from '../../../api/stationsAPI.ts'
import { getTrains } from '../../../api/trainsAPI.ts'
import { searchTrains } from '../../../utils/searchTrains.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import {
  setTrains,
  setTrainsError,
  setTrainsLoading,
} from '../../../store/slices/searchResultsSlice.ts'
import s from './SearchResultsPage.module.css'

export default function SearchResultsPage() {
  const dispatch = useAppDispatch()
  const { from, to, departureDate } = useAppSelector((state) => state.searchForm)

  const stationsQuery = useQuery({
    queryKey: ['stations'],
    queryFn: getStations,
  })
  const trainsQuery = useQuery({
    queryKey: ['trains'],
    queryFn: getTrains,
    // Большой JSON — не перекачиваем в сессии
    staleTime: Infinity,
  })

  // Query (справочники) + форма → выдача в Redux для карточек
  useEffect(() => {
    // Прямой заход на URL без даты в store
    if (!departureDate) {
      return
    }

    if (stationsQuery.isLoading || trainsQuery.isLoading) {
      dispatch(setTrainsLoading(true))
      return
    }

    if (stationsQuery.isError || trainsQuery.isError || !trainsQuery.data || !stationsQuery.data) {
      dispatch(setTrainsError('Failed to load trains. Please try again.'))
      return
    }

    dispatch(
      setTrains(
        searchTrains({
          trains: trainsQuery.data,
          stations: stationsQuery.data,
          fromCode: from,
          toCode: to,
          departureDate,
        }),
      ),
    )
  }, [
    departureDate,
    dispatch,
    from,
    stationsQuery.data,
    stationsQuery.isError,
    stationsQuery.isLoading,
    to,
    trainsQuery.data,
    trainsQuery.isError,
    trainsQuery.isLoading,
  ])

  return (
    <main className={s.page} data-node-id="271-3264">
      <section className={s.search_section}>
        <h1 className={s.title}>Search Results</h1>
        <TicketsSearchForm page="all_pages" />
      </section>

      <SearchResultsPromoContainer />

      <section className={s.trains_section} aria-labelledby="available-trains-heading">
        <h2 id="available-trains-heading" className={s.trains_title}>
          Available Trains
        </h2>
        <TrainCardsContainer />
      </section>

      <div className={s.policies}>
        <BookingPolicyLinks />
      </div>
    </main>
  )
}
