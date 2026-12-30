import { computed, onMounted, ref } from 'vue';
import api from '@/axios/api';
import { HOME_TEXTS, type HomeLang } from '@/const/home-texts';
import type { Vehicle } from '@/stores/vehicles';

export const HOME_LANGS: HomeLang[] = ['ru', 'en', 'kg'];
export const WHATSAPP_URL = 'https://wa.me/996222472222';

// Временно, для показа: в тестовой базе у машин нет рабочих фото
const TEST_HOST = '178.104.61.164';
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

// Год записан в конце модели: «4Runner 2022»
const modelYear = (v: Vehicle) => Number(v.model.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? 0);
const modelName = (v: Vehicle) => `${v.brand} ${v.model}`.replace(/\b(?:19|20)\d{2}\b/, '').replace(/\s+/g, ' ').trim().toLowerCase();

// Лучшие машины: сначала дорогие, при равной цене новые. Каждая модель один раз
export function topVehicles(vehicles: Vehicle[], size: number): Vehicle[] {
  const names = new Set<string>();
  return vehicles
    .filter(v => v.status === 'available' && v.images?.length)
    .sort((a, b) => b.pricePerDay - a.pricePerDay || modelYear(b) - modelYear(a))
    .filter(v => !names.has(modelName(v)) && names.add(modelName(v)))
    .slice(0, size);
}

export function useHomeVehicles(size: number) {
  const vehicles = ref<Vehicle[]>([]);

  onMounted(async() => {
    try {
      const data = await api.get<{ content: Vehicle[] }>('/api/v1/vehicles', { params: { page: 0, size: 100 } });
      vehicles.value = topVehicles(withDemoPhotos(data.content), size);
    } catch (e) {
      console.error('Failed to fetch vehicles', e);
    }
  });

  return { vehicles };
}
