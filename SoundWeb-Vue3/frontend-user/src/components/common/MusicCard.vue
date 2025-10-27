<script setup>
import { computed } from 'vue'
import { useMusicData } from '@/composables/useMusicData'

// Props
const props = defineProps({
  music: {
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

const { getGenreName, getAuthorName } = useMusicData()

/**
 * Gère le clic sur le bouton play/pause
 */
const handlePlayPause = () => {
  if (props.isPlaying) {
    emit('pause', props.music)
  } else {
    emit('play', props.music)
  }
}

/**
 * Récupère le nom du genre
 */
const genreName = computed(() => {
  return getGenreName(props.music.genre || props.music.id_genre)
})

/**
 * Récupère le nom de l'auteur
 */
const authorName = computed(() => {
  return getAuthorName(props.music.author || props.music.id_auteur)
})

/**
 * Récupère l'URL de l'image
 */
const imageUrl = computed(() => {
  return props.music.image || props.music.image_url || '/default-music.png'
})
</script>

<template>
  <div class="tw-bg-white tw-rounded-lg tw-shadow-md hover:tw-shadow-xl tw-transition-shadow tw-overflow-hidden tw-group">
    <!-- Image -->
    <div class="tw-relative tw-overflow-hidden tw-aspect-square">
      <img
        :src="imageUrl"
        :alt="music.title"
        class="tw-w-full tw-h-full tw-object-cover group-hover:tw-scale-110 tw-transition-transform tw-duration-300"
      />
      <!-- Overlay au survol -->
      <div class="tw-absolute tw-inset-0 tw-bg-black/50 tw-opacity-0 group-hover:tw-opacity-100 tw-transition-opacity tw-flex tw-items-center tw-justify-center">
        <button
          @click="handlePlayPause"
          class="tw-w-14 tw-h-14 tw-rounded-full tw-bg-primary tw-text-white tw-flex tw-items-center tw-justify-center hover:tw-scale-110 tw-transition-transform"
          :aria-label="isPlaying ? 'Pause' : 'Lecture'"
        >
          <i :class="isPlaying ? 'bi bi-pause-fill' : 'bi bi-play-fill'" class="tw-text-2xl"></i>
        </button>
      </div>

      <!-- Indicateur de lecture -->
      <div v-if="isPlaying" class="tw-absolute tw-top-2 tw-right-2 tw-bg-primary tw-text-white tw-rounded-full tw-p-2">
        <i class="bi bi-soundwave tw-text-sm tw-animate-pulse"></i>
      </div>
    </div>

    <!-- Informations -->
    <div class="tw-p-4">
      <h3 class="tw-font-semibold tw-text-gray-900 tw-truncate tw-mb-1">
        {{ music.title || music.name }}
      </h3>
      <p class="tw-text-sm tw-text-gray-600 tw-truncate">
        {{ authorName }}
      </p>
      <p class="tw-text-xs tw-text-gray-500 tw-mt-1">
        <span class="tw-inline-flex tw-items-center tw-px-2 tw-py-0.5 tw-rounded tw-bg-gray-100">
          {{ genreName }}
        </span>
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour la carte de musique */
</style>
