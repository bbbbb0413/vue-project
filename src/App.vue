<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'

const route = useRoute()
const router = useRouter()

// 홈('/')에서만 목록 표시, 실습 페이지로 이동하면 사라짐
const showNav = computed(() => route.path === '/')

const grouped = computed(() =>
  router
    .getRoutes()
    .filter((r) => r.meta?.group)
    .reduce((acc, r) => ((acc[r.meta.group] ??= []).push(r), acc), {}),
)
</script>

<template>
  <header class="header">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink to="/weather">Weather</RouterLink>
  </header>

  <!-- 목록 화면 -->
  <div v-if="showNav" class="list-page">
    <section v-for="(items, group) in grouped" :key="group">
      <h3>{{ group }}</h3>
      <ul>
        <li v-for="r in items" :key="r.name">
          <RouterLink :to="{ name: r.name }">{{ r.meta.label }}</RouterLink>
        </li>
      </ul>
    </section>
  </div>

  <!-- 실습 화면 -->
  <main v-else class="content">
    <RouterLink to="/" class="back">← 목록으로</RouterLink>
    <RouterView />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
