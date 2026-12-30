<template>
  <v-locale-provider :locale="locale" fallback-locale="en">
    <v-menu v-model="open" :close-on-content-click="false">
      <template #activator="{ props: menu }">
        <v-text-field
          v-bind="menu"
          :model-value="shown"
          :label="label"
          :placeholder="r.pickDate"
          :rules="rules"
          :hide-details="hideDetails"
          prepend-inner-icon="mdi-calendar"
          variant="outlined"
          density="comfortable"
          rounded="0"
          readonly
          persistent-placeholder
        />
      </template>
      <v-date-picker
        :model-value="date"
        :min="min"
        :first-day-of-week="1"
        weekday-format="short"
        color="primary"
        hide-header
        @update:model-value="pick"
      />
    </v-menu>
  </v-locale-provider>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useHomeLang } from '@/composables/useHome';
import { useRentalLang } from '@/composables/useRentalLang';

const props = defineProps<{
  label: string;
  // Выбрать можно только день после этой даты (YYYY-MM-DD). По умолчанию после сегодня: так требует бэкенд
  after?: string | null;
  rules?: Array<(v: string) => true | string>;
  hideDetails?: boolean;
}>();
const model = defineModel<string | null>({ required: true });
const emit = defineEmits<{ picked: [] }>();

const { lang } = useHomeLang();
const { r } = useRentalLang();
const open = ref(false);

const locale = computed(() => (lang.value === 'kg' ? 'ky' : lang.value));
const date = computed(() => (model.value ? toDate(model.value) : null));
const min = computed(() => {
  const d = props.after ? toDate(props.after) : new Date(new Date().setHours(0, 0, 0, 0));
  d.setDate(d.getDate() + 1);
  return d;
});
const shown = computed(() => date.value?.toLocaleDateString(locale.value, { weekday: 'short', day: 'numeric', month: 'long' }) ?? '');

function toDate(iso: string) {
  return new Date(`${iso.slice(0, 10)}T00:00`);
}

function pick(value: unknown) {
  const d = value as Date;
  // toISOString сдвинул бы дату на день из-за часового пояса
  model.value = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  open.value = false;
  emit('picked');
}

defineExpose({ show: () => { open.value = true; } });
</script>
