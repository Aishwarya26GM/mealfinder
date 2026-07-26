<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">Meals by first letter</h1>

    <div class="flex flex-wrap justify-center gap-2 mb-8">
      <router-link
        v-for="letter in letters"
        :key="letter"
        :to="{ name: 'by-letter', params: { letter } }"
        class="letter-chip w-9 h-9 inline-flex items-center justify-center rounded-full font-semibold uppercase bg-white shadow text-gray-600 hover:bg-brand-500 hover:text-white"
        :class="{ 'bg-brand-500 text-white': route.params.letter === letter }"
      >
        {{ letter }}
      </router-link>
    </div>

    <Meals :meals="meals" />
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import Meals from '../components/Meals.vue'

const letters = 'abcdefghijklmnopqrstuvwxyz'.split('')

const store = useStore()
const route = useRoute()

const meals = computed(() => store.state.mealsByLetter)

function fetchMeals() {
  store.dispatch('searchMealsByLetter', route.params.letter)
}

onMounted(fetchMeals)

watch(() => route.params.letter, fetchMeals)
</script>
