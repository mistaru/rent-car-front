<template>
  <v-card
    class="vehicle-card h-100 d-flex flex-column"
    :class="{
      'vehicle-card--booked': vehicle.status === 'booked',
      'vehicle-card--unavailable': vehicle.status === 'unavailable',
    }"
    elevation="0"
    rounded="0"
    hover
    @click="handleClick"
  >
    <!-- Image -->
    <div class="vehicle-card__image-wrapper">
      <div v-if="!vehicle.images?.[0]" class="vehicle-card__no-photo">{{ t.noPhoto }}</div>
      <v-img
        v-else
        :src="vehicle.images[0]"
        :alt="`${vehicle.brand} ${vehicle.model}`"
        height="200"
        cover
        class="vehicle-card__image"
      >
        <template #placeholder>
          <v-row align="center" justify="center" class="fill-height">
            <v-progress-circular indeterminate color="primary" />
          </v-row>
        </template>
      </v-img>


      <!-- Status Badge -->
      <v-chip
        v-if="vehicle.status !== 'available'"
        class="vehicle-card__status-badge"
        :color="vehicle.status === 'booked' ? 'warning' : 'error'"
        size="small"
        label
      >
        {{ vehicle.status === 'booked' ? r.booked : r.unavailable }}
      </v-chip>
    </div>

    <!-- Content -->
    <v-card-text class="pa-4 flex-grow-1 d-flex flex-column">
      <h3 class="text-h6 font-weight-bold mb-1">
        {{ vehicle.brand }} {{ vehicle.model }}
      </h3>

      <v-spacer />

      <div class="d-flex align-center justify-space-between mt-auto">
        <div>
          <span class="text-caption text-medium-emphasis">
            {{ vehicle.minPricePerDay ? r.startingFrom : r.perDayLabel }}
          </span>
          <div class="vehicle-card__price text-h6 font-weight-bold">
            ${{ vehicle.minPricePerDay || vehicle.pricePerDay }}<span class="text-caption font-weight-regular"> / {{ r.day }}</span>
          </div>
        </div>
        <v-btn
          color="primary"
          variant="flat"
          rounded="0"
          size="small"
          :disabled="vehicle.status !== 'available'"
          @click.stop="handleClick"
        >
          {{ r.details }}
          <v-icon end>mdi-arrow-right</v-icon>
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useRentalLang } from '@/composables/useRentalLang';
import type { Vehicle } from '@/stores/vehicles';
import { useVehicleStore } from '@/stores/vehicles';
import { useBookingStore } from '@/stores/booking';

const props = defineProps<{
  vehicle: Vehicle;
}>();

const router = useRouter();
const { t, r } = useRentalLang();
const vehicleStore = useVehicleStore();
const bookingStore = useBookingStore();

function handleClick() {
  if (props.vehicle.status !== 'available') return;
  bookingStore.setVehicle(props.vehicle);
  bookingStore.setBookingFromSearch({
    pickupLocation: vehicleStore.searchParams.pickupLocation,
    pickupDate: vehicleStore.searchParams.pickupDate,
    pickupTime: vehicleStore.searchParams.pickupTime,
    dropoffDate: vehicleStore.searchParams.dropoffDate,
    dropoffTime: vehicleStore.searchParams.dropoffTime,
  });
  router.push({ name: 'Checkout', params: { id: props.vehicle.id } });
}
</script>

<style scoped>
.vehicle-card {
  box-shadow: 8px 8px 0 #e2b33c !important;
  transition: transform 0.2s;
  cursor: pointer;
  overflow: hidden;
}

.vehicle-card:hover {
  transform: translateY(-4px);
}

.vehicle-card__price {
  padding: 0 10px;
  background: #e2b33c;
  color: #0b2f63;
}

.vehicle-card--booked,
.vehicle-card--unavailable {
  opacity: 0.7;
  cursor: not-allowed;
}

.vehicle-card--booked:hover,
.vehicle-card--unavailable:hover {
  transform: none;
}

.vehicle-card__image-wrapper {
  position: relative;
  overflow: hidden;
}

.vehicle-card__no-photo {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  background: #e8edf5;
  color: #3c4658;
}

.vehicle-card__image {
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.vehicle-card:hover .vehicle-card__image {
  transform: scale(1.05);
}

.vehicle-card--booked:hover .vehicle-card__image,
.vehicle-card--unavailable:hover .vehicle-card__image {
  transform: none;
}


.vehicle-card__status-badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
</style>
