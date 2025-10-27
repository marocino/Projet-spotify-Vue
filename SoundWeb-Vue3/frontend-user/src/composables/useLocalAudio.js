import { ref, computed } from 'vue'

/**
 * Composable pour gérer la lecture audio locale
 * Utilise l'API HTML5 Audio pour lire les fichiers MP3
 */

// État global partagé entre toutes les instances
const audio = ref(null)
const currentMusic = ref(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(1)
const errorMessage = ref(null)

export function useLocalAudio() {
  /**
   * Initialise le lecteur audio
   */
  const initAudio = () => {
    if (!audio.value) {
      audio.value = new Audio()

      // Événements audio
      audio.value.addEventListener('timeupdate', () => {
        currentTime.value = audio.value.currentTime
      })

      audio.value.addEventListener('loadedmetadata', () => {
        duration.value = audio.value.duration
      })

      audio.value.addEventListener('ended', () => {
        isPlaying.value = false
      })

      audio.value.addEventListener('play', () => {
        isPlaying.value = true
      })

      audio.value.addEventListener('pause', () => {
        isPlaying.value = false
      })
    }
  }

  /**
   * Joue une musique locale
   * @param {Object} music - Objet musique avec les propriétés file_name, title, etc.
   */
  const playMusic = async (music) => {
    initAudio()
    errorMessage.value = null

    try {
      // Si c'est une nouvelle musique
      if (!currentMusic.value || currentMusic.value.id !== music.id) {
        // Construire l'URL du fichier audio
        const audioUrl = `http://localhost:8000/uploads/musics/${music.file_name}`

        audio.value.src = audioUrl
        currentMusic.value = music
        currentTime.value = 0
      }

      await audio.value.play()
      isPlaying.value = true
    } catch (error) {
      console.error('Erreur lors de la lecture:', error)
      isPlaying.value = false

      // Message d'erreur plus clair - mais on garde currentMusic pour afficher le lecteur
      if (error.name === 'NotSupportedError' || error.name === 'NotFoundError') {
        errorMessage.value = `Le fichier audio "${music.file_name}" est introuvable. Veuillez ajouter des fichiers MP3 dans le dossier backend/public/uploads/musics/`
      } else {
        errorMessage.value = `Impossible de lire cette musique: ${error.message}`
      }
    }
  }

  /**
   * Met en pause la musique en cours
   */
  const pauseMusic = () => {
    if (audio.value) {
      audio.value.pause()
      isPlaying.value = false
    }
  }

  /**
   * Reprend la lecture
   */
  const resumeMusic = async () => {
    if (audio.value) {
      try {
        await audio.value.play()
        isPlaying.value = true
      } catch (error) {
        console.error('Erreur lors de la reprise:', error)
      }
    }
  }

  /**
   * Arrête complètement la lecture
   */
  const stopMusic = () => {
    if (audio.value) {
      audio.value.pause()
      audio.value.currentTime = 0
      isPlaying.value = false
    }
    currentMusic.value = null
    errorMessage.value = null
  }

  /**
   * Change le volume (0 à 1)
   * @param {number} value - Nouvelle valeur du volume
   */
  const setVolume = (value) => {
    if (audio.value) {
      audio.value.volume = value
      volume.value = value
    }
  }

  /**
   * Seek vers une position spécifique
   * @param {number} time - Temps en secondes
   */
  const seekTo = (time) => {
    if (audio.value) {
      audio.value.currentTime = time
    }
  }

  /**
   * Formate le temps en MM:SS
   * @param {number} seconds - Temps en secondes
   * @returns {string} - Temps formaté
   */
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  /**
   * Calcule le pourcentage de progression
   */
  const progress = computed(() => {
    if (!duration.value) return 0
    return (currentTime.value / duration.value) * 100
  })

  return {
    // État
    currentMusic,
    isPlaying,
    currentTime,
    duration,
    volume,
    progress,
    errorMessage,

    // Méthodes
    playMusic,
    pauseMusic,
    resumeMusic,
    stopMusic,
    setVolume,
    seekTo,
    formatTime,
  }
}
