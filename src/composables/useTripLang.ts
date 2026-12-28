import { computed, ref } from 'vue';
import { useHomeLang } from '@/composables/useHome';
import { HOME_V3_TEXTS, V3_LANGS, type V3Lang } from '@/const/home-v3-texts';

const LANG_KEY = 'home-v3-lang';

// Язык и тексты, общие для v3 и v4
export function useTripLang() {
  const { lang: homeLang, setLang } = useHomeLang();
  const savedLang = V3_LANGS.find(l => l.code === localStorage.getItem(LANG_KEY));
  const lang = ref<V3Lang>(savedLang?.code ?? homeLang.value);
  const locale = computed(() => V3_LANGS.find(l => l.code === lang.value)?.locale ?? 'ru');
  const v3 = computed(() => HOME_V3_TEXTS[lang.value]);

  function pickLang(code: V3Lang) {
    lang.value = code;
    localStorage.setItem(LANG_KEY, code);
    // Подвал общий с v1 и v2, в нём нет китайского и арабского
    setLang(code === 'zh' || code === 'ar' ? 'en' : code);
  }

  function daysLabel(days: number) {
    const forms = v3.value.dayForms;
    return `${days} ${forms[new Intl.PluralRules(locale.value).select(days)] ?? forms.other}`;
  }

  pickLang(lang.value);

  return { lang, locale, v3, pickLang, daysLabel };
}
