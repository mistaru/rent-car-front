<template>
  <div class="quest" :lang="locale" :dir="lang === 'ar' ? 'rtl' : 'ltr'">
    <header class="quest-header">
      <div class="quest-logo" dir="ltr">Iron Horse <span>Asia</span></div>
      <select :value="lang" aria-label="Language" @change="pickLang(($event.target as HTMLSelectElement).value as V3Lang)">
        <option v-for="l in V3_LANGS" :key="l.code" :value="l.code">{{ l.label }}</option>
      </select>
    </header>

    <section class="quest-scene" :style="{ background: scene.sky }">
      <svg class="quest-hills" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="820" cy="110" r="44" :fill="scene.sun" />
        <path d="M0 210L130 110 230 170 400 50 520 150 660 80 800 180 960 40 1110 160 1270 70 1440 170V300H0Z" :fill="scene.far" />
        <path d="M400 50L442 88 420 82 398 100 376 82 350 90ZM960 40L1006 86 984 78 960 98 936 78 914 84ZM660 80L696 112 676 106 658 122 638 106 612 112Z" fill="#fff" />
        <path d="M0 230C200 160 420 190 640 205S1100 160 1440 200V300H0Z" :fill="scene.mid" />
        <path d="M0 262C300 236 800 270 1440 244V300H0Z" :fill="scene.near" />
      </svg>
      <div class="quest-inner quest-scene__text">
        <h1 ref="heading" tabindex="-1">{{ title }}</h1>
        <p>{{ lead }}</p>
      </div>
      <div class="quest-road">
        <div class="quest-inner quest-road__track">
          <div class="quest-ride" :style="{ insetInlineStart: ridePosition }" aria-hidden="true">
            <svg :key="hops" viewBox="0 0 300 122">
              <path d="M4 92V58q2-10 14-12l44-6 30-34q5-5 14-5h108q10 0 15 7l24 34 30 6q13 3 14 14v30z" fill="#0b2f63" />
              <path d="M76 40l24-27q3-3 8-3h40v30zM158 10h52q6 0 9 4l18 26h-79z" fill="#cfe6f2" />
              <path d="M4 58h16v10H4z" fill="#d6402b" /><path d="M280 54h17v11h-17z" fill="#fff2b8" />
              <g fill="#1c2028"><circle cx="66" cy="94" r="26" /><circle cx="238" cy="94" r="26" /></g>
              <g fill="#aab4c0"><circle cx="66" cy="94" r="12" /><circle cx="238" cy="94" r="12" /></g>
            </svg>
          </div>
          <ol>
            <li v-for="(name, i) in v4.steps" :key="i">
              <button
                type="button"
                :disabled="i + 1 >= step || !!bookingId"
                :aria-current="i + 1 === step && !bookingId ? 'step' : undefined"
                :aria-label="`${v4.step} ${i + 1}: ${name}`"
                @click="go(i + 1)"
              >
                <b>{{ i + 1 < step || bookingId ? '✓' : i + 1 }}</b>{{ name }}
              </button>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <main class="quest-inner quest-main">
      <div class="quest-yak">
        <button type="button" :aria-label="v4.yakLabel" @click="petYak">
          <svg :key="hops" viewBox="0 0 120 104" aria-hidden="true">
            <path d="M22 34C2 30 4 8 14 4c-2 14 6 18 20 20zM98 34c20-4 18-26 8-30 2 14-6 18-20 20z" fill="#f3e3bd" />
            <path d="M16 46q-12-2-14 8 10 8 22 2zM104 46q12-2 14 8-10 8-22 2z" fill="#5a3a28" />
            <path d="M24 34Q60 2 96 34q8 34-4 52l-8-6-6 14-10-10-8 14-8-14-10 10-6-14-8 6Q16 68 24 34z" fill="#754c33" />
            <path d="M34 28Q60 0 86 28l-8 12-8-8-10 10-10-10-8 8z" fill="#4a2f20" />
            <ellipse cx="60" cy="72" rx="24" ry="17" fill="#e8c9a4" />
            <g class="quest-eyes"><circle cx="42" cy="50" r="6" fill="#1c2028" /><circle cx="78" cy="50" r="6" fill="#1c2028" /><circle cx="44" cy="48" r="2" fill="#fff" /><circle cx="80" cy="48" r="2" fill="#fff" /></g>
            <circle cx="52" cy="67" r="2.6" fill="#5a3a28" /><circle cx="68" cy="67" r="2.6" fill="#5a3a28" />
            <path d="M48 75q12 11 24 0" fill="none" stroke="#5a3a28" stroke-width="3" stroke-linecap="round" />
          </svg>
        </button>
        <p aria-live="polite">{{ yakText }}</p>
      </div>

      <div v-if="bookingId" class="quest-panel quest-done">
        <p><strong>{{ summary }}</strong></p>
        <a class="quest-btn" :href="doneLink" target="_blank" rel="noopener">{{ v4.doneButton }}</a>
        <button type="button" class="quest-link" @click="restart">{{ v4.again }}</button>
      </div>

      <div v-else-if="step === 1" class="quest-places">
        <button v-for="r in ROUTES" :key="r.id" type="button" @click="pickPlace(r)">
          <svg viewBox="0 0 200 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path :fill="r.scene.sky" d="M0 0h200v90H0z" /><circle cx="150" cy="24" r="12" :fill="r.scene.sun" />
            <path :fill="r.scene.far" d="M0 66L40 26 70 50 110 14 150 52 200 30V90H0z" /><path fill="#fff" d="M110 14L124 28 110 26 98 30 96 27z" />
            <path :fill="r.scene.mid" d="M0 64Q60 46 110 60T200 56V90H0z" />
            <path v-if="r.id === 'issyk'" fill="#2f8fc4" d="M0 68Q100 60 200 68V82H0z" />
            <path :fill="r.scene.near" d="M0 78Q90 68 200 76V90H0z" />
            <path v-if="r.id === 'song'" d="M44 80V68q14-12 28 0v12z" fill="#fffaf0" stroke="#b3422e" stroke-width="2" />
            <path v-if="r.id === 'ala'" d="M40 80l9-24 9 24zM60 82l8-20 8 20z" fill="#1d4a3b" />
          </svg>
          <strong>{{ v3.routes[r.id].name }}</strong>
          <span>{{ daysLabel(r.days) }}<template v-if="placePrice(r)">, <bdi dir="ltr">${{ placePrice(r) }}</bdi></template></span>
        </button>
      </div>

      <form v-else-if="step === 2" class="quest-panel" @submit.prevent="go(3)">
        <label>{{ v4.start }}<input v-model="startDate" type="date" :min="today" required></label>
        <div class="quest-row">
          <span>{{ v3.daysLabel }}</span>
          <span class="quest-days">
            <button type="button" :aria-label="v3.less" @click="days = Math.max(1, days - 1)">−</button>
            <b aria-live="polite">{{ days }}</b>
            <button type="button" :aria-label="v3.more" @click="days = Math.min(60, days + 1)">+</button>
          </span>
        </div>
        <label v-if="booking.locations.length">
          {{ v4.pickup }}
          <select v-model="locationId" dir="ltr">
            <option v-for="l in booking.locations" :key="l.id" :value="l.id">{{ l.name }}, {{ l.city }}</option>
          </select>
          <small>{{ v4.sameReturn }}</small>
        </label>
        <button type="submit" class="quest-btn">{{ v4.next }}</button>
      </form>

      <template v-else-if="step === 3">
        <div v-if="offers.length" class="quest-cars">
          <button v-for="(v, i) in offers" :key="v.id" type="button" @click="pickCar(v)">
            <img v-if="v.images?.[0]" :src="v.images[0]" alt="">
            <em v-if="i === 0">{{ v4.best }}</em>
            <span class="quest-row">
              <strong>{{ carName(v) }}</strong>
              <b v-if="priceOf(v)" dir="ltr">${{ money(priceOf(v)?.totalAmount) }}</b>
            </span>
            <span class="quest-cars__days">{{ daysLabel(days) }}</span>
          </button>
        </div>
        <p v-else-if="!loading" class="quest-panel">{{ v4.noCars }} <a :href="WHATSAPP_URL" target="_blank" rel="noopener">WhatsApp</a></p>
      </template>

      <form v-else class="quest-panel" novalidate @submit.prevent="submit">
        <label>
          {{ v4.name }}
          <input v-model="fullName" type="text" autocomplete="name" :aria-invalid="tried && !nameOk">
          <small v-if="tried && !nameOk" class="quest-error">{{ v4.nameError }}</small>
        </label>
        <label>
          {{ v4.contact }}
          <input v-model="contact" type="text" autocomplete="tel" dir="ltr" :aria-invalid="tried && !contactOk">
          <small v-if="tried && !contactOk" class="quest-error">{{ v4.contactError }}</small>
        </label>
        <div v-if="car && price" class="quest-bill">
          <div class="quest-row"><strong>{{ v4.total }}</strong><b dir="ltr">${{ money(price.totalAmount) }}</b></div>
          <div class="quest-row"><span>{{ v4.prepay }}</span><span dir="ltr">${{ money(price.prepaymentAmount) }}</span></div>
          <div class="quest-row"><span>{{ v3.price[1] }}</span><span dir="ltr">${{ money(price.totalAmount - price.prepaymentAmount) }}</span></div>
          <div class="quest-row"><span>{{ v3.price[2] }}</span><span dir="ltr">$500</span></div>
        </div>
        <p v-if="failed" class="quest-error" role="alert">{{ v4.failed }}</p>
        <button type="submit" class="quest-btn" :disabled="booking.submitting">{{ booking.submitting ? v4.sending : v4.submit }}</button>
        <p class="quest-note">{{ v4.noPay }}</p>
      </form>

      <button v-if="step > 1 && !bookingId" type="button" class="quest-link" @click="go(step - 1)">{{ v4.back }}</button>

      <section v-if="!bookingId" class="quest-ask">
        <h2>{{ v4.askTitle }}</h2>
        <div>
          <button v-for="q in stepQuestions" :key="q" type="button" :class="{ 'is-answered': answered.has(q) }" @click="answer(q)">
            <span v-if="answered.has(q)" aria-hidden="true">✓</span>{{ questions[q].q }}
          </button>
        </div>
        <p v-if="reply" class="quest-reply" aria-live="polite">{{ reply }}</p>
        <p>{{ v4.answered.replace('{n}', String(answered.size)).replace('{all}', String(questions.length)) }}</p>
      </section>
    </main>

    <HomeFooter dir="ltr" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/axios/api';
import HomeFooter from '@/components/home/HomeFooter.vue';
import { WHATSAPP_URL, withDemoPhotos } from '@/composables/useHome';
import { useTripLang } from '@/composables/useTripLang';
import { ROUTES, type Route } from '@/const/home-routes';
import { V3_LANGS, type V3Lang } from '@/const/home-v3-texts';
import { HOME_V4_TEXTS } from '@/const/home-v4-texts';
import { useBookingStore, type PriceBreakdown } from '@/stores/booking';
import type { Vehicle } from '@/stores/vehicles';

const { lang, locale, v3, pickLang, daysLabel } = useTripLang();
const v4 = computed(() => HOME_V4_TEXTS[lang.value]);
const booking = useBookingStore();
const currentRoute = useRoute();
const router = useRouter();

const place = shallowRef<Route | null>(null);
const car = shallowRef<Vehicle | null>(null);
const days = ref(3);
const today = isoDate(0);
const startDate = ref(isoDate(7));
const locationId = ref<number | null>(null);
const fullName = ref('');
const contact = ref('');
const tried = ref(false);
const failed = ref(false);
const bookingId = ref<number | null>(null);

// Шаг хранится в адресе, чтобы кнопка «Назад» в телефоне возвращала на шаг, а не закрывала страницу
const step = computed(() => {
  const wanted = Number(currentRoute.query.step) || 1;
  if (!place.value) return 1;
  return Math.min(Math.max(wanted, 1), car.value ? 4 : 3);
});

const scene = computed(() => (place.value ?? ROUTES[1]).scene);
const ridePosition = computed(() => `calc((100% - 84px) * ${bookingId.value ? 1 : (step.value - 0.5) / 4})`);
const title = computed(() => (bookingId.value ? v4.value.doneTitle.replace('{id}', String(bookingId.value)) : v4.value.titles[step.value - 1]));
const lead = computed(() => {
  if (bookingId.value) return v4.value.doneLead;
  return step.value > 2 ? `${summary.value}. ${v4.value.leads[step.value - 1]}` : v4.value.leads[step.value - 1];
});
const summary = computed(() => [
  place.value && v3.value.routes[place.value.id].name,
  step.value === 4 && car.value && carName(car.value),
  daysLabel(days.value),
  dateLabel(startDate.value),
].filter(Boolean).join(' · '));

// ─── Машины и цены ───
const vehicles = ref<Vehicle[]>([]);
const prices = ref<Record<string, PriceBreakdown>>({});
const loading = ref(false);

const offers = computed(() => (place.value ? suitable(place.value).slice(0, 3) : []));
const price = computed(() => (car.value ? priceOf(car.value) : undefined));

function suitable(r: Route) {
  return r.cars.flatMap(model => vehicles.value.filter(v => v.status === 'available' && v.model.toLowerCase().includes(model)));
}

function priceOf(v: Vehicle, count = days.value): PriceBreakdown | undefined {
  return prices.value[`${v.id}-${count}`];
}

function placePrice(r: Route) {
  const best = suitable(r)[0];
  const found = best && priceOf(best, r.days);
  return found && money(found.totalAmount);
}

async function loadPrice(v: Vehicle, count: number) {
  if (priceOf(v, count)) return;
  try {
    prices.value[`${v.id}-${count}`] = await api.get<PriceBreakdown>(`/api/v1/pricing/calculate/vehicle/${v.id}`, { params: { days: count, currency: 'USD' } });
  } catch (e) {
    console.error('Failed to fetch price', e);
  }
}

async function loadVehicles(dates: Record<string, string> = {}) {
  loading.value = true;
  try {
    const data = await api.get<{ content: Vehicle[] }>('/api/v1/vehicles', { params: { page: 0, size: 100, ...dates } });
    vehicles.value = withDemoPhotos(data.content);
  } catch (e) {
    console.error('Failed to fetch vehicles', e);
  } finally {
    loading.value = false;
  }
}

onMounted(async() => {
  booking.fetchLocations()
    .then(() => { locationId.value ??= booking.locations[0]?.id ?? null; })
    .catch(e => console.error('Failed to fetch locations', e));
  await loadVehicles();
  ROUTES.forEach(r => suitable(r)[0] && loadPrice(suitable(r)[0], r.days));
});

// ─── Шаги ───
const heading = ref<HTMLElement | null>(null);

function go(to: number) {
  router.push({ query: { ...currentRoute.query, step: to } });
}

function pickPlace(r: Route) {
  place.value = r;
  days.value = r.days;
  car.value = null;
  go(2);
}

function pickCar(v: Vehicle) {
  car.value = v;
  go(4);
}

watch([step, bookingId], async([now]) => {
  say.value = '';
  reply.value = '';
  hops.value++;
  if (now === 3) {
    await loadVehicles({ pickupDate: startDate.value, dropoffDate: endDate() });
    offers.value.forEach(v => loadPrice(v, days.value));
  }
  await nextTick();
  window.scrollTo({ top: 0 });
  heading.value?.focus({ preventScroll: true });
});

// ─── Як и вопросы ───
const say = ref('');
const reply = ref('');
const hops = ref(0);
const jokes = ref(0);
const answered = ref(new Set<number>());

// Порядок важен: STEP_QUESTIONS ссылается на номера
const questions = computed(() => {
  const { cancel, deposit, km, now } = v4.value.extra;
  return [...v3.value.faq, cancel, deposit, km, now];
});
const STEP_QUESTIONS = [[2, 3, 8], [6, 5], [7, 4], [9, 0, 1]];
const stepQuestions = computed(() => STEP_QUESTIONS[step.value - 1]);

const yakText = computed(() => {
  if (say.value) return say.value;
  if (bookingId.value) return v4.value.yakDone;
  return v4.value.yak[step.value - 1].replace('{route}', place.value ? v3.value.routes[place.value.id].name : '');
});

watch(lang, () => {
  say.value = '';
  reply.value = '';
});

function answer(q: number) {
  answered.value.add(q);
  hops.value++;
  reply.value = questions.value[q].a + (answered.value.size === questions.value.length ? ` ${v4.value.yakAll}` : '');
}

function petYak() {
  hops.value++;
  say.value = v4.value.yakJokes[jokes.value++ % v4.value.yakJokes.length];
}

// ─── Заявка ───
const isEmail = computed(() => contact.value.includes('@'));
const nameOk = computed(() => fullName.value.trim().length >= 2);
const contactOk = computed(() => (isEmail.value
  ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.value.trim())
  : contact.value.replace(/\D/g, '').length >= 7));

async function submit() {
  tried.value = true;
  failed.value = false;
  if (!nameOk.value || !contactOk.value || !car.value || !place.value || booking.submitting) return;

  // Убирает услуги, которые клиент мог отметить раньше в обычной форме брони
  booking.reset();
  booking.setVehicle(car.value);
  booking.bookingDetails.pickupLocation = locationId.value;
  booking.bookingDetails.dropoffLocation = locationId.value;
  booking.bookingDetails.pickupDate = startDate.value;
  booking.bookingDetails.dropoffDate = endDate();
  booking.personalInfo = {
    fullName: fullName.value.trim(),
    email: isEmail.value ? contact.value.trim() : '',
    phone: isEmail.value ? '' : contact.value.trim(),
    additionalInfo: v3.value.routes[place.value.id].name,
  };
  try {
    bookingId.value = await booking.confirmBooking();
  } catch {
    failed.value = true;
  }
}

const doneLink = computed(() => {
  const text = v4.value.doneMessage
    .replace('{id}', String(bookingId.value))
    .replace('{car}', car.value ? carName(car.value) : '')
    .replace('{days}', daysLabel(days.value))
    .replace('{route}', place.value ? v3.value.routes[place.value.id].name : '');
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
});

function restart() {
  booking.reset();
  bookingId.value = null;
  place.value = null;
  car.value = null;
  tried.value = false;
  router.replace({ query: {} });
}

onBeforeUnmount(() => {
  if (bookingId.value) booking.reset();
});

// ─── Формат ───
function isoDate(shift: number, from?: string) {
  const [y, m, d] = (from ?? new Date().toLocaleDateString('sv-SE')).split('-').map(Number);
  return new Date(y, m - 1, d + shift).toLocaleDateString('sv-SE');
}

function endDate() {
  return isoDate(days.value, startDate.value);
}

function dateLabel(iso: string) {
  return new Date(`${iso}T00:00`).toLocaleDateString(`${locale.value}-u-nu-latn`, { day: 'numeric', month: 'long' });
}

function money(value = 0) {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

function carName(v: Vehicle) {
  return `${v.brand.trim()} ${v.model.trim()}`;
}
</script>

<style lang="scss" src="@/styles/home.scss"></style>
<style lang="scss" scoped>
$blue: #0b2f63;
$gold: #e2b33c;

.quest {
  min-height: 100vh;
  background: #f6f0e2;
  color: $blue;
  font: 17px/1.45 Inter, sans-serif;

  h1, .quest-logo { font-family: Oswald, sans-serif; font-weight: 600; line-height: 1.12; }
  h1 { max-width: 760px; margin: 0; text-wrap: balance; font-size: clamp(29px, 5vw, 54px); outline: none; }
  h2 { margin: 0 0 12px; font-size: 18px; }
  p { margin: 0; }
  small { font-size: 15px; font-weight: 400; }
  button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid #d6402b; outline-offset: 2px; }
}

.quest-inner { box-sizing: border-box; width: 100%; max-width: 1080px; margin: 0 auto; padding: 0 16px; }
.quest-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }

.quest-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: #fff;

  select { min-height: 44px; padding: 0 12px; border: 2px solid $blue; border-radius: 6px; background: #fff; color: $blue; font-weight: 600; }
}

.quest-logo { font-size: 22px; text-transform: uppercase; span { padding: 0 8px; background: $gold; } }

.quest-scene {
  position: relative;
  overflow: hidden;
  transition: background .6s;

  &__text { position: relative; padding-top: 18px; padding-bottom: 84px; }
  &__text p { margin-top: 8px; font-weight: 500; }
}

.quest-hills {
  position: absolute;
  inset: 0 0 62px;
  width: 100%;
  height: calc(100% - 62px);

  path { transition: fill .6s; }
  // Текст читается поверх гор
  opacity: .55;
}

.quest-road {
  position: relative;
  background: #39455a;
  color: #fff;

  &__track { position: relative; }
  ol { display: grid; grid-template-columns: repeat(4, 1fr); margin: 0; padding: 0; list-style: none; }
  button { display: flex; flex-direction: column; align-items: center; width: 100%; min-height: 62px; padding: 6px 0; color: #fff; font-size: 15px; }
  button b { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #5d6b84; font-size: 15px; }
  button[aria-current] b, button:not(:disabled) b { background: $gold; color: $blue; }
}

.quest-ride {
  position: absolute;
  bottom: calc(100% - 6px);
  width: 84px;
  transition: inset-inline-start .9s cubic-bezier(.4, 0, .2, 1);

  svg { display: block; animation: quest-hop .5s ease; }
}

[dir='rtl'] .quest-ride { transform: scaleX(-1); }

.quest-main { display: flex; flex-direction: column; gap: 16px; padding-top: 16px; padding-bottom: 40px; }

.quest-yak {
  display: flex;
  align-items: center;
  gap: 12px;

  button { flex: 0 0 72px; }
  svg { display: block; width: 72px; animation: quest-hop .5s ease; }
  p { padding: 12px 16px; border-radius: 10px; background: #fff; font-weight: 500; }
}

.quest-eyes { transform-origin: 60px 50px; animation: quest-blink 4s infinite; }

.quest-places, .quest-cars {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  > button {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 10px;
    background: #fff;
    color: $blue;
    text-align: start;
    transition: transform .15s;

    &:hover { transform: translateY(-3px); }
    &:active { transform: scale(.98); }
  }
}

.quest-places {
  @media (min-width: 900px) { grid-template-columns: repeat(4, minmax(0, 1fr)); }

  svg { display: block; width: 100%; height: clamp(64px, 13vw, 120px); }
  strong { padding: 10px 12px 0; font-size: 19px; line-height: 1.2; }
  span { padding: 2px 12px 12px; font-size: 16px; }
}

.quest-cars {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));

  img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
  em { position: absolute; top: 12px; inset-inline-start: 12px; padding: 4px 12px; background: $gold; font-style: normal; font-weight: 600; }
  .quest-row { padding: 12px 16px 0; }
  strong { font-size: 19px; line-height: 1.25; }
  b { font: 600 26px Oswald, sans-serif; }
  &__days { padding: 0 16px 14px; }
}

.quest-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-sizing: border-box;
  width: 100%;
  max-width: 560px;
  padding: 20px;
  border-radius: 10px;
  background: #fff;

  label { display: flex; flex-direction: column; gap: 6px; font-weight: 600; }
  input, select { box-sizing: border-box; width: 100%; min-height: 52px; padding: 0 14px; border: 2px solid #8795ab; border-radius: 6px; background: #fff; color: $blue; font-size: 17px; font-weight: 400; }
  input[aria-invalid='true'] { border-color: #b3261e; }
}

.quest-days {
  display: flex;
  align-items: center;

  button { width: 48px; height: 48px; border-radius: 6px; background: #e6edf7; font-size: 24px; }
  b { width: 48px; text-align: center; font-size: 22px; }
}

.quest-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  padding: 0 24px;
  border-radius: 6px;
  background: $gold;
  color: $blue;
  font-size: 18px;
  font-weight: 600;
  text-decoration: none;
}

.quest-bill {
  display: grid;
  gap: 6px;
  padding: 14px 16px;
  border-radius: 6px;
  background: #e6edf7;

  b { font: 600 26px Oswald, sans-serif; }
}

.quest-note { text-align: center; }
.quest-error { color: #b3261e; }
.quest-link { align-self: flex-start; min-height: 44px; color: $blue; font-weight: 600; text-decoration: underline; }

.quest-ask {
  div { display: flex; flex-wrap: wrap; gap: 10px; }
  button { min-height: 46px; padding: 8px 16px; border: 2px solid $blue; border-radius: 6px; background: #fff; color: $blue; font-weight: 500; text-align: start; }
  button.is-answered { border-color: #2f6a57; background: #2f6a57; color: #fff; }
  button span { margin-inline-end: 6px; }
  p { margin-top: 10px; font-size: 16px; }
  p.quest-reply { max-width: 560px; padding: 14px 16px; border-radius: 10px; background: #fff; font-size: 17px; font-weight: 500; }
}

@keyframes quest-hop { 40% { transform: translateY(-9px) rotate(-3deg); } }
@keyframes quest-blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }

@media (prefers-reduced-motion: reduce) {
  .quest *, .quest { animation: none !important; transition: none !important; }
}
</style>
