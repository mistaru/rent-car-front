import { computed } from 'vue';
import { useHomeLang } from '@/composables/useHome';
import { BACKEND_NAMES, RENTAL_TEXTS } from '@/const/rental-texts';

export function useRentalLang() {
  const { lang, t } = useHomeLang();
  const r = computed(() => RENTAL_TEXTS[lang.value]);

  function tr(name: string) {
    return BACKEND_NAMES[name]?.[lang.value] ?? name;
  }

  return { t, r, tr };
}
