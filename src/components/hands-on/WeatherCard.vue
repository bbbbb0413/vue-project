<script setup>
import { useConfigStore } from '@/stores/configStore'

// 1. 상위로부터 단방향 주입받을 객체 데이터 규격 검수 (매크로)
defineProps({
  cityItem: {
    type: Object,
    required: true,
  },
})

// 2. 상위로 송신할 두 가지 경로의 커스텀 이벤트 식별자 등록 (매크로)
const emit = defineEmits(['select-card', 'click-detail'])

const configStore = useConfigStore()
</script>

<template>
  <div class="weather-card" @click="emit('select-card', `${cityItem.name}이 선택되었습니다.`)">
    <h4>{{ cityItem.name }} ({{ cityItem.status }})</h4>
    <p>현재 기온: {{ configStore.toDisplayTemp(cityItem.temp) }}{{ configStore.unitSymbol }}</p>

    <el-tag v-if="cityItem.temp >= 25" type="danger">🔥 더움</el-tag>
    <el-tag v-else type="primary">❄️ 선선함</el-tag>

    <el-button class="btn-detail" size="small" type="primary" plain @click.stop="emit('click-detail', cityItem.name, cityItem.status)">상세보기</el-button>
  </div>
</template>

<style scoped>
.weather-card {
  background: #f5f7fa;
  border: 1px solid #dee2e6;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
}
.btn-detail {
  position: absolute;
  right: 12px;
  top: 15px;
  padding: 6px 10px;
  cursor: pointer;
}
</style>
