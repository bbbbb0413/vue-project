<script setup>
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from '@/components/hands-on/UnitToggler.vue'
</script>

<template>
  <div class="weather-layout">
    <nav class="weather-nav">
      <RouterLink :to="{ name: 'weather-home' }">대시보드</RouterLink>
      <RouterLink :to="{ name: 'weather-favorites' }">즐겨찾기</RouterLink>
      <RouterLink :to="{ name: 'weather-about' }">서비스 소개</RouterLink>
      <UnitToggler />
    </nav>
    <RouterView v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>
  </div>
</template>

<style scoped>
.weather-nav {
  display: flex;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 1.5rem;
}
.weather-nav a.router-link-exact-active {
  font-weight: 700;
  color: var(--color-text);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
