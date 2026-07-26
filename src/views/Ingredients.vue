<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">Browse by ingredient</h1>

    <input
      v-model="keyword"
      type="text"
      placeholder="Filter ingredients, e.g. chicken, pork, avocado…"
      class="w-full rounded-lg border border-gray-200 shadow-sm px-4 py-3 mb-6 focus:border-brand-500 focus:ring-brand-500"
    />

    <div v-if="loading" class="flex justify-center text-gray-400 py-16">Loading ingredients…</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      <router-link
        v-for="ingredient in filteredIngredients"
        :key="ingredient.idIngredient"
        :to="{ name: 'by-ingredient', params: { ingredient: ingredient.strIngredient } }"
        @click="chooseIngredient(ingredient)"
        class="block bg-white rounded-lg shadow p-3 hover:bg-brand-50 transition-colors"
      >
        <h3 class="font-semibold capitalize">{{ ingredient.strIngredient }}</h3>
      </router-link>

      <p v-if="!filteredIngredients.length" class="col-span-full text-center text-gray-500 py-16">
        No ingredients match "{{ keyword }}".
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const keyword = ref('')
const loading = ref(true)

const ingredients = computed(() => store.state.ingredients)

const filteredIngredients = computed(() => {
  if (!keyword.value) return ingredients.value
  const term = keyword.value.toLowerCase()
  return ingredients.value.filter((ingredient) =>
    (ingredient.strIngredient || '').toLowerCase().includes(term)
  )
})

function chooseIngredient(ingredient) {
  store.dispatch('chooseIngredient', ingredient.strIngredient)
}

onMounted(async () => {
  loading.value = true
  await store.dispatch('fetchIngredients')
  loading.value = false
})
</script>
