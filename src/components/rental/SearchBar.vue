<template>
  <v-card class="search-bar-card" elevation="2" rounded="0">
    <v-card-text>
      <v-row align="center" dense>
        <v-col cols="12" sm="6">
          <v-autocomplete
            v-model="selectedVehicleId"
            :items="vehicleStore.vehicles"
            :item-title="vehicleLabel"
            item-value="id"
            :label="r.vehicle"
            prepend-inner-icon="mdi-car"
            variant="outlined"
            density="comfortable"
            rounded="0"
            hide-details
            :placeholder="r.searchVehicle"
            persistent-placeholder
            :no-data-text="r.noVehicles"
            clearable
            @update:model-value="onVehicleSelected"
          >
            <template #item="{ item, props }">
              <v-list-item v-bind="props">
                <template #subtitle>{{ tr(item.raw.carClass) }} · {{ r.from }} ${{ item.raw.minPricePerDay || item.raw.pricePerDay }} / {{ r.day }}</template>
              </v-list-item>
            </template>
          </v-autocomplete>
        </v-col>
        <v-col cols="12" sm="6">
          <v-autocomplete
            v-model="vehicleStore.searchParams.pickupLocation"
            :items="vehicleStore.locations"
            :item-title="(l) => tr(l.name)"
            item-value="id"
            :label="r.pickupLocation"
            prepend-inner-icon="mdi-map-marker"
            variant="outlined"
            density="comfortable"
            rounded="0"
            hide-details
            :placeholder="r.searchLocation"
            persistent-placeholder
            :no-data-text="r.noLocations"
            clearable
          >
            <template #item="{ item, props }">
              <v-list-item v-bind="props">
                <template #subtitle>{{ tr(item.raw.city) }}, {{ tr(item.raw.country) }}</template>
              </v-list-item>
            </template>
          </v-autocomplete>
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <RentalDateField
            v-model="vehicleStore.searchParams.pickupDate"
            :label="r.pickupDate"
            hide-details
            @picked="onPickupPicked"
          />
        </v-col>
        <v-col cols="12" sm="6" md="2">
          <RentalTimeField v-model="vehicleStore.searchParams.pickupTime" :label="r.pickupTime" hide-details />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <RentalDateField
            ref="dropoffField"
            v-model="vehicleStore.searchParams.dropoffDate"
            :label="r.dropoffDate"
            :after="vehicleStore.searchParams.pickupDate"
            hide-details
          />
        </v-col>
        <v-col cols="12" sm="6" md="2">
          <RentalTimeField v-model="vehicleStore.searchParams.dropoffTime" :label="r.dropoffTime" hide-details />
        </v-col>
        <v-col cols="12" md="2">
          <v-btn
            block
            color="primary"
            size="large"
            rounded="0"
            elevation="0"
            @click="vehicleStore.updateSearch({})"
          >
            <v-icon start>mdi-magnify</v-icon>
            {{ r.search }}
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import RentalDateField from '@/components/rental/RentalDateField.vue';
import RentalTimeField from '@/components/rental/RentalTimeField.vue';
import { useRentalLang } from '@/composables/useRentalLang';
import { useVehicleStore } from '@/stores/vehicles';
import type { Vehicle } from '@/stores/vehicles';

const vehicleStore = useVehicleStore();
const router = useRouter();
const { r, tr } = useRentalLang();

const selectedVehicleId = ref<number | null>(null);
const dropoffField = ref<InstanceType<typeof RentalDateField>>();

function onPickupPicked() {
  const { pickupDate, dropoffDate } = vehicleStore.searchParams;
  if (pickupDate && dropoffDate && dropoffDate <= pickupDate) vehicleStore.searchParams.dropoffDate = null;
  if (!vehicleStore.searchParams.dropoffDate) dropoffField.value?.show();
}

function vehicleLabel(item: Vehicle) {
  return `${item.brand} ${item.model}`;
}

function onVehicleSelected(id: number | null) {
  if (id) {
    router.push({ name: 'Checkout', params: { id } });
  }
}

onMounted(() => {
  if (vehicleStore.locations.length === 0) {
    vehicleStore.fetchLocations();
  }
});
</script>
