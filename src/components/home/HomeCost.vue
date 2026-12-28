<template>
  <div class="home-cost">
    <dl class="home-cost__items">
      <div v-if="minPrice">
        <dt>{{ t.from }} ${{ minPrice }}</dt>
        <dd>{{ t.rentPerDay }}</dd>
      </div>
      <div v-for="item in t.cost" :key="item.label">
        <dt>{{ item.value }}</dt>
        <dd>{{ item.label }}</dd>
      </div>
    </dl>
    <div>
      <h3>{{ t.cancelTitle }}</h3>
      <table>
        <thead>
          <tr><th v-for="title in t.cancelHead" :key="title">{{ title }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="[period, fee] in t.cancel" :key="period">
            <td>{{ period }}</td>
            <td>{{ fee }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useHomeLang } from '@/composables/useHome';
import type { Vehicle } from '@/stores/vehicles';

const props = defineProps<{
  vehicles: Vehicle[];
}>();

const { t } = useHomeLang();
const minPrice = computed(() => {
  const prices = props.vehicles.map(v => v.minPricePerDay || v.pricePerDay).filter(Boolean);
  return prices.length ? Math.min(...prices) : null;
});
</script>

<style scoped>
.home-cost {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 48px;
}

.home-cost__items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.home-cost dt {
  font-family: Oswald, sans-serif;
  font-size: 36px;
  font-weight: 600;
  color: #0b2f63;
}

.home-cost dd {
  color: #3c4658;
}

.home-cost h3 {
  margin-bottom: 12px;
  font-size: 18px;
  color: #0b2f63;
}

.home-cost table {
  width: 100%;
  border-collapse: collapse;
}

.home-cost th,
.home-cost td {
  padding: 10px 0;
  border-bottom: 1px solid #cfd5df;
  text-align: left;
}

.home-cost th:last-child,
.home-cost td:last-child {
  text-align: right;
}
</style>
