<template>
  <div class="home home--original">
    <HomeHeader :nav="['cars', 'tours', 'foreigners', 'contacts']" ornament hide-langs />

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
          <img src="/iron-horse-hero.svg" alt="">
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
      </section>

      <section id="about" class="home__container home-section">
        <h2>{{ t.nav.about }}</h2>
        <div class="v1-about">
          <p v-for="text in v2.about" :key="text">{{ text }}</p>
          <p>
            {{ v2.social }}:
            <a href="https://www.instagram.com/ironhorseasia" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.facebook.com/share/18oVhVx1ig/" target="_blank" rel="noopener">Facebook</a>
          </p>
        </div>
      </section>

      <section id="terms" class="home__container home-section">
        <h2>{{ v2.rulesTitle }}</h2>
        <div class="home-terms">
          <div v-for="rule in v2.rules" :key="rule.title" class="home-terms__item">
            <h3>{{ rule.title }}</h3>
            <p>{{ rule.text }}</p>
          </div>
        </div>
      </section>

      <section id="clients" class="home__container home-section">
        <h2>{{ v3.clientsTitle }}</h2>
        <div v-if="IS_TEST_SITE" class="home-grid v1-clients">
          <figure v-for="(place, i) in v3.testPlaces" :key="place" class="v1-photo">
            <img :src="`/demo/client-${i + 1}.svg`" alt="">
            <b>{{ v3.testPhoto }}</b>
            <figcaption>{{ place }}</figcaption>
          </figure>
          <blockquote class="v1-review">
            <b>{{ v3.testReview }}</b>
            <p>{{ v3.reviewText }}</p>
            <cite>{{ v3.reviewAuthor }}</cite>
          </blockquote>
        </div>
        <div class="v1-tripadvisor">
          <span>Мы есть на Tripadvisor</span>
          <a :href="TRIPADVISOR_URL" target="_blank" rel="noopener" class="home-btn home-btn--blue">Смотреть на Tripadvisor</a>
        </div>
      </section>

      <section id="faq" class="home__container home-section">
        <h2>{{ v3.faqTitle }}</h2>
        <div class="home-terms">
          <div v-for="item in v3.faq" :key="item.q" class="home-terms__item">
            <h3>{{ item.q }}</h3>
            <p>{{ item.a }}</p>
          </div>
        </div>
      </section>
    </div>

    <HomeFooter />
  </div>
</template>

<script setup lang="ts">
import { IS_TEST_SITE, useHomeLang, useHomeVehicles } from '@/composables/useHome';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import { HOME_V2_TEXTS } from '@/const/home-v2-texts';
import { HOME_V3_TEXTS } from '@/const/home-v3-texts';

const TRIPADVISOR_URL = 'https://www.tripadvisor.ru/Attraction_Review-g293948-d33095352-Reviews-Iron_Horse_Asia-Bishkek.html';

// Точная копия макета: только русский, без переключателя языков
const { lang, t } = useHomeLang();
lang.value = 'ru';
const v2 = HOME_V2_TEXTS.ru;
const v3 = HOME_V3_TEXTS.ru;

const { vehicles } = useHomeVehicles(3);
</script>

<style lang="scss" src="@/styles/home.scss"></style>
<style lang="scss" scoped>
.v1-about {
  padding: 24px;
  background: #fff;
  border: 2px solid #0b2f63;

  p { max-width: 80ch; margin: 0 0 14px; font-size: 17px; line-height: 1.6; }
  p:last-child { margin: 0; }
  a { display: inline-block; padding: 10px 8px 10px 0; font-weight: 600; color: #0b2f63; text-decoration: underline; }
}

.v1-clients { margin-bottom: 36px; }

.v1-photo {
  position: relative;
  margin: 0;
  background: #fff;
  border: 2px solid #0b2f63;

  img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
  b { position: absolute; top: 14px; left: 14px; padding: 4px 12px; background: #fff; color: #0b2f63; }
  figcaption { padding: 14px 20px; font-weight: 600; color: #0b2f63; }
}

.v1-review {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  margin: 0;
  padding: 28px;
  background: #0b2f63;
  color: #fff;

  b { align-self: flex-start; padding: 4px 12px; background: #fff; color: #0b2f63; }
  p { margin: 0; font-size: 18px; line-height: 1.6; }
  cite { font-style: normal; }
}

.v1-tripadvisor {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 24px;
  font-size: 20px;
  font-weight: 600;
  color: #0b2f63;
}
</style>
