<template>
  <div v-if="loading" class="flex justify-center text-gray-400 py-16">Loading recipe…</div>

  <div v-else-if="meal.idMeal" class="max-w-3xl mx-auto">
    <h1 class="text-4xl font-bold mb-5">{{ meal.strMeal }}</h1>

    <img :src="meal.strMealThumb" :alt="meal.strMeal" class="w-full max-w-[800px] mx-auto rounded-xl shadow mb-6" />

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
      <div class="bg-white rounded-lg shadow px-4 py-2 text-center">
        <strong class="block text-xs uppercase text-gray-400">Category</strong>
        <span class="text-lg">{{ meal.strCategory }}</span>
      </div>
      <div class="bg-white rounded-lg shadow px-4 py-2 text-center">
        <strong class="block text-xs uppercase text-gray-400">Area</strong>
        <span class="text-lg">{{ meal.strArea }}</span>
      </div>
      <div class="bg-white rounded-lg shadow px-4 py-2 text-center">
        <strong class="block text-xs uppercase text-gray-400">Tags</strong>
        <span class="text-lg">{{ meal.strTags || '—' }}</span>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 bg-white rounded-xl shadow p-6 mb-6">
      <div>
        <h2 class="text-xl font-semibold mb-3">Ingredients</h2>
        <ul class="space-y-1">
          <li v-for="item in ingredientList" :key="item.id" class="text-gray-700">
            {{ item.ingredient }}
          </li>
        </ul>
      </div>
      <div>
        <h2 class="text-xl font-semibold mb-3">Measures</h2>
        <ul class="space-y-1">
          <li v-for="item in ingredientList" :key="item.id" class="text-gray-700">
            {{ item.measure || '—' }}
          </li>
        </ul>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow p-6 mb-6">
      <h2 class="text-xl font-semibold mb-3">Instructions</h2>
      <p class="whitespace-pre-line text-gray-700 leading-relaxed">{{ meal.strInstructions }}</p>
    </div>

    <div class="flex items-center gap-3">
      <YoutubeButton :href="meal.strYoutube">Watch on YouTube</YoutubeButton>
      <a
        v-if="meal.strSource"
        :href="meal.strSource"
        target="_blank"
        rel="noopener"
        class="text-sm font-medium text-brand-600 hover:underline"
      >
        View original source
      </a>
    </div>
  </div>

  <div v-else class="text-center text-gray-500 py-16">Recipe not found.</div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import YoutubeButton from '../components/YoutubeButton.vue'

const store = useStore()
const route = useRoute()
const loading = ref(true)

const meal = computed(() => store.state.mealDetails)
const ingredientList = computed(() => store.getters.mealIngredientList)

async function loadMeal() {
  loading.value = true
  await store.dispatch('fetchMealDetails', route.params.id)
  loading.value = false
}

onMounted(loadMeal)
watch(() => route.params.id, loadMeal)
</script>
