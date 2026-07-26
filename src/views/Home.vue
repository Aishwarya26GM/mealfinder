<template>
  <div>
    <div class="mb-8 text-center">
      <h1 class="text-4xl font-bold mb-2">
        Discover your next <span class="text-brand-600">meal</span>
      </h1>
      <p class="text-gray-500">10 random recipes, freshly shuffled every time you load this page.</p>
    </div>

    <div v-if="loading" class="flex justify-center text-gray-400 py-16">Loading random meals…</div>
    <Meals v-else :meals="meals" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import Meals from '../components/Meals.vue'

const store = useStore()
const loading = ref(true)

const meals = computed(() => store.state.randomMeals)

onMounted(async () => {
  loading.value = true
  await store.dispatch('fetchRandomMeals', 10)
  loading.value = false
})
</script>
