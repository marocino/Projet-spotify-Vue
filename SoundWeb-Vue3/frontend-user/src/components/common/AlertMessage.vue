<script setup>
import { computed } from 'vue'

// Props
const props = defineProps({
  type: {
    type: String,
    default: 'info', // 'success', 'error', 'warning', 'info'
    validator: (value) => ['success', 'error', 'warning', 'info'].includes(value)
  },
  message: {
    type: String,
    required: true
  },
  dismissible: {
    type: Boolean,
    default: true
  }
})

// Émissions
const emit = defineEmits(['dismiss'])

// Classes CSS en fonction du type
const alertClasses = computed(() => {
  const baseClasses = 'tw-p-4 tw-rounded-lg tw-mb-4 tw-flex tw-items-start tw-gap-3'

  const typeClasses = {
    success: 'tw-bg-green-100 tw-text-green-800 tw-border tw-border-green-300',
    error: 'tw-bg-red-100 tw-text-red-800 tw-border tw-border-red-300',
    warning: 'tw-bg-yellow-100 tw-text-yellow-800 tw-border tw-border-yellow-300',
    info: 'tw-bg-blue-100 tw-text-blue-800 tw-border tw-border-blue-300'
  }

  return `${baseClasses} ${typeClasses[props.type]}`
})

// Icône en fonction du type
const icon = computed(() => {
  const icons = {
    success: 'bi-check-circle-fill',
    error: 'bi-exclamation-circle-fill',
    warning: 'bi-exclamation-triangle-fill',
    info: 'bi-info-circle-fill'
  }

  return icons[props.type]
})

/**
 * Ferme l'alerte
 */
const handleDismiss = () => {
  emit('dismiss')
}
</script>

<template>
  <div :class="alertClasses" role="alert">
    <!-- Icône -->
    <i :class="`bi ${icon} tw-text-xl tw-flex-shrink-0 tw-mt-0.5`"></i>

    <!-- Message -->
    <div class="tw-flex-1">
      <p class="tw-font-medium">{{ message }}</p>
    </div>

    <!-- Bouton de fermeture -->
    <button
      v-if="dismissible"
      @click="handleDismiss"
      class="tw-flex-shrink-0 tw-text-xl hover:tw-opacity-70 tw-transition-opacity"
      aria-label="Fermer"
    >
      <i class="bi bi-x-lg"></i>
    </button>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour les alertes */
</style>
