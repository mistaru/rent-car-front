<template>
  <v-select
    v-model="model"
    :items="TIMES"
    :label="label"
    placeholder="--:--"
    :hide-details="hideDetails"
    prepend-inner-icon="mdi-clock-outline"
    variant="outlined"
    density="comfortable"
    rounded="0"
    persistent-placeholder
  />
</template>

<script setup lang="ts">
defineProps<{ label: string; hideDetails?: boolean }>();
const model = defineModel<string | null>({ required: true });

// Каждые 30 минут: 00:00, 00:30 … 23:30
const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`);
</script>
