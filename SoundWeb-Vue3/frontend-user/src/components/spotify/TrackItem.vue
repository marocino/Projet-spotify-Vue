<script setup>
import { computed } from 'vue'

// Props
const props = defineProps({
  track: {
    type: Object,
    required: true
  },
  isPlaying: {
    type: Boolean,
    default: false
  }
})

// Émissions
const emit = defineEmits(['play', 'pause'])

/**
 * Gère le clic sur le bouton play/pause
 */
const handleTogglePlay = () => {
  if (props.isPlaying) {
    emit('pause', props.track)
  } else {
    emit('play', props.track)
  }
}

/**
 * Formate la durée en mm:ss
 */
const formatDuration = computed(() => {
  const minutes = Math.floor(props.track.duration_ms / 60000)
  const seconds = Math.floor((props.track.duration_ms % 60000) / 1000)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
})

/**
 * Récupère les noms des artistes
 */
const artistsNames = computed(() => {
  return props.track.artists.map(artist => artist.name).join(', ')
})

/**
 * Récupère l'image de l'album
 */
const albumImage = computed(() => {
  return props.track.album?.images?.[0]?.url || ''
})
</script>

<template>
  <div
    class="tw-flex tw-items-center tw-gap-4 tw-p-4 tw-rounded-lg tw-bg-white tw-shadow hover:tw-shadow-lg tw-transition-shadow tw-group"
    :class="{ 'tw-border-2 tw-border-primary': isPlaying }"
  >
    <!-- Image de l'album -->
    <div class="tw-relative tw-flex-shrink-0">
      <img
        :src="albumImage"
        :alt="track.album?.name"
        class="tw-w-16 tw-h-16 tw-rounded tw-object-cover"
      />
      <!-- Indicateur de lecture -->
      <div
        v-if="isPlaying"
        class="tw-absolute tw-inset-0 tw-bg-black/50 tw-rounded tw-flex tw-items-center tw-justify-center"
      >
        <i class="bi bi-soundwave tw-text-white tw-text-xl tw-animate-pulse"></i>
      </div>
    </div>

    <!-- Informations de la piste -->
    <div class="tw-flex-1 tw-min-w-0">
      <h4 class="tw-font-semibold tw-text-gray-900 tw-truncate">{{ track.name }}</h4>
      <p class="tw-text-sm tw-text-gray-600 tw-truncate">{{ artistsNames }}</p>
      <p class="tw-text-xs tw-text-gray-500 tw-truncate">{{ track.album?.name }}</p>
    </div>

    <!-- Durée -->
    <div class="tw-text-sm tw-text-gray-600 tw-hidden sm:tw-block">
      {{ formatDuration }}
    </div>

    <!-- Bouton Play/Pause -->
    <button
      @click="handleTogglePlay"
      class="tw-flex-shrink-0 tw-w-12 tw-h-12 tw-rounded-full tw-flex tw-items-center tw-justify-center tw-transition-colors"
      :class="isPlaying ? 'tw-bg-primary tw-text-white' : 'tw-bg-gray-200 tw-text-gray-700 group-hover:tw-bg-primary group-hover:tw-text-white'"
      :aria-label="isPlaying ? 'Pause' : 'Lecture'"
    >
      <i :class="isPlaying ? 'bi bi-pause-fill' : 'bi bi-play-fill'" class="tw-text-xl"></i>
    </button>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour l'élément de piste */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.tw-animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
