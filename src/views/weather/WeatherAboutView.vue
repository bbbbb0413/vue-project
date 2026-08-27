<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <el-row justify="center">
    <el-col :xs="24" :sm="18" :md="14">
      <el-card shadow="never">
        <template #header>
          <h2 style="margin: 0">서비스 소개</h2>
        </template>

        <el-text size="large">
          Vue 3 Composition API, Vue Router, Pinia로 만든 실시간 기상 대시보드입니다. OpenWeatherMap API로 실제 날씨 데이터를 가져오고, 도시 카드를
          클릭하면 동적 경로(<code>/weather/:cityId</code>)로 이동해 상세 정보를 확인할 수 있습니다.
        </el-text>

        <el-divider />

        <el-space direction="vertical" alignment="start" :size="12" fill>
          <div><el-tag type="success">실시간 데이터</el-tag> OpenWeatherMap API로 실제 온도 · 날씨 · 대기질 조회</div>
          <div><el-tag type="success">단위 변환</el-tag> 섭씨/화씨 단위를 버튼 하나로 전환</div>
          <div><el-tag type="success">즐겨찾기</el-tag> 관심 도시를 저장하고 목록에서 바로 확인</div>
          <div><el-tag type="success">라우팅</el-tag> 지연 로딩 + 중첩 라우팅으로 화면 구성</div>
        </el-space>

        <el-divider />

        <el-button type="primary" @click="router.push({ name: 'weather-home' })">← 메인 대시보드로 돌아가기</el-button>
      </el-card>
    </el-col>
  </el-row>
</template>
