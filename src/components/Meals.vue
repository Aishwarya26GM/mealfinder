<template>
  <div v-if="meals && meals.length" class="grid grid-cols-1 md:grid-cols-3 gap-5">
    <MealItem v-for="meal in meals" :key="meal.idMeal" :meal="meal" />
  </div>
  <div v-else class="flex justify-center text-gray-500 py-16">
    No meals found. Try a different search.
  </div>
</template>

<script setup>
import MealItem from './MealItem.vue'

defineProps({
  meals: {
    type: Array,
    required: true,
  },
})
</script>
