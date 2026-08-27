<script setup>
import { useRoute, RouterLink } from 'vue-router'
const route = useRoute()
</script>

<template>
  <section class="not-found">
    <h2>404 — 페이지를 찾을 수 없습니다</h2>
    <p><code>{{ route.fullPath }}</code> 경로는 정의되어 있지 않습니다.</p>
    <RouterLink to="/">← 실습 목록으로</RouterLink>
  </section>
</template>