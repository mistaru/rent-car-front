<template>
  <div class="home home--original">
    <HomeHeader :nav="['cars', 'tours', 'foreigners', 'contacts']" ornament />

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
        <router-link to="/vehicles" class="home-btn home-btn--gold home-btn--lg home-section__more">{{ t.pickCar }}</router-link>
      </section>

      <section id="about" class="home__container home-section">
        <h2>{{ t.nav.about }}</h2>
        <div class="v1-about">
          <p v-for="text in t.about" :key="text">{{ text }}</p>
          <p>
            {{ t.social }}:
            <a href="https://www.instagram.com/ironhorseasia" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.facebook.com/share/18oVhVx1ig/" target="_blank" rel="noopener">Facebook</a>
          </p>
        </div>
      </section>

      <section id="terms" class="home__container home-section">
        <h2>{{ t.rulesTitle }}</h2>
        <div class="home-terms">
          <div v-for="rule in t.rules" :key="rule.title" class="home-terms__item">
            <h3>{{ rule.title }}</h3>
            <p>{{ rule.text }}</p>
          </div>
        </div>
        <details class="v1-contract">
          <summary>{{ t.contract }}</summary>
          <iframe :src="`${CONTRACT_URL}#navpanes=0`" :title="t.contract" loading="lazy" />
          <a :href="CONTRACT_URL" download class="home-btn home-btn--gold">{{ t.downloadContract }}</a>
        </details>
      </section>

      <section id="clients" class="home__container home-section">
        <h2>{{ t.clientsTitle }}</h2>
        <div class="home-grid">
          <article v-for="(review, i) in t.reviews.items" :key="review.author" class="v1-review">
            <img :src="REVIEW_CARS[i].photo" :alt="REVIEW_CARS[i].name">
            <small>{{ t.reviews.fleet }}: {{ REVIEW_CARS[i].name }}</small>
            <p>{{ review.text }}</p>
            <a :href="TRIPADVISOR_URL" target="_blank" rel="noopener">{{ review.author }}, {{ t.reviews.source }}</a>
          </article>
          <div class="v1-tripadvisor">
            <svg class="home__ornament" width="100%" height="100%" aria-hidden="true">
              <rect width="100%" height="100%" fill="url(#orn-gold)" opacity="0.22" />
            </svg>
            <h3>{{ t.reviews.title }}</h3>
            <p>{{ t.reviews.note }}</p>
            <a :href="TRIPADVISOR_URL" target="_blank" rel="noopener" class="home-btn home-btn--gold">{{ t.reviews.open }}</a>
          </div>
        </div>
      </section>

      <section id="faq" class="home__container home-section">
        <h2>{{ t.faqTitle }}</h2>
        <div class="home-terms">
          <div v-for="item in t.faq" :key="item.q" class="home-terms__item">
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
import { useHomeLang, useHomeVehicles } from '@/composables/useHome';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';

const TRIPADVISOR_URL = 'https://www.tripadvisor.ru/Attraction_Review-g293948-d33095352-Reviews-Iron_Horse_Asia-Bishkek.html';
const CONTRACT_URL = '/iron-horse-rent-contract.pdf';
const REVIEW_CARS = [
  { name: 'Toyota 4Runner', photo: '/clients/toyota-4runner.jpg' },
  { name: 'Toyota Land Cruiser 200', photo: '/clients/toyota-land-cruiser-200.jpg' },
];

const { t } = useHomeLang();
const { vehicles } = useHomeVehicles(3);
</script>

<style lang="scss" src="@/styles/home.scss"></style>
<style lang="scss" scoped>
.v1-contract {
  margin-top: 28px;
  padding: 0 24px;
  background: #fff;
  border: 2px solid #0b2f63;

  summary { padding: 18px 0; font-weight: 600; font-size: 17px; color: #0b2f63; cursor: pointer; }
  iframe { display: block; width: 100%; height: 80vh; border: 0; }
  a { margin: 16px 0 24px; }
}

.v1-about {
  padding: 24px;
  background: #fff;
  border: 2px solid #0b2f63;

  p { max-width: 80ch; margin: 0 0 14px; font-size: 17px; line-height: 1.6; }
  p:last-child { margin: 0; }
  a { display: inline-block; padding: 10px 8px 10px 0; font-weight: 600; color: #0b2f63; text-decoration: underline; }
}

.v1-review {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 2px solid #0b2f63;
  color: #0b2f63;

  img { display: block; width: 100%; aspect-ratio: 6 / 5; object-fit: cover; }
  small { padding: 12px 20px 0; font-size: 14px; color: #3c4658; }
  p { margin: 0; padding: 10px 20px; line-height: 1.6; color: #1b2433; }
  a { margin-top: auto; padding: 10px 20px 20px; font-weight: 600; color: inherit; text-decoration: underline; }
}

.v1-tripadvisor {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 48px 36px;
  background: #0b2f63;
  border-top: 8px solid #e2b33c;
  color: #fff;
  text-align: center;

  // Золотая рамка внутри карточки
  &::after {
    content: '';
    position: absolute;
    inset: 12px;
    border: 2px solid #e2b33c;
    pointer-events: none;
  }

  > :not(svg) { position: relative; }
  h3 { font: 600 40px/1.2 Oswald, sans-serif; text-transform: uppercase; }
  p { margin: 0; font-size: 18px; color: #e2b33c; }
  .home-btn { align-self: stretch; margin-top: 14px; }
}
</style>
