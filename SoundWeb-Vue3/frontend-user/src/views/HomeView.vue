<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import TheHeader from '@/components/common/TheHeader.vue'
import TheFooter from '@/components/common/TheFooter.vue'

const authStore = useAuthStore()

// Données de la page d'accueil
const stats = ref({
  users: 25,
  hours: 400
})

const features = ref([
  {
    icon: 'bi-boombox-fill',
    title: 'Qualité Audio Exceptionnelle',
    description: 'Profitez d\'une qualité audio exceptionnelle grâce à notre technologie de pointe. Chaque morceau est encodé en haute résolution pour vous offrir une expérience d\'écoute immersive.'
  },
  {
    icon: 'bi-award-fill',
    title: 'Application Récompensée',
    description: 'Notre application a été récompensée à plusieurs reprises pour sa qualité sonore exceptionnelle. Grâce à notre technologie audio avancée, chaque morceau est restitué avec une clarté et une précision inégalées.'
  },
  {
    icon: 'bi-book-fill',
    title: 'Un Catalogue Riche',
    description: 'Explorez un catalogue riche et diversifié qui répond à tous vos goûts musicaux. Avec des millions de titres disponibles, notre plateforme vous offre un accès illimité à une vaste collection de genres musicaux.'
  },
  {
    icon: 'bi-fire',
    title: 'Toujours En Tendance',
    description: 'Nous suivons de près les dernières sorties. Grâce à notre catalogue mises à jour régulièrement, nos recommandations personnalisées et nos exclusivités, vous ne manquerez jamais les morceaux qui font le buzz.'
  }
])

const testimonials = ref([
  {
    name: 'Trich B',
    image: '/src/assets/images/people/women.jpg',
    text: 'Cette application est tout simplement incroyable ! La qualité audio est exceptionnelle et le catalogue est si riche que je découvre de nouveaux morceaux tous les jours. Je recommande vivement cette plateforme à tous les amateurs de musique !'
  },
  {
    name: 'John B',
    image: '/src/assets/images/people/man.jpg',
    text: 'Je suis absolument ravi de cette application ! La qualité sonore est impeccable et le catalogue est tellement varié que je trouve toujours quelque chose de nouveau à écouter.'
  },
  {
    name: 'Mante',
    image: '/src/assets/images/people/man2.jpg',
    text: 'L\'interface de cette application est tout simplement révolutionnaire ! Elle est intuitive, fluide et incroyablement facile à utiliser. La navigation est un jeu d\'enfant, et les fonctionnalités sont parfaitement intégrées.'
  }
])

const pricingPlans = ref([
  {
    name: 'Gratuit',
    price: '0€',
    period: '/mois',
    features: [
      'Accès limité au catalogue',
      'Publicités',
      'Qualité audio standard',
      'Lecture aléatoire uniquement'
    ]
  },
  {
    name: 'Premium',
    price: '9.99€',
    period: '/mois',
    featured: true,
    features: [
      'Accès illimité au catalogue complet',
      'Sans publicités',
      'Qualité audio haute résolution',
      'Téléchargements hors ligne',
      'Lecture à la demande'
    ]
  }
])

onMounted(() => {
  // Initialiser les animations GSAP ici si nécessaire
})
</script>

<template>
  <div class="tw-flex tw-flex-col tw-min-h-screen tw-bg-white">
    <!-- Header -->
    <TheHeader :is-authenticated="authStore.isAuthenticated" />

    <!-- Hero Section -->
    <section class="tw-relative tw-flex tw-min-h-screen tw-w-full tw-max-w-full tw-flex-col tw-overflow-hidden max-lg:tw-p-4 max-md:tw-mt-16">
      <div class="tw-flex tw-h-full tw-min-h-screen tw-w-full tw-justify-center tw-gap-6 tw-p-[5%] max-xl:tw-items-center max-lg:tw-flex-col">
        <!-- Texte -->
        <div class="tw-flex tw-flex-col tw-justify-center">
          <div class="tw-text-5xl tw-font-semibold tw-uppercase tw-leading-[80px] max-lg:tw-text-4xl max-md:tw-leading-snug">
            <span>Écoutez instantanément</span>
            <br />
            <span class="primary-text-color">Les meilleurs morceaux</span>
          </div>

          <div class="tw-mt-10 tw-max-w-[450px] tw-p-2 tw-text-justify max-lg:tw-max-w-full">
            Écoutez instantanément des centaines de morceaux en libre accès de créateurs de renom et de créateurs indépendants.
            Que vous soyez fan de musique classique, de rock, de jazz ou de tout autre genre,
            notre plateforme vous offre une expérience musicale riche et diversifiée.
          </div>

          <div class="tw-mt-4 tw-flex tw-items-center tw-gap-4 tw-overflow-hidden tw-p-2">
            <RouterLink to="/connexion" class="btn tw-transition-transform tw-duration-300 hover:tw-scale-105">
              Commencer
            </RouterLink>
            <a href="#pricing" class="btn !tw-bg-[#c8cbf984] !tw-text-primary tw-transition-transform tw-duration-300 hover:tw-scale-105">
              <span>En savoir plus</span>
            </a>
          </div>
        </div>

        <!-- Image -->
        <div class="tw-flex tw-w-full tw-max-w-[50%] tw-justify-center tw-items-center tw-overflow-hidden max-lg:tw-max-w-full">
          <div class="tw-flex tw-max-h-[580px] tw-min-h-[450px] tw-min-w-[350px] tw-max-w-[650px] tw-overflow-hidden max-lg:tw-h-fit max-lg:tw-max-h-[320px] max-lg:tw-min-h-[180px] max-lg:tw-w-[320px] max-lg:tw-min-w-[320px]">
            <img src="/src/assets/images/home/Music-amico.svg" alt="Music illustration" class="tw-h-full tw-w-full tw-object-contain" />
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="tw-relative tw-flex tw-w-full tw-max-w-full tw-flex-col tw-justify-center tw-items-center tw-overflow-hidden tw-p-6" id="numbers">
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-8">
        <h3 class="tw-text-3xl tw-font-semibold">Quelques Chiffres</h3>
        <div class="tw-flex tw-w-full tw-justify-center tw-gap-10 max-md:tw-flex-col tw-items-center">
          <div class="tw-text-center">
            <div class="tw-text-6xl max-lg:tw-text-4xl tw-font-bold primary-text-color">
              {{ stats.users }}k+
            </div>
            <div class="tw-text-xl tw-font-medium tw-text-gray-800 tw-mt-2">
              Utilisateurs
            </div>
          </div>
          <div class="tw-text-center">
            <div class="tw-text-6xl max-lg:tw-text-4xl tw-font-bold primary-text-color">
              {{ stats.hours }}+
            </div>
            <div class="tw-text-xl tw-font-medium tw-text-gray-800 tw-mt-2">
              Heures d'écoutes
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="tw-relative tw-flex tw-w-full tw-max-w-full tw-flex-col tw-justify-center tw-items-center tw-overflow-hidden tw-p-6 tw-py-16" id="features">
      <div class="tw-mt-8 tw-flex tw-flex-col tw-items-center tw-gap-5">
        <div class="tw-mt-5 tw-flex tw-flex-col tw-gap-3 tw-text-center">
          <h3 class="tw-text-xl primary-text-color">
            Fonctionnalités appréciées par nos clients
          </h3>
          <h2 class="tw-text-4xl tw-font-semibold">Fonctionnalités</h2>
        </div>

        <div class="tw-mt-6 tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-6 tw-max-w-7xl">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="tw-flex tw-flex-col tw-gap-4 tw-p-6 tw-text-center tw-rounded-lg hover:tw-shadow-lg tw-transition-shadow"
          >
            <i :class="`bi ${feature.icon} tw-text-5xl primary-text-color`"></i>
            <h3 class="tw-text-2xl tw-font-semibold">{{ feature.title }}</h3>
            <div class="tw-text-gray-600">{{ feature.description }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="tw-mt-5 tw-flex tw-w-full tw-flex-col tw-items-center tw-p-[2%] tw-py-16 tw-bg-gray-50">
      <h3 class="tw-text-3xl tw-font-medium primary-text-color max-md:tw-text-2xl">
        Ce que disent nos clients
      </h3>

      <div class="tw-mt-8 tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-8 tw-max-w-7xl">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="index"
          class="tw-flex tw-flex-col tw-rounded-lg tw-p-6 tw-shadow-lg tw-bg-white hover:tw-shadow-xl tw-transition-shadow"
        >
          <div class="tw-flex tw-items-center tw-gap-3">
            <div class="tw-h-12 tw-w-12 tw-overflow-hidden tw-rounded-full tw-border-2 tw-border-solid tw-border-primary">
              <img :src="testimonial.image" class="tw-h-full tw-w-full tw-object-cover" :alt="testimonial.name" />
            </div>
            <div class="tw-font-semibold">{{ testimonial.name }}</div>
          </div>
          <p class="tw-mt-4 tw-italic tw-text-gray-600">
            {{ testimonial.text }}
          </p>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="tw-mt-5 tw-flex tw-w-full tw-flex-col tw-items-center tw-p-[2%] tw-py-16" id="pricing">
      <h3 class="tw-text-3xl tw-font-medium primary-text-color max-md:tw-text-2xl">
        Nos tarifs
      </h3>

      <div class="tw-mt-10 tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-8 tw-max-w-4xl">
        <div
          v-for="(plan, index) in pricingPlans"
          :key="index"
          class="tw-flex tw-flex-col tw-items-center tw-gap-4 tw-rounded-lg tw-p-8 tw-shadow-xl hover:tw-shadow-2xl tw-transition-shadow"
          :class="{ 'tw-border-2 tw-border-primary': plan.featured }"
        >
          <h4 class="tw-text-2xl tw-font-bold">{{ plan.name }}</h4>
          <div class="tw-text-5xl tw-font-bold primary-text-color">
            {{ plan.price }}
            <span class="tw-text-lg tw-font-normal tw-text-gray-600">{{ plan.period }}</span>
          </div>

          <ul class="tw-w-full tw-space-y-3 tw-mt-6">
            <li
              v-for="(feature, fIndex) in plan.features"
              :key="fIndex"
              class="tw-flex tw-items-center tw-gap-2"
            >
              <i class="bi bi-check-circle-fill primary-text-color"></i>
              <span>{{ feature }}</span>
            </li>
          </ul>

          <RouterLink
            to="/inscription"
            class="btn tw-w-full tw-mt-6 tw-justify-center"
            :class="{ '!tw-bg-primary !tw-text-white': plan.featured }"
          >
            {{ plan.featured ? 'Essayer gratuitement' : 'Commencer' }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <TheFooter />
  </div>
</template>

<style scoped>
/* Styles personnalisés pour la page d'accueil */
</style>
