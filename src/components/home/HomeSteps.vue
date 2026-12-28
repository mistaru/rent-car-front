<template>
  <ol class="home-steps">
    <li v-for="step in t.steps" :key="step.title">
      <h3>{{ step.title }}</h3>
      <p>{{ step.text }}</p>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { useHomeLang } from '@/composables/useHome';

const { t } = useHomeLang();
</script>

<style scoped>
.home-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 32px;
  padding: 0;
  list-style: none;
  counter-reset: step;
}

.home-steps li {
  counter-increment: step;
}

.home-steps li::before {
  content: counter(step);
  font-family: Oswald, sans-serif;
  font-size: 40px;
  font-weight: 600;
  line-height: 1;
  color: #b8912a;
}

.home-steps h3 {
  margin: 10px 0 6px;
  font-size: 18px;
  color: #0b2f63;
}

.home-steps p {
  margin: 0;
  line-height: 1.6;
  color: #3c4658;
}
</style>
