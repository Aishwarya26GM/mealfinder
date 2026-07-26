<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <Navbar />
    <main class="flex-1 w-full">
      <div class="max-w-6xl mx-auto px-4 py-8">
        <router-view />
      </div>
    </main>
    <footer class="text-center text-sm text-gray-400 py-6">
      Recipe data courtesy of the free
      <a href="https://www.themealdb.com/" target="_blank" class="underline hover:text-brand-600">TheMealDB</a>
      API &middot; built with Vue 3 &amp; Tailwind CSS
    </footer>
  </div>
</template>

<script setup>
import Navbar from './Navbar.vue'
</script>
