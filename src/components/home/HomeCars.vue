<template>
  <div v-if="vehicles.length" class="home-grid">
    <router-link
      v-for="vehicle in vehicles"
      :key="vehicle.id"
      :to="{ name: 'Checkout', params: { id: vehicle.id } }"
      class="home-car"
    >
      <div class="home-car__photo">
        <img v-if="vehicle.images?.[0]" :src="vehicle.images[0]" :alt="`${vehicle.brand} ${vehicle.model}`">
        <template v-else>{{ t.noPhoto }}</template>
      </div>
      <div class="home-car__info">
        <span class="home-car__name">{{ vehicle.brand }} {{ vehicle.model }}</span>
        <span class="home-car__price">
          {{ vehicle.minPricePerDay ? t.from : '' }} ${{ vehicle.minPricePerDay || vehicle.pricePerDay }} / {{ t.perDay }}
        </span>
      </div>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { useHomeLang } from '@/composables/useHome';
import type { Vehicle } from '@/stores/vehicles';

defineProps<{
  vehicles: Vehicle[];
}>();

const { t } = useHomeLang();
</script>
