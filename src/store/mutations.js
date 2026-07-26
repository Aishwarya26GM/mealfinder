export function setRandomMeals(state, meals) {
  state.randomMeals = meals || []
}

export function setSearchedMeals(state, meals) {
  state.searchedMeals = meals || []
}

export function setMealsByLetter(state, meals) {
  state.mealsByLetter = meals || []
}

export function setMealsByIngredient(state, meals) {
  state.mealsByIngredient = meals || []
}

export function setIngredients(state, ingredients) {
  state.ingredients = ingredients || []
}

export function setCurrentIngredient(state, ingredient) {
  state.currentIngredient = ingredient
}

export function setMealDetails(state, meal) {
  state.mealDetails = meal || {}
}
