<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 capitalize">
      Meals with <span class="text-brand-600">{{ route.params.ingredient }}</span>
    </h1>

    <Meals :meals="meals" />
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import Meals from '../components/Meals.vue'

const store = useStore()
const route = useRoute()

const meals = computed(() => store.state.mealsByIngredient)

function fetchMeals() {
  store.dispatch('searchMealsByIngredient', route.params.ingredient)
}

onMounted(fetchMeals)

watch(() => route.params.ingredient, fetchMeals)
</script>
