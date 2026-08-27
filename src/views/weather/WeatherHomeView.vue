<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { weathers } from '@/data/weathers'
import BaseDashboardCard from '@/components/hands-on/BaseDashboardCard.vue'
import SearchBar from '@/components/hands-on/SearchBar.vue'
import WeatherCard from '@/components/hands-on/WeatherCard.vue'

const router = useRouter()
const keyword = ref('')
const message = ref('')
const weatherList = ref([])
const isLoading = ref(false)
const loadError = ref('')

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather'

// 요구사항 1: OpenWeatherMap 실시간 날씨 데이터를 5개 도시 동시 조회
const fetchWeatherList = async () => {
  isLoading.value = true
  loadError.value = ''
  try {
    const responses = await Promise.all(
      weathers.map((city) => axios.get(WEATHER_URL, { params: { q: city.query, appid: API_KEY, units: 'metric', lang: 'kr' } })),
    )
    weatherList.value = responses.map((res, i) => ({
      id: weathers[i].id,
      name: weathers[i].name,
      temp: res.data.main.temp,
      status: res.data.weather[0].description,
    }))
  } catch (error) {
    console.error('날씨 목록 조회 실패:', error)
    loadError.value = '날씨 데이터를 가져오지 못했습니다. API 키를 확인해주세요.'
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchWeatherList)

const filtered = computed(() => {
  const k = keyword.value.trim().toLowerCase()
  if (!k) return weatherList.value
  return weatherList.value.filter((w) => w.name.toLowerCase().includes(k) || w.id.toLowerCase().includes(k))
})

const onUpdateQuery = (value) => {
  keyword.value = value
}

const onSelect = (msg) => {
  message.value = msg
}

// WeatherCard는 (name, status)를 emit → view에서 id로 변환 후 이동
const goDetail = (name) => {
  const target = weatherList.value.find((w) => w.name === name)
  if (!target) return
  router.push(`/weather/${target.id}`)
}
</script>

<template>
  <section class="home">
    <h2>실시간 기상 대시보드</h2>

    <SearchBar :current-query="keyword" @update-query="onUpdateQuery" />

    <p v-if="isLoading" class="msg">날씨 데이터를 불러오는 중입니다...</p>
    <el-alert v-else-if="loadError" :title="loadError" type="error" :closable="false" show-icon />
    <template v-else>
      <p v-if="message" class="msg">{{ message }}</p>
      <el-empty v-if="!filtered.length" :description='`"${keyword}"에 해당하는 도시가 없습니다.`' />

      <div class="grid">
        <BaseDashboardCard v-for="w in filtered" :key="w.id" :title="w.name">
          <WeatherCard :city-item="w" @select-card="onSelect" @click-detail="goDetail" />
        </BaseDashboardCard>
      </div>
    </template>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
.msg {
  padding: 0.5rem 0.75rem;
  background: #f1f3f5;
  border-radius: 6px;
  font-size: 0.9rem;
}
</style>
