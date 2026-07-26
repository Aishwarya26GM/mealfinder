<template>
  <header class="bg-white shadow-md h-16 sticky top-0 z-10">
    <div class="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
      <router-link :to="{ name: 'home' }" active-class="" class="inline-flex items-center h-full gap-2 font-bold text-lg text-brand-600">
        <span class="text-2xl">🍲</span>
        MealFinder
      </router-link>

      <nav class="flex items-center gap-1 h-full">
        <router-link
          :to="{ name: 'meals-by-name' }"
          class="inline-flex items-center h-full px-4 text-sm font-medium text-gray-600 hover:bg-brand-100 hover:text-brand-700 transition-colors"
        >
          Search meals
        </router-link>
        <router-link
          :to="{ name: 'by-letter', params: { letter: 'a' } }"
          class="inline-flex items-center h-full px-4 text-sm font-medium text-gray-600 hover:bg-brand-100 hover:text-brand-700 transition-colors"
        >
          Meals by letter
        </router-link>
        <router-link
          :to="{ name: 'ingredients' }"
          class="inline-flex items-center h-full px-4 text-sm font-medium text-gray-600 hover:bg-brand-100 hover:text-brand-700 transition-colors"
        >
          Meals by ingredient
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.router-link-active {
  color: #c2410c;
  background-color: #ffedd5;
}
</style>
