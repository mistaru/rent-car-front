<template>
  <div class="home v2">
    <HomeHeader :nav="['cars', 'terms', 'contacts']" />

    <section class="v2-hero" :style="heroPhoto ? { backgroundImage: `url('${heroPhoto}')` } : undefined">
      <div class="v2-hero__shade">
        <div class="home__container">
          <h1>{{ t.topTitle }}</h1>
          <p>{{ t.topLead }}</p>
          <HomeSearch />
        </div>
      </div>
    </section>

    <ul class="home__container home-facts">
      <li v-for="fact in t.facts" :key="fact">{{ fact }}</li>
    </ul>

    <section id="cars" class="home__container home-section">
      <h2>{{ t.carsTitle }}</h2>
      <HomeCars :vehicles="vehicles" />
      <router-link to="/vehicles" class="home-btn home-btn--blue home-section__more">{{ t.viewAll }}</router-link>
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
import { useHomeLang, useHomeVehicles } from '@/composables/useHome';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import HomeSearch from '@/components/home/HomeSearch.vue';
import HomeSteps from '@/components/home/HomeSteps.vue';
import HomeTerms from '@/components/home/HomeTerms.vue';

const { t } = useHomeLang();
const { vehicles, heroPhoto } = useHomeVehicles(6);
</script>

<style lang="scss" src="@/styles/home.scss"></style>

<style scoped lang="scss">
.v2 {
  background: #fff;

  h1,
  :deep(h2) {
    font-family: Inter, sans-serif;
    text-transform: none;
    letter-spacing: -0.02em;
  }

  :deep(.home-btn),
  :deep(.home-search),
  :deep(.home-search input),
  :deep(.home-search select) {
    border-radius: 10px;
  }

  :deep(.home-car) {
    overflow: hidden;
    border: 1px solid #dde2ea;
    border-radius: 14px;
    box-shadow: none;
  }

  :deep(.home-car__price) {
    padding: 0;
    background: none;
    font-size: 16px;
  }

  :deep(.home-footer__mountains) {
    background: #fff;
  }
}

.v2-hero {
  background: #1b4a8a center / cover;
  color: #fff;

  &__shade {
    padding: 120px 0 56px;
    background: linear-gradient(rgba(7, 25, 54, 0.45), rgba(7, 25, 54, 0.75));
  }

  h1 {
    max-width: 760px;
    font-size: clamp(34px, 5vw, 56px);
    line-height: 1.1;
  }

  p {
    margin: 16px 0 32px;
    font-size: 18px;
  }
}
</style>
