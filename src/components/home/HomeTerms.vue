<template>
  <div class="home-terms">
    <div v-for="term in t.terms" :key="term.title" class="home-terms__item">
      <h3>{{ term.title }}</h3>
      <p>{{ term.text }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHomeLang } from '@/composables/useHome';

const { t } = useHomeLang();
</script>
