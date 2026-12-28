<template>
  <div class="home">
    <HomeHeader :nav="['catalog', 'about', 'rules', 'contacts']" ornament />

    <section class="home-hero">
      <div class="home__container home-hero__inner">
        <div class="home-hero__text">
          <h1>{{ v2.title }} {{ v2.place }}</h1>
          <p>{{ v2.lead }}</p>
          <div class="home-hero__actions">
            <router-link to="/vehicles" class="home-btn home-btn--gold home-btn--lg">{{ v2.rent }}</router-link>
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

      <section id="catalog" class="home__container home-section">
        <h2>{{ t.nav.catalog }}</h2>
        <p class="v2-lead">{{ v2.catalogLead }}</p>
        <HomeCars :vehicles="vehicles" />
        <router-link to="/vehicles" class="home-btn home-btn--blue home-section__more">{{ t.viewAll }}</router-link>
      </section>

      <section class="home__container home-section">
        <h2>{{ v2.categoriesTitle }}</h2>
        <div class="home-grid">
          <div v-for="category in v2.categories" :key="category.title" class="home-service">
            <h3>{{ category.title }}</h3>
            <p>{{ category.text }}</p>
          </div>
        </div>
      </section>

      <section id="about" class="home__container home-section">
        <h2>{{ t.nav.about }}</h2>
        <div class="v2-panel v2-about">
          <p v-for="text in v2.about" :key="text">{{ text }}</p>
          <p>
            {{ v2.social }}:
            <a href="https://www.instagram.com/ironhorseasia" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.facebook.com/share/18oVhVx1ig/" target="_blank" rel="noopener">Facebook</a>
          </p>
        </div>
      </section>

      <section id="rules" class="home__container home-section">
        <h2>{{ v2.rulesTitle }}</h2>
        <div class="home-terms">
          <div v-for="rule in v2.rules" :key="rule.title" class="home-terms__item">
            <h3>{{ rule.title }}</h3>
            <p>{{ rule.text }}</p>
          </div>
        </div>
        <details class="v2-panel v2-offer">
          <summary>{{ v2.offer }}</summary>
          <p v-for="(line, i) in offer" :key="i" :class="{ 'v2-offer__title': /^\d+\. /.test(line) }">{{ line }}</p>
        </details>
      </section>
    </div>

    <HomeFooter />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import { useHomeLang, useHomeVehicles } from '@/composables/useHome';
import { HOME_OFFER } from '@/const/home-offer';
import { HOME_V2_TEXTS } from '@/const/home-v2-texts';

const { lang, t } = useHomeLang();
const { vehicles, heroPhoto } = useHomeVehicles(6);
const v2 = computed(() => HOME_V2_TEXTS[lang.value]);
const offer = computed(() => HOME_OFFER[lang.value]);
</script>

<style lang="scss" src="@/styles/home.scss"></style>
<style lang="scss" scoped>
.home-hero h1 { font-size: clamp(34px, 4vw, 50px); }

.v2-lead { margin: -24px 0 32px; font-size: 17px; }

.v2-panel {
  background: #fff;
  border: 2px solid #0b2f63;
  padding: 24px;

  a { color: #0b2f63; text-decoration: underline; display: inline-block; padding: 10px 8px 10px 0; font-weight: 600; }
}

.v2-about p { max-width: 80ch; margin: 0 0 14px; font-size: 17px; line-height: 1.6; }
.v2-about p:last-child { margin: 0; }

.v2-offer {
  margin-top: 40px;
  padding: 0 24px;

  summary { padding: 18px 0; font-weight: 600; font-size: 17px; color: #0b2f63; cursor: pointer; }
  p { max-width: 80ch; margin: 0 0 10px; line-height: 1.6; }
  p:last-child { padding-bottom: 24px; }
  &__title { margin-top: 24px !important; font-weight: 600; }
}
</style>
