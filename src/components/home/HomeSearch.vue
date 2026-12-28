<template>
  <form class="home-search" @submit.prevent="search">
    <label>
      {{ t.search.location }}
      <select v-model="params.pickupLocation">
        <option :value="null">—</option>
        <option v-for="place in vehicleStore.locations" :key="place.id" :value="place.id">{{ place.name }}</option>
      </select>
    </label>
    <label>
      {{ t.search.from }}
      <input v-model="params.pickupDate" type="datetime-local">
    </label>
    <label>
      {{ t.search.to }}
      <input v-model="params.dropoffDate" type="datetime-local" :min="params.pickupDate || undefined">
    </label>
    <button type="submit" class="home-btn home-btn--gold home-btn--lg">{{ t.search.submit }}</button>
  </form>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useHomeLang } from '@/composables/useHome';
import { useVehicleStore } from '@/stores/vehicles';

const { t } = useHomeLang();
const router = useRouter();
const vehicleStore = useVehicleStore();
// Каталог читает эти же параметры, поэтому откроется уже с выбранными датами
const { searchParams: params } = storeToRefs(vehicleStore);

function search() {
  router.push('/vehicles');
}

onMounted(() => {
  if (!vehicleStore.locations.length) vehicleStore.fetchLocations();
});
</script>

<style scoped>
.home-search {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  gap: 16px;
  align-items: end;
  padding: 24px;
  background: #fff;
  color: #1b2433;
}

.home-search label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}

.home-search select,
.home-search input {
  width: 100%;
  height: 52px;
  padding: 0 12px;
  border: 1px solid #b9c2d0;
  background: #fff;
  font-size: 15px;
  font-weight: 400;
}

.home-search select {
  appearance: auto;
}

@media (max-width: 960px) {
  .home-search {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
