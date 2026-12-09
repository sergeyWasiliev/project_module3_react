/**
 * Блок «Boarding Details»: поезд, класс, время и станции.
 * На review это отдельная карточка. На payment и success тот же блок без своей рамки (embedded).
 */
import s from './BoardingDetailsCard.module.css'
import type { Train, TrainClass } from '../../../types/trainsTypes.ts'

export interface BoardingDetailsCardProps {
  train: Train
  travelClass: TrainClass
  embedded?: boolean
}

export default function BoardingDetailsCard({
  train,
  travelClass,
  embedded = false,
}: BoardingDetailsCardProps) {
  const { id, name, departure, duration, arrival } = train
  const rootClassName = embedded ? s.embedded : s.card
  const RootTag = embedded ? 'div' : 'article'

  return (
    <RootTag className={rootClassName}>
      <h2 className={s.title}>Boarding Details</h2>

      <div className={s.details}>
        <div className={s.train_row}>
          <p className={s.train_name}>
            {id} - {name}
          </p>
          <p className={s.class_quota}>
            Class {travelClass.type} &amp; {travelClass.fareType} Quota
          </p>
        </div>

        <div className={s.route_row}>
          <div className={s.station_block}>
            <p className={s.station_date}>{departure.date}</p>
            <p className={s.station_lines}>
              <span className={s.station_time}>{departure.time}</span>
              <br />
              {departure.station} - {departure.code}
            </p>
          </div>

          <p className={s.duration}>{duration}</p>

          <div className={`${s.station_block} ${s.station_block_end}`}>
            <p className={s.station_date}>{arrival.date}</p>
            <p className={s.station_lines}>
              <span className={s.station_time}>{arrival.time}</span>
              <br />
              {arrival.station} - {arrival.code}
            </p>
          </div>
        </div>
      </div>
    </RootTag>
  )
}