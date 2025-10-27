import { defineStore } from 'pinia'
import { ref } from 'vue'
import ApiService from '@/services/apiService'

/**
 * Store Pinia pour la gestion des musiques locales
 * Gère la liste des musiques disponibles sur le backend
 */

export const useMusicsStore = defineStore('musics', () => {
  // État
  const musics = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * Récupère toutes les musiques depuis l'API
   */
  async function fetchMusics() {
    isLoading.value = true
    error.value = null

    try {
      const response = await ApiService.getAllMusics()
      musics.value = response.Musics || response.musics || response || []
    } catch (err) {
      error.value = err
      console.error('Erreur lors de la récupération des musiques:', err)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Ajoute une musique à la liste
   * @param {Object} music - Musique à ajouter
   */
  function addMusic(music) {
    musics.value.push(music)
  }

  /**
   * Supprime une musique de la liste
   * @param {number} musicId - ID de la musique à supprimer
   */
  function removeMusic(musicId) {
    musics.value = musics.value.filter((music) => music.id !== musicId)
  }

  /**
   * Met à jour une musique dans la liste
   * @param {number} musicId - ID de la musique à mettre à jour
   * @param {Object} updatedData - Données mises à jour
   */
  function updateMusic(musicId, updatedData) {
    const index = musics.value.findIndex((music) => music.id === musicId)
    if (index !== -1) {
      musics.value[index] = { ...musics.value[index], ...updatedData }
    }
  }

  /**
   * Récupère une musique par son ID
   * @param {number} musicId - ID de la musique
   * @returns {Object|null} - Musique trouvée ou null
   */
  function getMusicById(musicId) {
    return musics.value.find((music) => music.id === musicId) || null
  }

  /**
   * Efface la liste des musiques
   */
  function clearMusics() {
    musics.value = []
  }

  return {
    // État
    musics,
    isLoading,
    error,

    // Actions
    fetchMusics,
    addMusic,
    removeMusic,
    updateMusic,
    getMusicById,
    clearMusics,
  }
})
