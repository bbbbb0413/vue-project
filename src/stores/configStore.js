import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useConfigStore = defineStore('config', () => {
  // 온도 단위 상태 ('celsius' 또는 'fahrenheit')
  const unit = ref('celsius')

  // 현재 단위에 맞는 기호(℃ / ℉)
  const unitSymbol = computed(() => (unit.value === 'celsius' ? '℃' : '℉'))

  // 단위 토글
  function toggleUnit() {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  // 데이터는 항상 섭씨로 저장되어 있으므로, 화면에 표시할 때 현재 단위에 맞게 변환
  function toDisplayTemp(celsius) {
    if (unit.value === 'fahrenheit') {
      return Math.round((celsius * 9) / 5 + 32)
    }
    return celsius
  }

  return { unit, unitSymbol, toggleUnit, toDisplayTemp }
})
