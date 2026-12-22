/**
 * Карточка одного блюда на review-booking: фото, название, цена, кнопка Add to Ticket / Remove.
 * Список выбранных блюд не ведёт —  по клику вызывается onToggle, по isAdded только меняется вид кнопки.
 */
import s from './MealAddOnCard.module.css'
import type { MealAddOnItem } from '../MealAddOnsContainer/mealAddOnItems.ts'

export interface MealAddOnCardProps {
  item: MealAddOnItem
  isAdded: boolean
  onToggle: () => void
}

export default function MealAddOnCard({
  item,
  isAdded,
  onToggle,
}: MealAddOnCardProps) {
  const { name, price, imageSrc } = item

  return (
    <article className={s.card}>
      <div className={s.image_wrap}>
        <img className={s.image} src={imageSrc} alt="" />
      </div>

      <div className={s.body}>
        <h3 className={s.name}>{name}</h3>
        <p className={s.price}>{price}</p>
        <button
          type="button"
          className={`${s.action} ${isAdded ? s.action_remove : s.action_add}`}
          onClick={onToggle}
        >
          {isAdded ? 'Remove' : 'Add to Ticket'}
        </button>
      </div>
    </article>
  )
}