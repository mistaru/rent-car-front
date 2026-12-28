import { computed, onMounted, ref } from 'vue';
import api from '@/axios/api';
import { HOME_TEXTS, type HomeLang } from '@/const/home-texts';
import type { Vehicle } from '@/stores/vehicles';

export const HOME_LANGS: HomeLang[] = ['ru', 'en', 'kg'];
export const WHATSAPP_URL = 'https://wa.me/996222472222';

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
      vehicles.value = data.content;
    } catch (e) {
      console.error('Failed to fetch vehicles', e);
    }
  });

  return { vehicles, heroPhoto };
}
