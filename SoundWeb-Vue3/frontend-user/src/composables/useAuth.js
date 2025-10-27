import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ApiService from '@/services/apiService'

/**
 * Composable pour la gestion de l'authentification
 * Gère la connexion, l'inscription et la déconnexion
 */

export function useAuth() {
  const router = useRouter()

  // État réactif
  const isLoading = ref(false)
  const error = ref(null)
  const successMessage = ref(null)

  // Propriété calculée pour vérifier si l'utilisateur est authentifié
  const isAuthenticated = computed(() => {
    return !!localStorage.getItem('authToken')
  })

  /**
   * Connexion utilisateur
   * @param {string} email - Email de l'utilisateur
   * @param {string} password - Mot de passe de l'utilisateur
   */
  const login = async (email, password) => {
    isLoading.value = true
    error.value = null
    successMessage.value = null

    try {
      const response = await ApiService.loginUser(email, password)

      // Sauvegarder le token JWT
      if (response.token) {
        localStorage.setItem('authToken', response.token)
      }

      // Rediriger vers l'app
      successMessage.value = 'Connexion réussie ! Redirection...'

      setTimeout(() => {
        router.push('/app')
      }, 500)

      return response
    } catch (err) {
      error.value = err
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Inscription d'un nouvel utilisateur
   * @param {string} email - Email de l'utilisateur
   * @param {string} password - Mot de passe de l'utilisateur
   */
  const register = async (email, password) => {
    isLoading.value = true
    error.value = null
    successMessage.value = null

    try {
      const response = await ApiService.registerUser(email, password)
      successMessage.value = response.message || 'Inscription réussie ! Vous pouvez maintenant vous connecter.'

      // Rediriger vers la page de connexion après 2 secondes
      setTimeout(() => {
        router.push('/connexion')
      }, 2000)

      return response
    } catch (err) {
      error.value = err
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Déconnexion utilisateur
   */
  const logout = () => {
    // Supprimer les tokens
    localStorage.removeItem('authToken')
    localStorage.removeItem('spotifyToken')

    // Rediriger vers la page d'accueil
    router.push('/')
  }

  /**
   * Vérifier si le token est toujours valide
   */
  const checkToken = () => {
    const token = localStorage.getItem('authToken')
    return !!token
  }

  /**
   * Efface les messages d'erreur et de succès
   */
  const clearMessages = () => {
    error.value = null
    successMessage.value = null
  }

  return {
    // État
    isLoading,
    error,
    successMessage,
    isAuthenticated,

    // Méthodes
    login,
    register,
    logout,
    checkToken,
    clearMessages,
  }
}
