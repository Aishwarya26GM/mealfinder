<template>
  <div class="meal-card bg-white rounded-xl shadow overflow-hidden flex flex-col">
    <router-link :to="{ name: 'meal-details', params: { id: meal.idMeal } }" class="block overflow-hidden">
      <img
        :src="meal.strMealThumb"
        :alt="meal.strMeal"
        class="meal-card-image w-full h-48 object-cover"
      />
    </router-link>

    <div class="p-4 flex flex-col flex-1">
      <h3 class="font-semibold text-lg mb-1">{{ meal.strMeal }}</h3>
      <p class="text-sm text-gray-500 flex-1 mb-3">
        {{ $filters.truncateWords(meal.strInstructions, 18) }}
      </p>

      <div class="flex items-center justify-between">
        <router-link
          :to="{ name: 'meal-details', params: { id: meal.idMeal } }"
          class="text-sm font-medium text-brand-600 hover:text-brand-700 hover:underline"
        >
          View recipe
        </router-link>
        <YoutubeButton :href="meal.strYoutube" />
      </div>
    </div>
  </div>
</template>

<script setup>
import YoutubeButton from './YoutubeButton.vue'

defineProps({
  meal: {
    type: Object,
    required: true,
  },
})
</script>
