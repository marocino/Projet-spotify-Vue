<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useMusicsStore } from '@/stores/musicsStore'
import { useLocalAudio } from '@/composables/useLocalAudio'
import TheHeader from '@/components/common/TheHeader.vue'
import MusicCard from '@/components/common/MusicCard.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import AlertMessage from '@/components/common/AlertMessage.vue'

const router = useRouter()
const authStore = useAuthStore()
const musicsStore = useMusicsStore()

// Composable Audio Local
const {
  currentMusic,
  isPlaying: isPlayingLocal,
  currentTime,
  duration,
  progress,
  errorMessage,
  playMusic,
  pauseMusic,
  resumeMusic,
  stopMusic,
  seekTo,
  formatTime
} = useLocalAudio()

/**
 * Initialisation au montage du composant
 */
onMounted(async () => {
  // Vérifier l'authentification
  if (!authStore.isAuthenticated) {
    router.push('/connexion')
    return
  }

  // Charger les musiques locales
  if (musicsStore.musics.length === 0) {
    await musicsStore.fetchMusics()
  }
})

/**
 * Gère la lecture d'une musique locale
 */
const handlePlayLocalMusic = async (music) => {
  try {
    await playMusic(music)
  } catch (err) {
    console.error('Erreur lors de la lecture:', err)
  }
}

/**
 * Gère la pause d'une musique locale
 */
const handlePauseLocalMusic = () => {
  pauseMusic()
}

/**
 * Vérifie si une musique est en cours de lecture
 */
const isLocalMusicPlaying = (musicId) => {
  return isPlayingLocal.value && currentMusic.value?.id === musicId
}
</script>

<template>
  <div class="tw-flex tw-flex-col tw-min-h-screen tw-bg-gray-50">
    <!-- Header -->
    <TheHeader :is-authenticated="authStore.isAuthenticated" />

    <!-- Contenu principal -->
    <main class="tw-container tw-mx-auto tw-px-4 tw-py-6 md:tw-py-8">
      <!-- Titre -->
      <div class="tw-text-center tw-mb-6 md:tw-mb-8">
        <h1 class="tw-text-3xl md:tw-text-4xl tw-font-bold tw-text-gray-900 tw-mb-2">
          Ma Bibliothèque Musicale
        </h1>
        <p class="tw-text-sm md:tw-text-base tw-text-gray-600">
          Écoutez vos musiques préférées
        </p>
      </div>

      <!-- Contenu Musiques locales -->
      <div class="tw-space-y-6 md:tw-space-y-8">
        <!-- Loader -->
        <LoadingSpinner
          v-if="musicsStore.isLoading"
          size="md"
          message="Chargement des musiques..."
        />

        <!-- Erreur -->
        <AlertMessage
          v-else-if="musicsStore.error"
          type="error"
          :message="musicsStore.error"
        />

        <!-- Grille de musiques -->
        <div
          v-else-if="musicsStore.musics.length > 0"
          class="tw-grid tw-grid-cols-2 sm:tw-grid-cols-3 md:tw-grid-cols-4 lg:tw-grid-cols-5 xl:tw-grid-cols-6 tw-gap-3 md:tw-gap-4 lg:tw-gap-6"
        >
          <MusicCard
            v-for="music in musicsStore.musics"
            :key="music.id"
            :music="music"
            :is-playing="isLocalMusicPlaying(music.id)"
            @play="handlePlayLocalMusic"
            @pause="handlePauseLocalMusic"
          />
        </div>

        <!-- Message si aucune musique -->
        <div v-else class="tw-text-center tw-py-12">
          <i class="bi bi-music-note-beamed tw-text-4xl md:tw-text-6xl tw-text-gray-300"></i>
          <p class="tw-text-sm md:tw-text-base tw-text-gray-500 tw-mt-4">Aucune musique disponible</p>
        </div>
      </div>

      <!-- Lecteur Audio Local (barre fixe en bas) -->
      <div
        v-if="currentMusic"
        class="tw-fixed tw-bottom-0 tw-left-0 tw-right-0 tw-bg-gradient-to-r tw-from-purple-600 tw-to-blue-600 tw-shadow-2xl tw-p-3 md:tw-p-4 tw-z-50"
      >
        <div class="tw-container tw-mx-auto tw-max-w-screen-xl">
          <!-- Informations et contrôles -->
          <div class="tw-flex tw-items-center tw-gap-2 md:tw-gap-4 tw-mb-2 md:tw-mb-3">
            <!-- Image de la musique -->
            <img
              :src="currentMusic.image_url"
              :alt="currentMusic.title"
              class="tw-w-12 tw-h-12 md:tw-w-16 md:tw-h-16 tw-rounded tw-shadow-lg tw-flex-shrink-0"
            />

            <!-- Informations de la piste -->
            <div class="tw-flex-1 tw-min-w-0">
              <h4 class="tw-font-semibold tw-text-white tw-truncate tw-text-sm md:tw-text-lg">
                {{ currentMusic.title }}
              </h4>
              <p class="tw-text-xs md:tw-text-sm tw-text-purple-100 tw-truncate">
                {{ currentMusic.id_auteur }}
              </p>
            </div>

            <!-- Contrôles de lecture -->
            <div class="tw-flex tw-items-center tw-gap-2 md:tw-gap-4">
              <!-- Bouton Play/Pause -->
              <button
                @click="isPlayingLocal ? pauseMusic() : resumeMusic()"
                class="tw-w-10 tw-h-10 md:tw-w-12 md:tw-h-12 tw-rounded-full tw-bg-white tw-text-purple-600 tw-flex tw-items-center tw-justify-center hover:tw-scale-110 tw-transition-transform tw-shadow-lg"
              >
                <i :class="isPlayingLocal ? 'bi bi-pause-fill' : 'bi bi-play-fill'" class="tw-text-xl md:tw-text-2xl"></i>
              </button>

              <!-- Bouton Stop -->
              <button
                @click="stopMusic()"
                class="tw-w-8 tw-h-8 md:tw-w-10 md:tw-h-10 tw-rounded-full tw-bg-white/20 tw-text-white tw-flex tw-items-center tw-justify-center hover:tw-bg-white/30 tw-transition-colors"
              >
                <i class="bi bi-stop-fill tw-text-base md:tw-text-lg"></i>
              </button>
            </div>
          </div>

          <!-- Message d'erreur -->
          <div v-if="errorMessage" class="tw-mb-2 md:tw-mb-3 tw-p-2 md:tw-p-3 tw-bg-red-500 tw-text-white tw-rounded-lg tw-flex tw-items-start tw-gap-2">
            <i class="bi bi-exclamation-triangle-fill tw-text-lg md:tw-text-xl tw-flex-shrink-0"></i>
            <div class="tw-flex-1">
              <p class="tw-text-xs md:tw-text-sm tw-font-medium">{{ errorMessage }}</p>
            </div>
          </div>

          <!-- Barre de progression -->
          <div v-if="!errorMessage" class="tw-flex tw-items-center tw-gap-2 md:tw-gap-3 tw-text-white tw-text-xs md:tw-text-sm">
            <!-- Temps actuel -->
            <span class="tw-font-mono tw-text-xs md:tw-text-sm">{{ formatTime(currentTime) }}</span>

            <!-- Barre de progression -->
            <div class="tw-flex-1 tw-relative tw-h-1 md:tw-h-2 tw-bg-white/20 tw-rounded-full tw-overflow-hidden tw-cursor-pointer"
                 @click="(e) => {
                   const rect = e.currentTarget.getBoundingClientRect()
                   const x = e.clientX - rect.left
                   const percent = x / rect.width
                   seekTo(duration * percent)
                 }">
              <div
                class="tw-absolute tw-inset-y-0 tw-left-0 tw-bg-white tw-rounded-full tw-transition-all"
                :style="{ width: progress + '%' }"
              ></div>
            </div>

            <!-- Durée totale -->
            <span class="tw-font-mono tw-text-xs md:tw-text-sm">{{ formatTime(duration) }}</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour la page du lecteur */
</style>
