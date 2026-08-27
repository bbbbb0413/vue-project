<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="about">
    <h2>서비스 소개</h2>
    <p>
      Vue 3 Composition API와 Vue Router 기반으로 제작한 기상 대시보드 실습 프로젝트입니다. Mock Data를 사용하며, 도시 카드 클릭 시 동적 경로
      매칭(<code>/weather/:cityId</code>)을 통해 상세 관측 정보를 조회합니다.
    </p>
    <ul>
      <li>라우터 지연 로딩(Lazy Loading)으로 초기 번들 최소화</li>
      <li>중첩 라우팅으로 대시보드 영역 레이아웃 공유</li>
      <li>Catch-all Route로 잘못된 경로 처리</li>
    </ul>
    <RouterLink :to="{ name: 'weather-home' }">← 메인 대시보드로 돌아가기</RouterLink>
  </section>
</template>
