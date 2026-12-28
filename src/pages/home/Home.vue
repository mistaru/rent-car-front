<template>
  <div class="home">
    <HomeHeader :nav="['cars', 'tours', 'foreigners', 'terms', 'contacts']" ornament />

    <section class="home-hero">
      <div class="home__container home-hero__inner">
        <div class="home-hero__text">
          <div class="home-hero__kicker">{{ t.kicker }}</div>
          <h1>{{ t.title }}</h1>
          <p>{{ t.lead }}</p>
          <div class="home-hero__actions">
            <router-link to="/vehicles" class="home-btn home-btn--gold home-btn--lg">{{ t.pickCar }}</router-link>
            <a href="#tours" class="home-btn home-btn--outline home-btn--lg">{{ t.viewTours }}</a>
          </div>
        </div>
        <div class="home-hero__photo">
          <img v-if="heroPhoto" :src="heroPhoto" alt="">
        </div>
      </div>
    </section>

    <svg class="home-border" width="100%" height="40" aria-hidden="true">
      <rect width="100%" height="40" fill="url(#orn-border)" />
    </svg>

    <div class="home-body">
      <svg class="home__ornament" width="100%" height="100%" aria-hidden="true">
        <rect width="100%" height="100%" fill="url(#orn-blue)" opacity="0.09" />
      </svg>

      <section class="home__container home-section">
        <h2>{{ t.servicesTitle }}</h2>
        <div class="home-grid">
          <div v-for="service in t.services" :id="service.id" :key="service.id" class="home-service">
            <h3>{{ service.title }}</h3>
            <p>{{ service.text }}</p>
          </div>
        </div>
      </section>

      <section id="cars" class="home__container home-section">
        <h2>{{ t.carsTitle }}</h2>
        <HomeCars :vehicles="vehicles" />
        <router-link to="/vehicles" class="home-btn home-btn--blue home-section__more">{{ t.viewAll }}</router-link>
      </section>

      <section id="terms" class="home__container home-section">
        <h2>{{ t.termsTitle }}</h2>
        <HomeTerms />
      </section>
    </div>

    <HomeFooter />
  </div>
</template>

<script setup lang="ts">
import { useHomeLang, useHomeVehicles } from '@/composables/useHome';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import HomeTerms from '@/components/home/HomeTerms.vue';

const { t } = useHomeLang();
const { vehicles, heroPhoto } = useHomeVehicles(3);
</script>

<style lang="scss" src="@/styles/home.scss"></style>
