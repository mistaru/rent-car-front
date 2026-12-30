<template>
  <footer id="contacts" class="home-footer">
    <svg
      class="home-footer__mountains"
      viewBox="0 0 1360 80"
      preserveAspectRatio="none"
      width="100%"
      height="80"
      aria-hidden="true"
    >
      <polygon
        points="0,80 0,50 160,20 280,45 440,5 600,50 760,25 920,55 1080,15 1220,48 1360,28 1360,80"
        fill="#0B2F63"
      />
    </svg>
    <div class="home__container home-footer__inner">
      <img class="home-logo home-logo--footer" src="@/assets/iron-horse-logo.png" alt="Iron Horse Asia">
      <div class="home-footer__contacts">
        <a :href="WHATSAPP_URL" target="_blank" rel="noopener"><i class="mdi mdi-whatsapp" aria-hidden="true" /> +996 222 472 222</a><br>
        <a href="https://wa.me/996509550089" target="_blank" rel="noopener"><i class="mdi mdi-whatsapp" aria-hidden="true" /> +996 509 550 089</a><br>
        <a href="mailto:travel@ironhorseasia.com">travel@ironhorseasia.com</a><br>
        {{ t.address }}
      </div>
      <a :href="WHATSAPP_URL" target="_blank" rel="noopener" class="home-btn home-btn--gold">{{ t.writeUs }}</a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { WHATSAPP_URL, useHomeLang } from '@/composables/useHome';

const { t } = useHomeLang();
</script>
