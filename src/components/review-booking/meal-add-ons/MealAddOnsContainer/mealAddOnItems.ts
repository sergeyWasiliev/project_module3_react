/**
 * Меню блюд: id, название, цена, картинка.
 * id — то, что хранится в bookingDraft.addedMealIds.
 */
import mealPaneerImage from '../../../../media/meal-paneer-tikka.png'
import mealChickenImage from '../../../../media/meal-tandoori-chicken.png'
import mealParathaImage from '../../../../media/meal-aloo-paratha.png'
import { formatRupee } from '../../../../utils/formatRupee.ts'

export interface MealAddOnItem {
  id: string
  name: string
  amount: number
  price: string
  imageSrc: string
}

export const MEAL_ADD_ON_ITEMS: MealAddOnItem[] = [
  {
    id: 'paneer-tikka-rice-bowl',
    name: 'Paneer Tikka Rice Bowl - Mini',
    amount: 180,
    price: formatRupee(180),
    imageSrc: mealPaneerImage,
  },
  {
    id: 'grilled-tandoori-chicken',
    name: 'Grilled Tandoori Chicken with dry fruits',
    amount: 500,
    price: formatRupee(500),
    imageSrc: mealChickenImage,
  },
  {
    id: 'aloo-paratha-curd-meal',
    name: 'Aloo Paratha Curd Meal (2 pcs)',
    amount: 120,
    price: formatRupee(120),
    imageSrc: mealParathaImage,
  },
]