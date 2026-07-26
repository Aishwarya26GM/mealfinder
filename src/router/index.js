import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../components/DefaultLayout.vue'
import Home from '../views/Home.vue'
import MealsByName from '../views/MealsByName.vue'
import MealsByLetter from '../views/MealsByLetter.vue'
import Ingredients from '../views/Ingredients.vue'
import MealsByIngredient from '../views/MealsByIngredient.vue'
import MealDetails from '../views/MealDetails.vue'

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: '', name: 'home', component: Home },
      { path: 'search/:name?', name: 'meals-by-name', component: MealsByName },
      { path: 'letter/:letter', name: 'by-letter', component: MealsByLetter },
      { path: 'ingredients', name: 'ingredients', component: Ingredients },
      { path: 'ingredients/:ingredient', name: 'by-ingredient', component: MealsByIngredient },
      { path: 'meal/:id', name: 'meal-details', component: MealDetails },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
