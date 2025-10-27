<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import TheHeader from '@/components/common/TheHeader.vue'
import RegisterForm from '@/components/common/RegisterForm.vue'

const authStore = useAuthStore()
const router = useRouter()

// Rediriger vers /app si déjà connecté
onMounted(() => {
  if (authStore.isAuthenticated) {
    router.push('/app')
  }
})
</script>

<template>
  <div class="tw-flex tw-flex-col tw-min-h-screen tw-bg-gray-50">
    <!-- Header -->
    <TheHeader :is-authenticated="authStore.isAuthenticated" />

    <!-- Formulaire d'inscription -->
    <section class="tw-flex tw-min-h-screen tw-items-center tw-justify-center tw-p-4">
      <div class="tw-w-full tw-max-w-md">
        <RegisterForm />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Styles personnalisés pour la page d'inscription */
</style>
