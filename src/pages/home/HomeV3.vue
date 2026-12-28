<template>
  <div class="trip">
    <header class="trip-header trip-pad">
      <div class="trip-logo">Iron Horse <span>Asia</span></div>
      <nav>
        <a href="#cars">Машины</a>
        <a href="#price">Цена</a>
        <a href="#faq">Вопросы</a>
        <a :href="WHATSAPP_URL" target="_blank" rel="noopener">+996 222 472 222</a>
      </nav>
    </header>

    <section class="trip-hero trip-pad" :style="{ background: route.scene.sky }">
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="770" cy="250" r="62" :fill="route.scene.sun" />
        <g transform="translate(0 118)">
          <path d="M0 420 L130 300 L230 370 L400 210 L520 330 L660 240 L800 360 L960 200 L1110 340 L1270 230 L1440 350 V760 H0Z" :fill="route.scene.far" />
          <path d="M400 210 L445 255 L420 246 L398 268 L376 246 L352 255Z M960 200 L1011 248 L984 238 L960 264 L936 238 L912 248Z M660 240 L702 276 L678 268 L658 288 L636 266 L604 276Z M1270 230 L1327 270 L1294 260 L1270 284 L1246 260 L1212 270Z" fill="#fff" />
        </g>
        <path d="M0 500 C140 410 250 420 380 470 C520 400 640 400 780 474 C920 400 1090 390 1200 460 C1300 420 1380 420 1440 450 V760 H0Z" :fill="route.scene.mid" />
        <g v-if="route.id === 'issyk'">
          <path d="M0 540 C300 512 1100 512 1440 540 V650 H0Z" fill="#2f8fc4" />
          <path d="M180 562 H420 M560 584 H900 M980 558 H1240 M260 606 H500" stroke="#a9dcf2" stroke-width="5" stroke-linecap="round" />
        </g>
        <path d="M0 610 C260 560 520 590 760 612 C1000 634 1240 590 1440 600 V760 H0Z" :fill="route.scene.near" />
        <g v-if="route.id === 'song'">
          <path d="M610 612 V572 C620 540 690 540 700 572 V612Z M500 606 V576 C508 552 560 552 568 576 V606Z" fill="#fffaf0" />
          <path d="M664 612 V547 C684 551 697 560 700 572 V612Z M540 606 V558 C556 561 566 567 568 576 V606Z" fill="#dcd3c0" />
          <path d="M610 574 H700 M500 578 H568" stroke="#b3422e" stroke-width="7" />
          <path d="M644 612 V582 H664 V612Z" fill="#b3422e" />
        </g>
        <path d="M560 760 C640 700 820 690 770 654 C735 630 640 636 652 616 L668 616 C668 632 800 624 838 652 C890 694 800 712 800 760Z" fill="#39455a" />
        <path d="M684 752 C716 716 830 692 802 660" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 16" />
      </svg>
      <div class="trip-hero__inner">
        <div class="trip-hero__text">
          <h1>Куда едем по Кыргызстану?</h1>
          <p>Выберите место. Подскажем машину для этой дороги и сразу покажем цену.</p>
          <div class="trip-routes">
            <button
              v-for="r in ROUTES"
              :key="r.id"
              type="button"
              :aria-pressed="r.id === route.id"
              @click="pickRoute(r)"
            >
              {{ r.name }}
            </button>
          </div>
        </div>
        <div v-if="car" class="trip-card">
          <img v-if="car.images?.[0]" :src="car.images[0]" :alt="carName(car)">
          <div class="trip-card__body">
            <div>
              <strong>{{ carName(car) }}</strong>
              <small>{{ route.why }}</small>
            </div>
            <div class="trip-row">
              <span>На сколько дней</span>
              <span class="trip-days">
                <button type="button" aria-label="Меньше дней" @click="days = Math.max(1, days - 1)">−</button>
                <b aria-live="polite">{{ days }}</b>
                <button type="button" aria-label="Больше дней" @click="days = Math.min(60, days + 1)">+</button>
              </span>
            </div>
            <div class="trip-row">
              <small>${{ dayPrice(car) }} × {{ days }}</small>
              <span class="trip-total">от ${{ total }}</span>
            </div>
            <router-link class="trip-btn" :to="{ name: 'Checkout', params: { id: car.id } }">Забронировать</router-link>
            <a :href="whatsappLink" target="_blank" rel="noopener" class="trip-link">Спросить в WhatsApp</a>
          </div>
        </div>
      </div>
    </section>

    <section class="trip-facts trip-pad">
      <div class="trip-grid">
        <span>Пробег без ограничений</span><span>На связи 24/7</span><span>Предоплата от 10%</span><span>Доставка по трём странам</span>
      </div>
    </section>

    <section id="cars" class="trip-section trip-pad">
      <div class="trip-inner">
        <h2>Выберите свою машину</h2>
        <p>Цена сразу за вашу поездку: {{ daysText }}. Нажмите на машину, и расчёт обновится.</p>
        <div class="trip-grid trip-grid--cars">
          <button
            v-for="v in shownCars"
            :key="v.id"
            type="button"
            class="trip-car"
            :aria-pressed="v.id === car?.id"
            @click="carId = v.id"
          >
            <img v-if="v.images?.[0]" :src="v.images[0]" alt="">
            <span class="trip-row"><strong>{{ carName(v) }}</strong><b>${{ dayPrice(v) * days }}</b></span>
            <span class="trip-car__pick">{{ v.id === car?.id ? 'Выбрана' : 'Выбрать эту' }}</span>
          </button>
        </div>
        <router-link to="/vehicles" class="trip-btn trip-btn--blue">Смотреть все машины</router-link>
      </div>
    </section>

    <section id="price" class="trip-section trip-section--gold trip-pad">
      <div class="trip-inner trip-cols">
        <div>
          <h2>Сколько вы заплатите</h2>
          <div class="trip-row trip-line"><span>Сейчас, чтобы закрепить машину</span><b>${{ prepay }}</b></div>
          <div class="trip-row trip-line"><span>При получении машины</span><b>${{ total - prepay }}</b></div>
          <div class="trip-row trip-line"><span>Залог, вернём после поездки</span><b>$500</b></div>
          <div class="trip-row trip-line"><span>Доплата за километры</span><b>$0</b></div>
        </div>
        <div>
          <h2>Если планы изменятся</h2>
          <p>Чем раньше предупредите, тем меньше удержим.</p>
          <div v-for="c in CANCEL" :key="c.when" class="trip-bar">
            <span>{{ c.when }}</span><i><i :style="{ width: c.fee }" /></i><b>{{ c.fee }}</b>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" class="trip-section trip-section--sand trip-pad">
      <div class="trip-inner">
        <h2>О чём спрашивают до брони</h2>
        <div class="trip-grid trip-grid--faq">
          <div v-for="f in FAQ" :key="f.q"><h3>{{ f.q }}</h3><p>{{ f.a }}</p></div>
        </div>
      </div>
    </section>

    <HomeFooter />

    <div v-if="car" class="trip-sticky trip-pad">
      <div class="trip-inner trip-row">
        <div><small>{{ carName(car) }}, {{ daysText }}</small><b>от ${{ total }}</b></div>
        <router-link class="trip-btn" :to="{ name: 'Checkout', params: { id: car.id } }">Забронировать</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import { WHATSAPP_URL, useHomeVehicles } from '@/composables/useHome';
import type { Vehicle } from '@/stores/vehicles';

// cars — модели, подходящие для дороги, от лучшей к запасной
const ROUTES = [
  { id: 'issyk', name: 'Иссык-Куль', days: 3, cars: ['forester', 'rav', 'tiguan'], why: 'Кроссовера хватит: вдоль озера асфальт', scene: { sky: '#cfe8f7', sun: '#fff3c4', far: '#7fa3c9', mid: '#5f8f7a', near: '#d9b56a' } },
  { id: 'song', name: 'Сон-Куль', days: 3, cars: ['4runner', 'land cruiser', 'gx', 'x5'], why: 'Нужен внедорожник: грунт и перевалы', scene: { sky: '#fbd9b0', sun: '#fff6dd', far: '#8d86b5', mid: '#6d9a63', near: '#8fb35c' } },
  { id: 'ala', name: 'Ала-Арча', days: 1, cars: ['rav', 'outback', 'qashqai'], why: 'Кроссовера хватит: ущелье рядом с Бишкеком', scene: { sky: '#d8eefb', sun: '#ffffff', far: '#6f8fb8', mid: '#2f6a57', near: '#4f8a5f' } },
  { id: 'pamir', name: 'Ош и Памир', days: 10, cars: ['gx', 'land cruiser', '4runner', 'gle'], why: 'Нужен крепкий внедорожник: высокие перевалы', scene: { sky: '#ffd3b8', sun: '#ffe9a8', far: '#a2718a', mid: '#b9694a', near: '#cf8f5a' } },
];
const CANCEL = [
  { when: 'Больше 30 дней', fee: '10%' },
  { when: '15–30 дней', fee: '20%' },
  { when: '7–14 дней', fee: '50%' },
  { when: 'Меньше 7 дней', fee: '100%' },
];
const FAQ = [
  { q: 'Подойдут ли мои права?', a: 'Да, если они кыргызские или международные. Или с нотариальным переводом на русский.' },
  { q: 'Кому можно за руль?', a: 'Водителям от 23 до 60 лет со стажем от 3 лет.' },
  { q: 'Можно выехать за границу?', a: 'В Казахстан и Узбекистан можно. Согласуйте выезд с нами заранее.' },
  { q: 'А если сломаемся в горах?', a: 'Напишите или позвоните в любое время. Мы на связи 24/7.' },
  { q: 'Чем платить?', a: 'Картой, переводом или наличными. Залог принимаем наличными.' },
  { q: 'Есть палатка и багажник?', a: 'Да, багажник, лебёдку и палатку можно взять у нас.' },
];
const DAY_FORMS: Record<string, string> = { one: 'день', few: 'дня', many: 'дней' };
const pluralRules = new Intl.PluralRules('ru');

const { vehicles } = useHomeVehicles(100);
const available = computed(() => vehicles.value.filter(v => v.status === 'available'));

const route = ref(ROUTES[1]);
const days = ref(route.value.days);
const carId = ref<number | null>(null);

const recommended = computed(() => {
  for (const model of route.value.cars) {
    const found = available.value.find(v => v.model.toLowerCase().includes(model));
    if (found) return found;
  }
  return available.value[0];
});
const car = computed(() => available.value.find(v => v.id === carId.value) ?? recommended.value);
const shownCars = computed(() => {
  const first = recommended.value;
  return first ? [first, ...available.value.filter(v => v.id !== first.id)].slice(0, 6) : [];
});

const total = computed(() => (car.value ? dayPrice(car.value) * days.value : 0));
const prepay = computed(() => Math.round(total.value / 10));
const daysText = computed(() => `${days.value} ${DAY_FORMS[pluralRules.select(days.value)]}`);
const whatsappLink = computed(() => {
  const text = `Здравствуйте! Интересует ${car.value ? carName(car.value) : 'автомобиль'} на ${daysText.value}, маршрут: ${route.value.name}. Расчёт на сайте: от $${total.value}.`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
});

function carName(v: Vehicle) {
  return `${v.brand.trim()} ${v.model.trim()}`;
}

function dayPrice(v: Vehicle) {
  return v.minPricePerDay || v.pricePerDay;
}

function pickRoute(r: typeof ROUTES[number]) {
  route.value = r;
  days.value = r.days;
  carId.value = null;
}
</script>

<style lang="scss" src="@/styles/home.scss"></style>
<style lang="scss" scoped>
$blue: #0b2f63;
$gold: #e2b33c;

.trip {
  background: #fff;
  color: $blue;
  font: 17px/1.5 Inter, sans-serif;

  a { color: inherit; }
  small { display: block; font-size: 15px; color: #43536d; }
  h1, h2, .trip-logo, .trip-total { font-family: Oswald, sans-serif; font-weight: 600; line-height: 1.1; }
  h1 { max-width: 600px; font-size: clamp(38px, 5vw, 64px); }
  h2 { margin-bottom: 20px; font-size: clamp(32px, 4vw, 46px); }
  h3 { margin-bottom: 6px; font-size: 20px; line-height: 1.3; }
}

.trip-pad { padding-left: clamp(16px, 5vw, 72px); padding-right: clamp(16px, 5vw, 72px); }
.trip-inner { max-width: 1216px; margin: 0 auto; }
.trip-row { display: flex; align-items: center; justify-content: space-between; gap: 14px; }

.trip-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 28px;
  padding-top: 12px;
  padding-bottom: 12px;

  nav { display: flex; flex-wrap: wrap; gap: 0 22px; font-size: 16px; font-weight: 500; }
  nav a { padding: 10px 0; text-decoration: none; }
}

.trip-logo {
  font-size: 24px;
  text-transform: uppercase;

  span { background: $gold; padding: 0 8px; }
}

.trip-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 24px;
  border-radius: 6px;
  background: $gold;
  font-weight: 600;
  text-decoration: none;

  &--blue { margin-top: 32px; background: $blue; color: #fff !important; }
}

.trip-link { align-self: center; padding: 10px; font-size: 16px; }

.trip-hero {
  position: relative;
  overflow: hidden;
  padding-top: clamp(32px, 5vw, 64px);
  padding-bottom: clamp(32px, 5vw, 72px);

  > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  &__inner { position: relative; max-width: 1216px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 32px; }
  &__text { flex: 1 1 440px; min-width: 0; min-height: clamp(0px, 42vw, 560px); }
  &__text p { max-width: 460px; margin: 18px 0 24px; font-size: 19px; font-weight: 500; }
}

.trip-routes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  button { min-height: 50px; padding: 0 17px; border: 2px solid $blue; border-radius: 6px; background: #fff; color: $blue; font-weight: 600; }
  button[aria-pressed='true'] { background: $blue; color: #fff; }
}

.trip-card {
  flex: 0 1 420px;
  min-width: min(100%, 300px);
  overflow: hidden;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 18px 40px rgba(11, 47, 99, .28);

  img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
  strong { display: block; font-size: 22px; line-height: 1.25; }
  &__body { display: flex; flex-direction: column; gap: 14px; padding: 20px 24px 14px; }
}

.trip-days {
  display: flex;
  align-items: center;
  gap: 6px;

  button { width: 46px; height: 46px; border-radius: 6px; background: #e6edf7; font-size: 24px; }
  b { width: 40px; text-align: center; font-size: 22px; }
}

.trip-total { font-size: 40px; }

.trip-facts { padding-top: 24px; padding-bottom: 24px; background: $blue; color: #fff; font-size: 18px; font-weight: 500; }

.trip-grid {
  max-width: 1216px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
  gap: 14px 32px;

  &--cars { grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 28px; margin-top: 28px; }
  &--faq { grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 32px 48px; }
}

.trip-section {
  padding-top: clamp(48px, 6vw, 88px);
  padding-bottom: clamp(48px, 6vw, 88px);

  p { margin: 0; color: #33435c; }
  &--gold { background: $gold; }
  &--gold p { margin-bottom: 16px; color: $blue; }
  &--sand { background: #f6f0e2; }
}

.trip-car {
  overflow: hidden;
  border-radius: 10px;
  background: #e6edf7;
  text-align: left;

  &[aria-pressed='true'] { background: $gold; }
  img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
  .trip-row { padding: 16px 20px 0; align-items: baseline; }
  strong { font-size: 20px; }
  b { font: 600 26px Oswald, sans-serif; }
  &__pick { display: block; padding: 8px 20px 20px; font-weight: 600; }
}

.trip-cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  gap: 40px 72px;
}

.trip-line {
  align-items: baseline;
  padding: 16px 0;

  & + & { border-top: 2px solid $blue; }
  b { font-size: 22px; }
}

.trip-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 14px;

  span { flex: 0 0 142px; }
  > i { flex: 1; }
  i i { display: block; height: 26px; background: $blue; }
  b { flex: 0 0 52px; text-align: right; }
}

.trip-sticky {
  position: sticky;
  bottom: 0;
  z-index: 2;
  padding-top: 10px;
  padding-bottom: 10px;
  border-top: 2px solid $blue;
  background: #fff;

  b { font-size: 20px; line-height: 1.3; }
}
</style>
