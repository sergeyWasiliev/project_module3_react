import mealPaneerImage from '../../media/meal-paneer-tikka.png'
import mealChickenImage from '../../media/meal-tandoori-chicken.png'
import mealParathaImage from '../../media/meal-aloo-paratha.png'

export interface MealAddOnItem {
  id: string
  name: string
  price: string
  imageSrc: string
}

export const MEAL_ADD_ON_ITEMS: MealAddOnItem[] = [
  {
    id: 'paneer-tikka-rice-bowl',
    name: 'Paneer Tikka Rice Bowl - Mini',
    price: '₹200.00',
    imageSrc: mealPaneerImage,
  },
  {
    id: 'grilled-tandoori-chicken',
    name: 'Grilled Tandoori Chicken with dry fruits',
    price: '₹500.00',
    imageSrc: mealChickenImage,
  },
  {
    id: 'aloo-paratha-curd-meal',
    name: 'Aloo Paratha Curd Meal (2 pcs)',
    price: '₹120.00',
    imageSrc: mealParathaImage,
  },
]