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
        <div class="home-grid">
          <article v-for="review in REVIEWS" :key="review.author" class="v1-review">
            <img :src="review.photo" :alt="review.car">
            <small>Из нашего парка: {{ review.car }}</small>
            <p>{{ review.text }}</p>
            <a :href="TRIPADVISOR_URL" target="_blank" rel="noopener">{{ review.author }}, отзыв на Tripadvisor</a>
          </article>
          <div class="v1-tripadvisor">
            <h3>Мы есть на Tripadvisor</h3>
            <p>Оценка 5,0 из 5, 7 отзывов</p>
            <a :href="TRIPADVISOR_URL" target="_blank" rel="noopener" class="home-btn home-btn--gold">Смотреть на Tripadvisor</a>
          </div>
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
import { useHomeLang, useHomeVehicles } from '@/composables/useHome';
import HomeCars from '@/components/home/HomeCars.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';
import { HOME_V2_TEXTS } from '@/const/home-v2-texts';
import { HOME_V3_TEXTS } from '@/const/home-v3-texts';

const TRIPADVISOR_URL = 'https://www.tripadvisor.ru/Attraction_Review-g293948-d33095352-Reviews-Iron_Horse_Asia-Bishkek.html';
// Пересказ, а не цитаты: тексты отзывов принадлежат авторам
const REVIEWS = [
  {
    author: 'Stan T., сентябрь 2026',
    car: 'Toyota 4Runner',
    photo: '/clients/toyota-4runner.jpg',
    text: 'Три недели путешествовал по Кыргызстану на 4Runner с палаткой на крыше. Доволен состоянием машины и общением с командой, хотя походного снаряжения хотелось бы больше.',
  },
  {
    author: 'Mizzy K., сентябрь 2026',
    car: 'Toyota Land Cruiser 200',
    photo: '/clients/toyota-land-cruiser-200.jpg',
    text: 'Ездили с друзьями по грунтовым дорогам южного берега озера. Полный привод справился, а машину выдали чистой и исправной.',
  },
];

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
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 16px;
  padding: 28px;
  background: #0b2f63;
  color: #fff;

  h3 { font-size: 26px; line-height: 1.3; }
  p { margin: 0; font-size: 18px; }
}
</style>
