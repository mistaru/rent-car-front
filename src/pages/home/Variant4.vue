<template>
  <div class="home v4">
    <HomeHeader :nav="['cars', 'terms', 'contacts']" />

    <section class="home__container v4-hero">
      <h1>{{ t.topTitle }}</h1>
      <p>{{ t.topLead }}</p>
      <HomeSearch />
    </section>

    <section id="cars" class="home__container home-section">
      <h2>{{ t.carsTitle }}</h2>
      <ul class="v4-list">
        <li v-for="vehicle in vehicles" :key="vehicle.id">
          <router-link :to="{ name: 'Checkout', params: { id: vehicle.id } }">
            <img v-if="vehicle.images?.[0]" :src="vehicle.images[0]" alt="">
            <span v-else class="v4-list__empty" />
            <span class="v4-list__name">{{ vehicle.brand }} {{ vehicle.model }}</span>
            <span>{{ vehicle.carClass }}</span>
            <span class="v4-list__price">
              {{ vehicle.minPricePerDay ? t.from : '' }} ${{ vehicle.minPricePerDay || vehicle.pricePerDay }} / {{ t.perDay }}
            </span>
            <span class="v4-list__book">{{ t.book }}</span>
          </router-link>
        </li>
      </ul>
      <router-link to="/vehicles" class="home-btn home-btn--blue home-section__more">{{ t.viewAll }}</router-link>
    </section>

    <section class="v4-cost">
      <div class="home__container home-section">
        <h2>{{ t.costTitle }}</h2>
        <p>{{ t.costLead }}</p>
        <HomeCost :vehicles="vehicles" />
      </div>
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
import HomeCost from '@/components/home/HomeCost.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import HomeSearch from '@/components/home/HomeSearch.vue';
import HomeTerms from '@/components/home/HomeTerms.vue';

const { t } = useHomeLang();
const { vehicles } = useHomeVehicles(6);
</script>

<style lang="scss" src="@/styles/home.scss"></style>

<style scoped lang="scss">
.v4 {
  background: #fff;

  h1,
  h2 {
    font-family: Inter, sans-serif;
    text-transform: none;
    letter-spacing: -0.02em;
  }

  :deep(.home-footer__mountains) {
    background: #fff;
  }
}

.v4-hero {
  padding-top: 72px;
  padding-bottom: 32px;

  h1 {
    max-width: 800px;
    font-size: clamp(34px, 5vw, 60px);
    line-height: 1.08;
    color: #0b2f63;
  }

  p {
    margin: 16px 0 32px;
    font-size: 18px;
  }

  :deep(.home-search) {
    border: 2px solid #0b2f63;
  }
}

.v4-list {
  padding: 0;
  list-style: none;
  border-top: 1px solid #cfd5df;

  a {
    display: grid;
    grid-template-columns: 140px 2fr 1fr auto auto;
    gap: 24px;
    align-items: center;
    padding: 14px 0;
    border-bottom: 1px solid #cfd5df;
    color: #1b2433;
  }

  img,
  &__empty {
    width: 140px;
    height: 88px;
    object-fit: cover;
    background: #e8edf5;
  }

  &__name {
    font-size: 18px;
    font-weight: 600;
  }

  &__price {
    font-weight: 600;
  }

  &__book {
    color: #0b2f63;
    font-weight: 600;
    text-decoration: underline;
  }
}

.v4-cost {
  background: #f3f5f9;

  p {
    margin: -24px 0 32px;
  }
}

@media (max-width: 760px) {
  .v4-list {
    a {
      grid-template-columns: 110px minmax(0, 1fr);
      gap: 4px 16px;
    }

    img,
    &__empty {
      grid-row: span 4;
      width: 110px;
    }
  }
}
</style>
