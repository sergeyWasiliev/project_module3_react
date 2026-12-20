/**
 * Список карточек поездов.
 * Читает уже отфильтрованный trainsSearchResults из Redux.
 */
import s from './TrainCardsContainer.module.css'
import { useAppSelector } from '../../../store/hook.ts'
import TrainCard from "../TrainCard/TrainCard.tsx";

export default function TrainCardsContainer() {
    const { trains, loading, error } = useAppSelector(store => store.trainsSearchResults);

    if (loading) {
        return <p className={s.status}>Loading trains…</p>
    }

    if (error) {
        return <p className={s.status}>{error}</p>
    }

    if (trains.length === 0) {
        return <p className={s.status}>No trains found for this route and date.</p>
    }

  return (
    <div className={s.container}>
        {
            trains.map(el =>
                <TrainCard key={el.id} {...el}/>)
        }
    </div>
  )
}
