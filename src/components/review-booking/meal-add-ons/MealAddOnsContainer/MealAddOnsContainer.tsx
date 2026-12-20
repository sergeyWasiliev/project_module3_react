/**
 * Сетка блюд. Какие id уже в заказе — список addedIds из bookingDraft.
 * Клик вызывает onToggleMeal, родитель делает dispatch(toggleMealId).
 */
import { useCallback } from 'react'
import MealAddOnCard from '../MealAddOnCard/MealAddOnCard.tsx'
import { MEAL_ADD_ON_ITEMS } from './mealAddOnItems.ts'
import s from './MealAddOnsContainer.module.css'

export interface MealAddOnsContainerProps {
  addedIds: readonly string[]
  onToggleMeal: (id: string) => void
}

export default function MealAddOnsContainer({
  addedIds,
  onToggleMeal,
}: MealAddOnsContainerProps) {
  const toggleMeal = useCallback(
    (id: string) => {
      onToggleMeal(id)
    },
    [onToggleMeal],
  )

  return (
    <section className={s.container} aria-label="Meals">
      <div className={s.carousel}>
        <div className={s.grid}>
          {MEAL_ADD_ON_ITEMS.map((item) => (
            <MealAddOnCard
              key={item.id}
              item={item}
              isAdded={addedIds.includes(item.id)}
              onToggle={() => toggleMeal(item.id)}
            />
          ))}
        </div>
      </div>

      <button type="button" className={s.view_more}>
        View more &gt;
      </button>
    </section>
  )
}