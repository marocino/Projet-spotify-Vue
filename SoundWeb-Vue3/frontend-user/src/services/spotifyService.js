import axios from 'axios'

/**
 * Service pour interagir avec l'API Spotify
 * Gère la lecture, la pause et la recherche de musiques
 */

class SpotifyService {
  constructor(accessToken) {
    if (!accessToken) {
      throw new Error("Token d'accès Spotify manquant !")
    }
    this.accessToken = accessToken
    this.spotifyClient = axios.create({
      baseURL: 'https://api.spotify.com/v1',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    })
  }

  /**
   * Joue une piste Spotify
   * @param {string} uri - URI de la piste Spotify (ex: spotify:track:...)
   * @param {string} deviceId - ID de l'appareil de lecture (optionnel)
   * @returns {Promise} - Réponse de l'API Spotify
   */
  async playTrack(uri, deviceId = null) {
    try {
      const url = deviceId ? `/me/player/play?device_id=${deviceId}` : '/me/player/play'
      const response = await this.spotifyClient.put(url, {
        uris: [uri],
      })
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Met en pause la lecture en cours
   * @param {string} deviceId - ID de l'appareil de lecture (optionnel)
   * @returns {Promise} - Réponse de l'API Spotify
   */
  async pauseTrack(deviceId = null) {
    try {
      const url = deviceId ? `/me/player/pause?device_id=${deviceId}` : '/me/player/pause'
      const response = await this.spotifyClient.put(url)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Recherche des pistes sur Spotify
   * @param {string} query - Terme de recherche
   * @param {number} limit - Nombre de résultats (défaut: 10)
   * @returns {Promise} - Liste des pistes trouvées
   */
  async searchTracks(query, limit = 10) {
    try {
      const response = await this.spotifyClient.get('/search', {
        params: {
          q: query,
          type: 'track',
          limit: limit,
        },
      })
      return response.data.tracks.items
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Transfère la lecture vers un appareil spécifique
   * @param {string} deviceId - ID de l'appareil cible
   * @returns {Promise} - Réponse de l'API Spotify
   */
  async transferPlayback(deviceId) {
    try {
      const response = await this.spotifyClient.put('/me/player', {
        device_ids: [deviceId],
        play: false,
      })
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Récupère les appareils disponibles
   * @returns {Promise} - Liste des appareils
   */
  async getDevices() {
    try {
      const response = await this.spotifyClient.get('/me/player/devices')
      return response.data.devices
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Récupère l'état actuel de la lecture
   * @returns {Promise} - État de la lecture
   */
  async getPlaybackState() {
    try {
      const response = await this.spotifyClient.get('/me/player')
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Gère les erreurs des requêtes Spotify
   * @param {Error} error - Erreur Axios
   * @returns {string} - Message d'erreur formaté
   */
  handleError(error) {
    if (error.response) {
      const status = error.response.status
      const message = error.response.data?.error?.message || 'Erreur Spotify'

      switch (status) {
        case 401:
          return 'Token Spotify expiré ou invalide. Veuillez vous reconnecter.'
        case 403:
          return 'Accès refusé. Vérifiez vos permissions Spotify.'
        case 404:
          return 'Ressource non trouvée.'
        case 429:
          return 'Trop de requêtes. Veuillez patienter.'
        default:
          return message
      }
    } else if (error.request) {
      return 'Impossible de contacter l\'API Spotify'
    } else {
      return error.message || 'Une erreur est survenue'
    }
  }
}

export default SpotifyService
