<template>
  <div class="home v5">
    <HomeHeader :nav="['cars', 'tours', 'terms', 'contacts']" ornament />

    <section class="home-hero">
      <div class="home__container home-hero__inner">
        <div class="home-hero__text">
          <div class="home-hero__kicker">{{ t.kicker }}</div>
          <h1>{{ t.title }}</h1>
          <p>{{ t.lead }}</p>
        </div>
        <div class="home-hero__photo">
          <img v-if="heroPhoto" :src="heroPhoto" alt="">
        </div>
        <HomeSearch class="v5-search" />
      </div>
    </section>

    <svg class="home-border" width="100%" height="40" aria-hidden="true">
      <rect width="100%" height="40" fill="url(#orn-border)" />
    </svg>

    <div class="home-body">
      <svg class="home__ornament" width="100%" height="100%" aria-hidden="true">
        <rect width="100%" height="100%" fill="url(#orn-blue)" opacity="0.09" />
      </svg>

      <ul class="home__container home-facts">
        <li v-for="fact in t.facts" :key="fact">{{ fact }}</li>
      </ul>

      <section id="cars" class="home__container home-section">
        <h2>{{ t.carsTitle }}</h2>
        <HomeCars :vehicles="vehicles" />
        <router-link to="/vehicles" class="home-btn home-btn--blue home-section__more">{{ t.viewAll }}</router-link>
      </section>

      <section id="tours" class="home__container home-section">
        <h2>{{ t.routesTitle }}</h2>
        <HomeRoutes />
      </section>

      <section class="home__container home-section">
        <h2>{{ t.costTitle }}</h2>
        <HomeCost :vehicles="vehicles" />
      </section>

      <section id="terms" class="home__container home-section">
        <h2>{{ t.termsTitle }}</h2>
        <HomeTerms />
      </section>
    </div>

    <HomeFooter />

    <a :href="WHATSAPP_URL" target="_blank" rel="noopener" class="v5-whatsapp">{{ t.whatsapp }}</a>
  </div>
</template>

<script setup lang="ts">
import { WHATSAPP_URL, useHomeLang, useHomeVehicles } from '@/composables/useHome';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeCost from '@/components/home/HomeCost.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import HomeRoutes from '@/components/home/HomeRoutes.vue';
import HomeSearch from '@/components/home/HomeSearch.vue';
import HomeTerms from '@/components/home/HomeTerms.vue';

const { t } = useHomeLang();
const { vehicles, heroPhoto } = useHomeVehicles(3);
</script>

<style lang="scss" src="@/styles/home.scss"></style>

<style scoped lang="scss">
.v5-search {
  flex: 1 1 100%;
  border-bottom: 8px solid #e2b33c;
}

.v5-whatsapp {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 10;
  padding: 14px 20px;
  background: #13713f;
  color: #fff;
  font-weight: 600;
}
</style>
