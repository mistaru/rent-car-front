<template>
  <div>
    <!-- Узоры, на которые ссылаются fill="url(#...)" ниже -->
    <svg width="0" height="0" class="home__defs" aria-hidden="true">
      <defs>
        <pattern id="orn-border" width="60" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 3.5 H60 M0 36.5 H60" stroke="#0B2F63" stroke-width="2" />
          <path
            d="M15 36 L15 23 M15 23 C15 14 3 12 2 19 C1.5 24 8 25 8 20.5 C8 18 5 18 5 20 M15 23 C15 14 27 12 28 19 C28.5 24 22 25 22 20.5 C22 18 25 18 25 20 M45 4 L45 17 M45 17 C45 26 33 28 32 21 C31.5 16 38 15 38 19.5 C38 22 35 22 35 20 M45 17 C45 26 57 28 58 21 C58.5 16 52 15 52 19.5 C52 22 55 22 55 20"
            fill="none"
            stroke="#0B2F63"
            stroke-width="2.6"
            stroke-linecap="round"
          />
          <path d="M30 20 L32.5 17 L35 20 L32.5 23Z M-5 20 L-2.5 17 L0 20 L-2.5 23Z M60 20 L62.5 17 L65 20 L62.5 23Z" fill="#0B2F63" />
        </pattern>
        <pattern
          v-for="orn in ORNAMENTS"
          :id="orn.id"
          :key="orn.id"
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
          :patternTransform="`scale(${orn.scale})`"
        >
          <g fill="none" :stroke="orn.color" stroke-width="2.2" stroke-linecap="round">
            <path d="M48 36 L60 48 L48 60 L36 48Z" />
            <path v-for="transform in HORN_TRANSFORMS" :key="transform" :d="HORN_PATH" :transform="transform" />
          </g>
          <path d="M48 42 L54 48 L48 54 L42 48Z" :fill="orn.color" />
        </pattern>
      </defs>
    </svg>

    <header class="home-header">
      <svg v-if="ornament" class="home__ornament" width="100%" height="100%" aria-hidden="true">
        <rect width="100%" height="100%" fill="url(#orn-gold)" opacity="0.13" />
      </svg>
      <div class="home__container home-header__inner">
        <router-link to="/"><img class="home-logo" src="@/assets/iron-horse-logo-header.png" alt="Iron Horse Asia"></router-link>
        <nav class="home-nav">
          <template v-for="id in nav" :key="id">
            <router-link v-if="subpage" :to="{ path: '/', hash: `#${id}` }">{{ t.nav[id] }}</router-link>
            <a v-else :href="`#${id}`">{{ t.nav[id] }}</a>
          </template>
        </nav>
        <div v-if="!hideLangs" class="home-langs">
          <button
            v-for="code in HOME_LANGS"
            :key="code"
            type="button"
            :class="{ 'home-langs__active': code === lang }"
            @click="setLang(code)"
          >
            {{ code }}
          </button>
        </div>
        <router-link to="/vehicles" class="home-btn home-btn--blue">{{ t.book }}</router-link>
      </div>
    </header>
  </div>
</template>

<script setup lang="ts">
import { HOME_LANGS, useHomeLang } from '@/composables/useHome';
import type { HomeNavId } from '@/const/home-texts';

defineProps<{
  nav: HomeNavId[];
  ornament?: boolean;
  hideLangs?: boolean;
  // Разделы меню находятся на главной, а не на этой странице
  subpage?: boolean;
}>();

const { lang, t, setLang } = useHomeLang();

const ORNAMENTS = [
  { id: 'orn-blue', color: '#0B2F63', scale: 1 },
  { id: 'orn-gold', color: '#B8912A', scale: 0.55 },
];

const HORN_PATH = 'M0 -10 L0 -21 M0 -21 C0 -30 -12 -32 -13 -25 C-13.5 -20 -7 -19 -7 -23.5 C-7 -26 -10 -26 -10 -24 M0 -21 C0 -30 12 -32 13 -25 C13.5 -20 7 -19 7 -23.5 C7 -26 10 -26 10 -24';
const HORN_TRANSFORMS = [
  ...[0, 90, 180, 270].map(angle => `translate(48 48) rotate(${angle})`),
  // Угловые завитки начинаются в самом углу плитки, поэтому сдвинуты на 10 к нему
  'translate(0 0) rotate(135) translate(0 10)',
  'translate(96 0) rotate(225) translate(0 10)',
  'translate(96 96) rotate(315) translate(0 10)',
  'translate(0 96) rotate(45) translate(0 10)',
];
</script>
