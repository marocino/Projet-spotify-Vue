<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

// Props
const props = defineProps({
  isAuthenticated: {
    type: Boolean,
    default: false
  }
})

// État local
const isMenuOpen = ref(false)
const router = useRouter()
const { logout } = useAuth()

/**
 * Bascule le menu mobile
 */
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

/**
 * Ferme le menu mobile
 */
const closeMenu = () => {
  isMenuOpen.value = false
}

/**
 * Gère la déconnexion
 */
const handleLogout = () => {
  logout()
  closeMenu()
}
</script>

<template>
  <header class="tw-bg-white tw-shadow-md tw-sticky tw-top-0 tw-z-50">
    <nav class="tw-container tw-mx-auto tw-px-4 tw-py-3">
      <div class="tw-flex tw-justify-between tw-items-center">
        <!-- Logo -->
        <RouterLink to="/" class="tw-flex tw-items-center tw-gap-2" @click="closeMenu">
          <i class="bi bi-music-note-beamed tw-text-2xl primary-text-color"></i>
          <span class="tw-text-xl tw-font-bold primary-text-color">SoundWeb</span>
        </RouterLink>

        <!-- Menu Desktop -->
        <div class="tw-hidden md:tw-flex tw-items-center tw-gap-4 lg:tw-gap-6">
          <RouterLink to="/" class="header-links tw-text-sm lg:tw-text-base">Accueil</RouterLink>

          <template v-if="!isAuthenticated">
            <RouterLink to="/connexion" class="header-links tw-text-sm lg:tw-text-base">Connexion</RouterLink>
            <RouterLink to="/inscription" class="btn tw-text-sm lg:tw-text-base tw-px-4 tw-py-2">Inscription</RouterLink>
          </template>

          <template v-else>
            <RouterLink to="/app" class="header-links tw-text-sm lg:tw-text-base">Lecteur</RouterLink>
            <button @click="handleLogout" class="btn tw-text-sm lg:tw-text-base tw-px-4 tw-py-2">
              <i class="bi bi-box-arrow-right tw-mr-2"></i>
              Déconnexion
            </button>
          </template>
        </div>

        <!-- Bouton Menu Mobile -->
        <button
          @click="toggleMenu"
          class="md:tw-hidden tw-text-2xl tw-cursor-pointer tw-p-2"
          :class="{ 'primary-text-color': isMenuOpen }"
        >
          <i :class="isMenuOpen ? 'bi bi-x' : 'bi bi-list'"></i>
        </button>
      </div>

      <!-- Menu Mobile Déroulant -->
      <Transition name="slide-fade">
        <div
          v-if="isMenuOpen"
          class="md:tw-hidden tw-mt-4 tw-pb-4 tw-border-t tw-border-gray-200 tw-pt-4"
        >
          <div class="tw-flex tw-flex-col tw-gap-3">
            <RouterLink to="/" class="mobile-link" @click="closeMenu">
              <i class="bi bi-house tw-mr-3"></i>
              Accueil
            </RouterLink>

            <template v-if="!isAuthenticated">
              <RouterLink to="/connexion" class="mobile-link" @click="closeMenu">
                <i class="bi bi-box-arrow-in-right tw-mr-3"></i>
                Connexion
              </RouterLink>
              <RouterLink to="/inscription" class="mobile-link" @click="closeMenu">
                <i class="bi bi-person-plus tw-mr-3"></i>
                Inscription
              </RouterLink>
            </template>

            <template v-else>
              <RouterLink to="/app" class="mobile-link" @click="closeMenu">
                <i class="bi bi-play-circle tw-mr-3"></i>
                Lecteur
              </RouterLink>
              <button @click="handleLogout" class="mobile-link tw-text-left tw-w-full">
                <i class="bi bi-box-arrow-right tw-mr-3"></i>
                Déconnexion
              </button>
            </template>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<style scoped>
/* Liens mobiles */
.mobile-link {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  color: #374151;
  font-weight: 500;
  transition: all 0.2s ease;
  background-color: transparent;
}

.mobile-link:hover {
  background-color: #f3f4f6;
  color: #155eef;
}

.mobile-link i {
  font-size: 1.25rem;
}

/* Animation du menu déroulant */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from {
  transform: translateY(-10px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>
