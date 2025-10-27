<script setup>
// Footer de l'application SoundWeb
</script>

<template>
  <footer class="tw-bg-gray-100 tw-py-8 tw-mt-auto">
    <div class="tw-container tw-mx-auto tw-px-4">
      <div class="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-8">
        <!-- À propos -->
        <div>
          <h3 class="tw-text-lg tw-font-bold tw-mb-4 primary-text-color">À propos de SoundWeb</h3>
          <p class="tw-text-gray-600">
            Plateforme de streaming musical intégrant Spotify pour une expérience d'écoute optimale.
          </p>
        </div>

        <!-- Liens rapides -->
        <div>
          <h3 class="tw-text-lg tw-font-bold tw-mb-4 primary-text-color">Liens rapides</h3>
          <ul class="tw-space-y-2">
            <li>
              <a href="/" class="footer-link">Accueil</a>
            </li>
            <li>
              <a href="/connexion" class="footer-link">Connexion</a>
            </li>
            <li>
              <a href="/inscription" class="footer-link">Inscription</a>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="tw-text-lg tw-font-bold tw-mb-4 primary-text-color">Contact</h3>
          <ul class="tw-space-y-2">
            <li class="tw-flex tw-items-center tw-gap-2">
              <i class="bi bi-envelope"></i>
              <span class="tw-text-gray-600">contact@soundweb.com</span>
            </li>
            <li class="tw-flex tw-items-center tw-gap-2">
              <i class="bi bi-telephone"></i>
              <span class="tw-text-gray-600">+33 1 23 45 67 89</span>
            </li>
          </ul>

          <!-- Réseaux sociaux -->
          <div class="tw-flex tw-gap-4 tw-mt-4">
            <a href="#" class="tw-text-2xl footer-link">
              <i class="bi bi-facebook"></i>
            </a>
            <a href="#" class="tw-text-2xl footer-link">
              <i class="bi bi-twitter"></i>
            </a>
            <a href="#" class="tw-text-2xl footer-link">
              <i class="bi bi-instagram"></i>
            </a>
            <a href="#" class="tw-text-2xl footer-link">
              <i class="bi bi-linkedin"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="tw-border-t tw-border-gray-300 tw-mt-8 tw-pt-6 tw-text-center">
        <p class="tw-text-gray-600">
          &copy; {{ new Date().getFullYear() }} SoundWeb. Tous droits réservés.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Styles personnalisés pour le footer */
</style>
