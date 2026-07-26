<template>
  <a
    v-if="href"
    :href="href"
    target="_blank"
    rel="noopener"
    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border-2 border-transparent bg-brand-500 text-white hover:bg-brand-600 transition-colors"
  >
    <span aria-hidden="true">▶</span>
    <slot>YouTube</slot>
  </a>
</template>

<script setup>
defineProps({
  href: {
    type: String,
    default: '',
  },
})
</script>
