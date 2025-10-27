import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * Store Pinia pour la gestion de l'état Spotify
 * Centralise l'état du lecteur Spotify et des pistes
 */

export const useSpotifyStore = defineStore('spotify', () => {
  // État
  const accessToken = ref(localStorage.getItem('spotifyToken') || null)
  const player = ref(null)
  const deviceId = ref(null)
  const isPlayerReady = ref(false)
  const currentTrack = ref(null)
  const isPlaying = ref(false)
  const searchResults = ref([])
  const displayedResults = ref([])
  const trackPlayingState = ref({}) // {trackId: true/false} pour suivre l'état de chaque piste
  const itemsPerPage = ref(6)
  const currentPage = ref(0)

  /**
   * Définit le token d'accès Spotify
   * @param {string} token - Token d'accès Spotify
   */
  function setAccessToken(token) {
    accessToken.value = token
    localStorage.setItem('spotifyToken', token)
  }

  /**
   * Définit l'instance du player Spotify
   * @param {Object} playerInstance - Instance du Spotify Player
   */
  function setPlayer(playerInstance) {
    player.value = playerInstance
  }

  /**
   * Définit l'ID du dispositif de lecture
   * @param {string} id - ID du dispositif
   */
  function setDeviceId(id) {
    deviceId.value = id
  }

  /**
   * Définit l'état de préparation du player
   * @param {boolean} ready - État de préparation
   */
  function setPlayerReady(ready) {
    isPlayerReady.value = ready
  }

  /**
   * Définit la piste en cours de lecture
   * @param {Object} track - Piste Spotify
   */
  function setCurrentTrack(track) {
    currentTrack.value = track
  }

  /**
   * Définit l'état de lecture
   * @param {boolean} playing - État de lecture (true = en cours, false = pause)
   */
  function setIsPlaying(playing) {
    isPlaying.value = playing
  }

  /**
   * Définit les résultats de recherche
   * @param {Array} results - Résultats de recherche Spotify
   */
  function setSearchResults(results) {
    searchResults.value = results
    currentPage.value = 0
    updateDisplayedResults()
  }

  /**
   * Met à jour les résultats affichés selon la pagination
   */
  function updateDisplayedResults() {
    const start = 0
    const end = (currentPage.value + 1) * itemsPerPage.value
    displayedResults.value = searchResults.value.slice(start, end)
  }

  /**
   * Charge plus de résultats (pagination)
   */
  function loadMore() {
    currentPage.value++
    updateDisplayedResults()
  }

  /**
   * Définit l'état de lecture d'une piste spécifique
   * @param {string} trackId - ID de la piste
   * @param {boolean} playing - État de lecture
   */
  function setTrackPlayingState(trackId, playing) {
    trackPlayingState.value[trackId] = playing
  }

  /**
   * Efface l'état du lecteur Spotify
   */
  function clearSpotify() {
    accessToken.value = null
    player.value = null
    deviceId.value = null
    isPlayerReady.value = false
    currentTrack.value = null
    isPlaying.value = false
    searchResults.value = []
    displayedResults.value = []
    trackPlayingState.value = {}
    localStorage.removeItem('spotifyToken')
  }

  /**
   * Réinitialise les résultats de recherche
   */
  function clearSearchResults() {
    searchResults.value = []
    displayedResults.value = []
    currentPage.value = 0
    trackPlayingState.value = {}
  }

  return {
    // État
    accessToken,
    player,
    deviceId,
    isPlayerReady,
    currentTrack,
    isPlaying,
    searchResults,
    displayedResults,
    trackPlayingState,
    itemsPerPage,
    currentPage,

    // Actions
    setAccessToken,
    setPlayer,
    setDeviceId,
    setPlayerReady,
    setCurrentTrack,
    setIsPlaying,
    setSearchResults,
    updateDisplayedResults,
    loadMore,
    setTrackPlayingState,
    clearSpotify,
    clearSearchResults,
  }
})
