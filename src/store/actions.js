import axiosClient from '../axiosClient'

export async function fetchRandomMeals({ commit }, count = 10) {
  const requests = Array.from({ length: count }).map(() =>
    axiosClient.get('/random.php')
  )
  const responses = await Promise.all(requests)
  const meals = responses
    .map((response) => response.data.meals && response.data.meals[0])
    .filter(Boolean)
  commit('setRandomMeals', meals)
}

export async function searchMeals({ commit }, keyword) {
  if (!keyword) {
    commit('setSearchedMeals', [])
    return
  }
  const response = await axiosClient.get(`/search.php?s=${encodeURIComponent(keyword)}`)
  commit('setSearchedMeals', response.data.meals)
}

export async function searchMealsByLetter({ commit }, letter) {
  const response = await axiosClient.get(`/search.php?f=${encodeURIComponent(letter)}`)
  commit('setMealsByLetter', response.data.meals)
}

export async function searchMealsByIngredient({ commit }, ingredient) {
  const response = await axiosClient.get(`/filter.php?i=${encodeURIComponent(ingredient)}`)
  commit('setMealsByIngredient', response.data.meals)
}

export async function fetchIngredients({ commit }) {
  const response = await axiosClient.get('/list.php?i=list')
  commit('setIngredients', response.data.meals)
}

export async function fetchMealDetails({ commit }, id) {
  const response = await axiosClient.get(`/lookup.php?i=${encodeURIComponent(id)}`)
  const meal = (response.data.meals && response.data.meals[0]) || {}
  commit('setMealDetails', meal)
}

export function chooseIngredient({ commit }, ingredient) {
  commit('setCurrentIngredient', ingredient)
}
