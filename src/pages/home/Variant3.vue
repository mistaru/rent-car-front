<template>
  <div class="home v3">
    <HomeHeader :nav="['tours', 'cars', 'terms', 'contacts']" />

    <section id="tours" class="v3-hero">
      <div class="home__container">
        <h1>{{ t.routesTitle }}</h1>
        <p>{{ t.routesLead }}</p>
        <HomeRoutes />
        <div class="v3-hero__actions">
          <a :href="WHATSAPP_URL" target="_blank" rel="noopener" class="home-btn home-btn--blue home-btn--lg">{{ t.whatsapp }}</a>
          <router-link to="/vehicles" class="v3-hero__link">{{ t.pickCar }} →</router-link>
        </div>
      </div>
    </section>

    <section id="cars" class="home__container home-section">
      <h2>{{ t.carsTitle }}</h2>
      <HomeCars :vehicles="vehicles" />
    </section>

    <section class="home__container home-section">
      <h2>{{ t.stepsTitle }}</h2>
      <HomeSteps />
    </section>

    <section id="terms" class="home__container home-section">
      <h2>{{ t.termsTitle }}</h2>
      <HomeTerms />
    </section>

    <HomeFooter />
  </div>
</template>

<script setup lang="ts">
import { WHATSAPP_URL, useHomeLang, useHomeVehicles } from '@/composables/useHome';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import HomeRoutes from '@/components/home/HomeRoutes.vue';
import HomeSteps from '@/components/home/HomeSteps.vue';
import HomeTerms from '@/components/home/HomeTerms.vue';

const { t } = useHomeLang();
const { vehicles } = useHomeVehicles(3);
</script>

<style lang="scss" src="@/styles/home.scss"></style>

<style scoped lang="scss">
.v3 {
  background: #f6f0e2;
}

.v3-hero {
  padding: 64px 0 40px;

  h1 {
    font-size: clamp(44px, 8vw, 96px);
    line-height: 1;
    color: #0b2f63;
  }

  p {
    max-width: 560px;
    margin: 20px 0 40px;
    font-size: 18px;
    line-height: 1.6;
  }

  :deep(.home-routes__item) {
    min-height: 260px;

    p {
      margin: 0;
      font-size: 16px;
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 24px;
    margin-top: 32px;
  }

  &__link {
    font-weight: 600;
    color: #0b2f63;
  }
}
</style>
