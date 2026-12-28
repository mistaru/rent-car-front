import { computed, onMounted, ref } from 'vue';
import api from '@/axios/api';
import { HOME_TEXTS, type HomeLang } from '@/const/home-texts';
import type { Vehicle } from '@/stores/vehicles';

export const HOME_LANGS: HomeLang[] = ['ru', 'en', 'kg'];
export const WHATSAPP_URL = 'https://wa.me/996222472222';

// Временно, для показа: в тестовой базе у машин нет рабочих фото
const TEST_HOST = '178.104.61.164';
// Тестовые фото и отзывы не должны попасть на прод
export const IS_TEST_SITE = [TEST_HOST, 'localhost'].includes(window.location.hostname);
const DEMO_PHOTOS = [4, 5, 6, 1, 2, 3].map(n => `/demo/car-${n}.jpg`);

export function withDemoPhotos(vehicles: Vehicle[]): Vehicle[] {
  if (window.location.hostname !== TEST_HOST) return vehicles;
  return vehicles.map((v, i) => (
    v.images?.some(url => url.includes(TEST_HOST)) ? v : { ...v, images: [DEMO_PHOTOS[i % DEMO_PHOTOS.length]] }
  ));
}

const LANG_KEY = 'home-lang';
const savedLang = localStorage.getItem(LANG_KEY) as HomeLang;

// Общий для всех блоков страницы, поэтому вне функции
const lang = ref<HomeLang>(HOME_LANGS.includes(savedLang) ? savedLang : 'ru');
const t = computed(() => HOME_TEXTS[lang.value]);

export function useHomeLang() {
  function setLang(code: HomeLang) {
    lang.value = code;
    localStorage.setItem(LANG_KEY, code);
  }

  return { lang, t, setLang };
}

export function useHomeVehicles(size: number) {
  const vehicles = ref<Vehicle[]>([]);
  const heroPhoto = computed(() => vehicles.value.find(v => v.images?.[0])?.images[0]);

  onMounted(async() => {
    try {
      const data = await api.get<{ content: Vehicle[] }>('/api/v1/vehicles', { params: { page: 0, size } });
      vehicles.value = withDemoPhotos(data.content);
    } catch (e) {
      console.error('Failed to fetch vehicles', e);
    }
  });

  return { vehicles, heroPhoto };
}
