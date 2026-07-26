export function mealIngredientList(state) {
  const meal = state.mealDetails
  if (!meal || !meal.idMeal) return []

  const list = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      list.push({
        id: i,
        ingredient: ingredient.trim(),
        measure: measure ? measure.trim() : '',
      })
    }
  }
  return list
}
