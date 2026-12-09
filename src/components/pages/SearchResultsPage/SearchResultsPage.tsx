/**
 * Результаты поиска: та же форма (данные уже в searchForm), промо и список поездов из Redux.
 */
import TicketsSearchForm from '../../search/TicketsSearchForm/TicketsSearchForm.tsx'
import TrainCardsContainer from '../../search-results/TrainCardsContainer/TrainCardsContainer.tsx'
import SearchResultsPromoContainer from '../../search-results/SearchResultsPromoContainer/SearchResultsPromoContainer.tsx'
import BookingPolicyLinks from '../../shared/BookingPolicyLinks/BookingPolicyLinks.tsx'
import s from './SearchResultsPage.module.css'

export default function SearchResultsPage() {
  return (
    <main className={s.page}>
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