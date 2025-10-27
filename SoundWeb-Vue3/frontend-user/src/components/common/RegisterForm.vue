<script setup>
import { ref, computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import ValidationService from '@/services/validationService'
import AlertMessage from './AlertMessage.vue'
import LoadingSpinner from './LoadingSpinner.vue'

// Composable d'authentification
const { register, isLoading, error, successMessage, clearMessages } = useAuth()

// État du formulaire
const formData = ref({
  email: '',
  password: '',
  confirmPassword: ''
})

// Erreurs de validation
const validationErrors = ref({
  email: '',
  password: '',
  confirmPassword: ''
})

/**
 * Valide le formulaire
 * @returns {boolean} - true si valide, false sinon
 */
const validateForm = () => {
  let isValid = true
  validationErrors.value = { email: '', password: '', confirmPassword: '' }

  // Validation de l'email
  if (!ValidationService.isNotEmpty(formData.value.email)) {
    validationErrors.value.email = 'L\'email est requis'
    isValid = false
  } else if (!ValidationService.isValidEmail(formData.value.email)) {
    validationErrors.value.email = ValidationService.getEmailErrorMessage()
    isValid = false
  }

  // Validation du mot de passe
  if (!ValidationService.isNotEmpty(formData.value.password)) {
    validationErrors.value.password = 'Le mot de passe est requis'
    isValid = false
  } else if (!ValidationService.isValidPassword(formData.value.password)) {
    validationErrors.value.password = ValidationService.getPasswordErrorMessage()
    isValid = false
  }

  // Validation de la confirmation du mot de passe
  if (!ValidationService.isNotEmpty(formData.value.confirmPassword)) {
    validationErrors.value.confirmPassword = 'La confirmation du mot de passe est requise'
    isValid = false
  } else if (!ValidationService.passwordsMatch(formData.value.password, formData.value.confirmPassword)) {
    validationErrors.value.confirmPassword = 'Les mots de passe ne correspondent pas'
    isValid = false
  }

  return isValid
}

/**
 * Gère la soumission du formulaire
 */
const handleSubmit = async () => {
  // Effacer les messages précédents
  clearMessages()

  // Valider le formulaire
  if (!validateForm()) {
    return
  }

  try {
    await register(formData.value.email, formData.value.password)
  } catch (err) {
    console.error('Erreur lors de l\'inscription:', err)
  }
}

/**
 * Classe CSS pour les inputs en fonction des erreurs
 */
const getInputClass = (field) => {
  return computed(() => {
    const baseClass = 'tw-w-full tw-rounded-lg tw-border tw-px-4 tw-py-3 tw-text-gray-900 tw-placeholder-gray-400 focus:tw-outline-none focus:tw-ring-2'
    if (validationErrors.value[field]) {
      return `${baseClass} input-error tw-border-red-500 focus:tw-border-red-500 focus:tw-ring-red-200`
    }
    return `${baseClass} tw-border-gray-300 focus:tw-border-primary focus:tw-ring-primary/20`
  })
}
</script>

<template>
  <div class="tw-overflow-hidden tw-rounded-2xl tw-bg-white tw-shadow-xl">
    <!-- En-tête -->
    <div class="tw-px-8 tw-pt-8">
      <h2 class="tw-text-center tw-text-2xl tw-font-bold tw-text-gray-900">Inscription</h2>
      <p class="tw-text-center tw-text-gray-600 tw-mt-2">
        Créez votre compte pour commencer
      </p>
    </div>

    <!-- Formulaire -->
    <div class="tw-p-8">
      <!-- Messages d'alerte -->
      <AlertMessage
        v-if="error"
        type="error"
        :message="error"
        @dismiss="clearMessages"
      />

      <AlertMessage
        v-if="successMessage"
        type="success"
        :message="successMessage"
        @dismiss="clearMessages"
      />

      <!-- Loader -->
      <LoadingSpinner v-if="isLoading" size="md" message="Inscription en cours..." />

      <!-- Formulaire d'inscription -->
      <form v-else class="tw-space-y-6" @submit.prevent="handleSubmit">
        <!-- Email -->
        <div class="tw-space-y-2">
          <label for="email" class="tw-text-sm tw-font-medium tw-text-gray-700">
            Adresse e-mail
          </label>
          <input
            id="email"
            v-model="formData.email"
            type="email"
            name="email"
            placeholder="votre@email.com"
            :class="getInputClass('email').value"
            required
            @input="validationErrors.email = ''"
          />
          <p v-if="validationErrors.email" class="tw-text-sm tw-text-red-600 tw-mt-1">
            {{ validationErrors.email }}
          </p>
        </div>

        <!-- Mot de passe -->
        <div class="tw-space-y-2">
          <label for="password" class="tw-text-sm tw-font-medium tw-text-gray-700">
            Mot de passe
          </label>
          <input
            id="password"
            v-model="formData.password"
            type="password"
            name="password"
            placeholder="Minimum 12 caractères"
            :class="getInputClass('password').value"
            required
            @input="validationErrors.password = ''"
          />
          <p v-if="validationErrors.password" class="tw-text-sm tw-text-red-600 tw-mt-1">
            {{ validationErrors.password }}
          </p>
          <p class="tw-text-xs tw-text-gray-500 tw-mt-1">
            Le mot de passe doit contenir au moins 12 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial (@$!%*?&)
          </p>
        </div>

        <!-- Confirmation du mot de passe -->
        <div class="tw-space-y-2">
          <label for="confirmPassword" class="tw-text-sm tw-font-medium tw-text-gray-700">
            Confirmation du mot de passe
          </label>
          <input
            id="confirmPassword"
            v-model="formData.confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="Confirmez votre mot de passe"
            :class="getInputClass('confirmPassword').value"
            required
            @input="validationErrors.confirmPassword = ''"
          />
          <p v-if="validationErrors.confirmPassword" class="tw-text-sm tw-text-red-600 tw-mt-1">
            {{ validationErrors.confirmPassword }}
          </p>
        </div>

        <!-- Bouton d'inscription -->
        <button
          type="submit"
          class="tw-w-full tw-transform tw-rounded-lg tw-bg-primary tw-px-4 tw-py-3 tw-text-sm tw-font-semibold tw-text-white tw-transition-all hover:tw-bg-primary/90 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-primary focus:tw-ring-offset-2 active:tw-scale-[0.98]"
          :disabled="isLoading"
        >
          S'inscrire
        </button>
      </form>

      <!-- Lien de connexion -->
      <div class="tw-mt-6 tw-text-center">
        <RouterLink to="/connexion" class="tw-text-sm tw-text-primary hover:tw-text-primary/80">
          Déjà un compte ? Connectez-vous
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour le formulaire d'inscription */
.input-error {
  border-color: #ef4444 !important;
}
</style>
