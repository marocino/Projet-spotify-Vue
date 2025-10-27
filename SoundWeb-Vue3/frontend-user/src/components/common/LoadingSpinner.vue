<script setup>
// Props
defineProps({
  size: {
    type: String,
    default: 'md', // 'sm', 'md', 'lg'
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  message: {
    type: String,
    default: 'Chargement en cours...'
  }
})

// Tailles du spinner
const sizeClasses = {
  sm: 'tw-w-6 tw-h-6',
  md: 'tw-w-12 tw-h-12',
  lg: 'tw-w-16 tw-h-16'
}
</script>

<template>
  <div class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-gap-4 tw-py-8">
    <!-- Spinner -->
    <div
      class="tw-border-4 tw-border-gray-200 tw-border-t-primary tw-rounded-full tw-animate-spin"
      :class="sizeClasses[size]"
      role="status"
      aria-label="Chargement"
    ></div>

    <!-- Message -->
    <p v-if="message" class="tw-text-gray-600 tw-text-center">
      {{ message }}
    </p>
  </div>
</template>

<style scoped>
.tw-border-t-primary {
  border-top-color: #155eef;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.tw-animate-spin {
  animation: spin 1s linear infinite;
}
</style>
