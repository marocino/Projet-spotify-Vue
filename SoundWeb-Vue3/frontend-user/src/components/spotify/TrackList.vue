<script setup>
import TrackItem from './TrackItem.vue'

// Props
const props = defineProps({
  tracks: {
    type: Array,
    default: () => []
  },
  currentPlayingTrackId: {
    type: String,
    default: null
  },
  hasMore: {
    type: Boolean,
    default: false
  }
})

// Émissions
const emit = defineEmits(['play', 'pause', 'load-more'])

/**
 * Vérifie si une piste est en cours de lecture
 */
const isTrackPlaying = (trackId) => {
  return trackId === props.currentPlayingTrackId
}

/**
 * Gère la lecture d'une piste
 */
const handlePlay = (track) => {
  emit('play', track)
}

/**
 * Gère la pause d'une piste
 */
const handlePause = (track) => {
  emit('pause', track)
}

/**
 * Gère le chargement de plus de résultats
 */
const handleLoadMore = () => {
  emit('load-more')
}
</script>

<template>
  <div class="tw-w-full tw-space-y-4">
    <!-- Message si aucune piste -->
    <div v-if="tracks.length === 0" class="tw-text-center tw-py-12">
      <i class="bi bi-music-note-beamed tw-text-6xl tw-text-gray-300"></i>
      <p class="tw-text-gray-500 tw-mt-4">Aucune piste trouvée</p>
      <p class="tw-text-sm tw-text-gray-400 tw-mt-2">
        Utilisez la barre de recherche pour trouver des musiques
      </p>
    </div>

    <!-- Liste des pistes -->
    <div v-else class="tw-space-y-3">
      <TrackItem
        v-for="track in tracks"
        :key="track.id"
        :track="track"
        :is-playing="isTrackPlaying(track.id)"
        @play="handlePlay"
        @pause="handlePause"
      />
    </div>

    <!-- Bouton Charger plus -->
    <div v-if="hasMore && tracks.length > 0" class="tw-text-center tw-pt-6">
      <button
        @click="handleLoadMore"
        class="btn tw-px-8 tw-py-3"
      >
        <i class="bi bi-arrow-down tw-mr-2"></i>
        Charger plus
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour la liste de pistes */
</style>
