<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">Search meals by name</h1>

    <input
      v-model="keyword"
      type="text"
      placeholder="Search for meals, e.g. egg, salmon, chicken…"
      class="w-full rounded-lg border border-gray-200 shadow-sm px-4 py-3 mb-6 focus:border-brand-500 focus:ring-brand-500"
      @input="onKeywordChange"
    />

    <Meals :meals="meals" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import Meals from '../components/Meals.vue'

const store = useStore()
const route = useRoute()
const router = useRouter()

const keyword = ref(route.params.name || '')
const meals = computed(() => store.state.searchedMeals)

function onKeywordChange() {
  router.replace({ name: 'meals-by-name', params: { name: keyword.value || undefined } })
  if (keyword.value) {
    store.dispatch('searchMeals', keyword.value)
  } else {
    store.commit('setSearchedMeals', [])
  }
}

onMounted(() => {
  if (keyword.value) {
    store.dispatch('searchMeals', keyword.value)
  }
})

watch(
  () => route.params.name,
  (name) => {
    keyword.value = name || ''
  }
)
</script>
