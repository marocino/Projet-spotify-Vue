<script setup>
import { ref } from 'vue'

// Émissions
const emit = defineEmits(['search'])

// État local
const searchQuery = ref('')

/**
 * Gère la recherche
 */
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value.trim())
  }
}

/**
 * Gère la touche Entrée
 */
const handleKeydown = (event) => {
  if (event.key === 'Enter') {
    handleSearch()
  }
}
</script>

<template>
  <div class="tw-w-full tw-max-w-2xl tw-mx-auto">
    <div class="tw-relative">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Rechercher une musique, un artiste..."
        class="tw-w-full tw-px-6 tw-py-4 tw-pr-14 tw-text-lg tw-rounded-full tw-border-2 tw-border-gray-300 focus:tw-border-primary focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-primary/20 tw-transition-all"
        @keydown="handleKeydown"
      />
      <button
        @click="handleSearch"
        class="tw-absolute tw-right-2 tw-top-1/2 tw-transform tw--translate-y-1/2 tw-bg-primary tw-text-white tw-w-10 tw-h-10 tw-rounded-full tw-flex tw-items-center tw-justify-center hover:tw-bg-primary/90 tw-transition-colors"
        aria-label="Rechercher"
      >
        <i class="bi bi-search"></i>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour la barre de recherche */
</style>
