<template>
  <v-theme-provider theme="ironhorse">
  <div class="home rental v-theme--ironhorse">
    <HomeHeader :nav="['cars', 'tours', 'foreigners', 'contacts']" ornament hide-langs subpage />

    <div class="rental-hero">
      <div class="home__container">
        <h1>Car Rental</h1>
        <p>Car rental — explore our exclusive fleet</p>
      </div>
    </div>

    <svg class="home-border" width="100%" height="40" aria-hidden="true">
      <rect width="100%" height="40" fill="url(#orn-border)" />
    </svg>

    <div class="home-body">
      <svg class="home__ornament" width="100%" height="100%" aria-hidden="true">
        <rect width="100%" height="100%" fill="url(#orn-blue)" opacity="0.09" />
      </svg>

    <div class="search-bar-sticky">
      <v-container fluid class="px-6 py-0">
        <SearchBar />
      </v-container>
    </div>

    <v-container fluid class="px-6">

      <v-row>
        <!-- Filters Sidebar -->
        <v-col cols="12" md="3" lg="2" class="filter-col">
          <FilterPanel />
        </v-col>

        <!-- Vehicle Grid -->
        <v-col cols="12" md="9" lg="10">
          <!-- Loading State -->
          <div v-if="vehicleStore.loading" class="d-flex justify-center pa-12">
            <v-progress-circular indeterminate color="primary" size="48" />
          </div>

          <!-- Error State -->
          <v-alert
            v-else-if="vehicleStore.error"
            type="error"
            variant="tonal"
            rounded="0"
            class="mb-6"
          >
            {{ vehicleStore.error }}
          </v-alert>

          <!-- Empty State -->
          <v-card
            v-else-if="vehicleStore.vehicles.length === 0"
            elevation="0"
            rounded="0"
            class="pa-12 text-center"
          >
            <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-car-off</v-icon>
            <h3 class="text-h6 font-weight-bold mb-2">No vehicles found</h3>
            <p class="text-body-2 text-medium-emphasis mb-4">
              Try adjusting your filters or search criteria
            </p>
            <v-btn color="primary" variant="tonal" rounded="0" @click="vehicleStore.resetFilters()">
              Reset Filters
            </v-btn>
          </v-card>

          <!-- Vehicle Grid -->
          <template v-else>
            <!-- Results Counter -->
            <div class="d-flex align-center justify-space-between mb-4">
              <span class="text-body-2 text-medium-emphasis">
                Displaying <strong>{{ vehicleStore.vehicles.length }}</strong>
                of <strong>{{ vehicleStore.totalCount }}</strong> vehicles
              </span>
            </div>

            <v-row>
              <v-col
                v-for="vehicle in vehicles"
                :key="vehicle.id"
                cols="12"
                sm="6"
                lg="4"
                xl="3"
              >
                <VehicleCard :vehicle="vehicle" />
              </v-col>
            </v-row>

            <!-- Load More -->
            <div v-if="vehicleStore.page < vehicleStore.totalPages - 1" class="text-center mt-8">
              <v-btn
                color="primary"
                variant="outlined"
                rounded="0"
                size="large"
                @click="vehicleStore.nextPage()"
              >
                <v-icon start>mdi-plus</v-icon>
                Load More Results
              </v-btn>
            </div>
          </template>
        </v-col>
      </v-row>
    </v-container>

    </div>

    <HomeFooter />
  </div>
  </v-theme-provider>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { withDemoPhotos } from '@/composables/useHome';
import { useVehicleStore } from '@/stores/vehicles';
import SearchBar from '@/components/rental/SearchBar.vue';
import FilterPanel from '@/components/rental/FilterPanel.vue';
import VehicleCard from '@/components/rental/VehicleCard.vue';
import HomeFooter from '@/components/home/HomeFooter.vue';
import HomeHeader from '@/components/home/HomeHeader.vue';

const vehicleStore = useVehicleStore();
const vehicles = computed(() => withDemoPhotos(vehicleStore.vehicles));

onMounted(() => {
  vehicleStore.fetchVehicles();
});
</script>

<style lang="scss" src="@/styles/home.scss"></style>
<style lang="scss" src="@/styles/rental.scss"></style>
<style scoped>
.search-bar-sticky {
  position: relative;
  padding: 12px 0;
}

@media (min-width: 960px) {
  .search-bar-sticky {
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .filter-col {
    align-self: flex-start;
    position: sticky;
    top: 90px;
    z-index: 5;
  }
}
</style>
