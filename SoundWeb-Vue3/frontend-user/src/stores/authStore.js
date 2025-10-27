import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * Store Pinia pour la gestion de l'authentification
 * Centralise l'état d'authentification de l'utilisateur
 */

export const useAuthStore = defineStore('auth', () => {
  // État
  const user = ref(null)
  const token = ref(localStorage.getItem('authToken') || null)
  const isAuthenticated = computed(() => !!token.value)

  /**
   * Définit le token d'authentification
   * @param {string} newToken - Nouveau token JWT
   */
  function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('authToken', newToken)
  }

  /**
   * Définit les informations de l'utilisateur
   * @param {Object} userData - Données de l'utilisateur
   */
  function setUser(userData) {
    user.value = userData
  }

  /**
   * Efface l'authentification (déconnexion)
   */
  function clearAuth() {
    user.value = null
    token.value = null
    localStorage.removeItem('authToken')
    localStorage.removeItem('spotifyToken')
  }

  /**
   * Initialise l'authentification depuis le localStorage
   */
  function initAuth() {
    const storedToken = localStorage.getItem('authToken')
    if (storedToken) {
      token.value = storedToken
    }
  }

  return {
    // État
    user,
    token,
    isAuthenticated,

    // Actions
    setToken,
    setUser,
    clearAuth,
    initAuth,
  }
})
