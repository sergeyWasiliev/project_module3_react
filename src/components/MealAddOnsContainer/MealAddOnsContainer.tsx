import { useCallback, useState } from 'react'
import MealAddOnCard from '../MealAddOnCard/MealAddOnCard.tsx'
import { MEAL_ADD_ON_ITEMS } from './mealAddOnItems.ts'
import s from './MealAddOnsContainer.module.css'

export default function MealAddOnsContainer() {
  const [addedIds, setAddedIds] = useState<Set<string>>(() => new Set())

  const toggleMeal = useCallback((id: string) => {
    setAddedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  return (
    <section className={s.container} aria-label="Meals">
      <div className={s.carousel}>
        <div className={s.grid}>
          {MEAL_ADD_ON_ITEMS.map((item) => (
            <MealAddOnCard
              key={item.id}
              item={item}
              isAdded={addedIds.has(item.id)}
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