<template>
  <div class="home-routes">
    <a v-for="(route, i) in t.routes" :key="i" :href="routeLink(route.name)" target="_blank" rel="noopener" class="home-routes__item">
      <h3>{{ route.name }}</h3>
      <p>{{ route.text }}</p>
      <span class="home-routes__car">{{ route.car }}</span>
      <span class="home-routes__ask">{{ t.askRoute }} →</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { WHATSAPP_URL, useHomeLang } from '@/composables/useHome';

const { t } = useHomeLang();

function routeLink(name: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(`${t.value.askRoute}: ${name}`)}`;
}
</script>

<style scoped>
.home-routes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}

.home-routes__item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding: 24px;
  background: #0b2f63;
  color: #d5deec;
  border-bottom: 6px solid #e2b33c;
}

.home-routes__item h3 {
  font-family: Oswald, sans-serif;
  font-size: 24px;
  font-weight: 600;
  color: #fff;
}

.home-routes__item p {
  margin: 0;
  line-height: 1.5;
}

.home-routes__car {
  margin-top: auto;
  padding: 4px 10px;
  background: #e2b33c;
  color: #0b2f63;
  font-size: 14px;
  font-weight: 600;
}

.home-routes__ask {
  color: #fff;
  font-size: 14px;
  font-weight: 600;
}
</style>
