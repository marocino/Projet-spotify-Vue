import { ref, onMounted, onUnmounted } from 'vue'
import SpotifyService from '@/services/spotifyService'

/**
 * Composable pour l'intégration du lecteur Spotify
 * Gère l'initialisation du player, la lecture, la pause et la recherche
 */

export function useSpotify() {
  // État réactif
  const accessToken = ref(null)
  const player = ref(null)
  const deviceId = ref(null)
  const isPlayerReady = ref(false)
  const currentTrack = ref(null)
  const isPlaying = ref(false)
  const spotifyService = ref(null)
  const error = ref(null)

  /**
   * Initialise le lecteur Spotify Web Playback SDK
   */
  const initializePlayer = () => {
    return new Promise((resolve, reject) => {
      // Vérifier si le SDK est chargé
      if (!window.Spotify) {
        error.value = 'Spotify SDK non chargé'
        reject(new Error('Spotify SDK non chargé'))
        return
      }

      if (!accessToken.value) {
        error.value = 'Token Spotify manquant'
        reject(new Error('Token Spotify manquant'))
        return
      }

      // Créer une instance du player
      player.value = new window.Spotify.Player({
        name: 'SoundWeb Player',
        getOAuthToken: (cb) => {
          cb(accessToken.value)
        },
        volume: 0.5,
      })

      // Événement: Erreur
      player.value.addListener('initialization_error', ({ message }) => {
        error.value = `Erreur d'initialisation: ${message}`
        console.error('Initialization Error:', message)
      })

      player.value.addListener('authentication_error', ({ message }) => {
        error.value = `Erreur d'authentification Spotify: ${message}. Veuillez vous reconnecter.`
        console.error('Authentication Error:', message)
        // Token expiré, rediriger vers la page de connexion
        localStorage.removeItem('spotifyToken')
        localStorage.removeItem('authToken')
        setTimeout(() => {
          window.location.href = '/connexion'
        }, 3000)
      })

      player.value.addListener('account_error', ({ message }) => {
        error.value = `Erreur de compte Spotify: ${message}. Vérifiez que vous utilisez un compte Spotify Premium.`
        console.error('Account Error:', message)
      })

      player.value.addListener('playback_error', ({ message }) => {
        error.value = `Erreur de lecture: ${message}`
        console.error('Playback Error:', message)
      })

      // Événement: Player prêt
      player.value.addListener('ready', ({ device_id }) => {
        console.log('Ready with Device ID', device_id)
        deviceId.value = device_id
        isPlayerReady.value = true

        // Transférer la lecture vers ce dispositif
        if (spotifyService.value) {
          spotifyService.value.transferPlayback(device_id)
        }

        resolve(device_id)
      })

      // Événement: Player non disponible
      player.value.addListener('not_ready', ({ device_id }) => {
        console.log('Device ID has gone offline', device_id)
        isPlayerReady.value = false
      })

      // Événement: Changement d'état du player
      player.value.addListener('player_state_changed', (state) => {
        if (!state) return

        currentTrack.value = state.track_window.current_track
        isPlaying.value = !state.paused

        console.log('Currently Playing', currentTrack.value)
        console.log('Position in Song', state.position)
        console.log('Duration of Song', state.duration)
      })

      // Connecter le player
      player.value.connect().then((success) => {
        if (success) {
          console.log('The Web Playback SDK successfully connected to Spotify!')
        } else {
          error.value = 'Échec de connexion au SDK'
          reject(new Error('Échec de connexion au SDK'))
        }
      })
    })
  }

  /**
   * Définit le token d'accès Spotify
   * @param {string} token - Token d'accès Spotify
   */
  const setAccessToken = (token) => {
    accessToken.value = token
    localStorage.setItem('spotifyToken', token)
    spotifyService.value = new SpotifyService(token)
  }

  /**
   * Récupère le token d'accès depuis l'URL (callback OAuth)
   */
  const getAccessTokenFromUrl = () => {
    const hash = window.location.hash
      .substring(1)
      .split('&')
      .reduce((initial, item) => {
        let parts = item.split('=')
        initial[parts[0]] = decodeURIComponent(parts[1])
        return initial
      }, {})

    // Nettoyer l'URL
    window.location.hash = ''

    return hash.access_token
  }

  /**
   * Joue une piste Spotify
   * @param {string} uri - URI de la piste Spotify
   */
  const playTrack = async (uri) => {
    if (!spotifyService.value || !deviceId.value) {
      error.value = 'Player non initialisé'
      return
    }

    try {
      await spotifyService.value.playTrack(uri, deviceId.value)
      isPlaying.value = true
    } catch (err) {
      error.value = err
      console.error('Erreur lors de la lecture:', err)
    }
  }

  /**
   * Met en pause la lecture en cours
   */
  const pauseTrack = async () => {
    if (!spotifyService.value || !deviceId.value) {
      error.value = 'Player non initialisé'
      return
    }

    try {
      await spotifyService.value.pauseTrack(deviceId.value)
      isPlaying.value = false
    } catch (err) {
      error.value = err
      console.error('Erreur lors de la pause:', err)
    }
  }

  /**
   * Bascule entre lecture et pause
   */
  const togglePlayPause = async () => {
    if (!player.value) return

    player.value.togglePlay().then(() => {
      console.log('Toggled playback!')
    })
  }

  /**
   * Recherche des pistes sur Spotify
   * @param {string} query - Terme de recherche
   * @param {number} limit - Nombre de résultats
   * @returns {Promise<Array>} - Liste des pistes
   */
  const searchTracks = async (query, limit = 10) => {
    if (!spotifyService.value) {
      error.value = 'Service Spotify non initialisé'
      return []
    }

    try {
      const tracks = await spotifyService.value.searchTracks(query, limit)
      return tracks
    } catch (err) {
      error.value = err
      console.error('Erreur lors de la recherche:', err)
      return []
    }
  }

  /**
   * Nettoie le player lors de la destruction du composant
   */
  const cleanup = () => {
    if (player.value) {
      player.value.disconnect()
      console.log('Player disconnected')
    }
  }

  // Nettoyer le player lors de la destruction
  onUnmounted(() => {
    cleanup()
  })

  return {
    // État
    accessToken,
    player,
    deviceId,
    isPlayerReady,
    currentTrack,
    isPlaying,
    error,

    // Méthodes
    setAccessToken,
    getAccessTokenFromUrl,
    initializePlayer,
    playTrack,
    pauseTrack,
    togglePlayPause,
    searchTracks,
    cleanup,
  }
}
