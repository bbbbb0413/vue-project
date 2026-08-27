<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { findWeather } from '@/data/weathers'
import { useConfigStore } from '@/stores/configStore'
import { useFavoritesStore } from '@/stores/favoritesStore'

const props = defineProps({
  cityId: { type: String, required: true },
})

const router = useRouter()
const weather = ref(null)
const isLoading = ref(false)
const loadError = ref('')
const configStore = useConfigStore()
const favoritesStore = useFavoritesStore()

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

// 대기질 지수(1~5)를 사람이 읽기 쉬운 문구로 변환
const AQI_LABELS = { 1: '좋음', 2: '보통', 3: '민감군 주의', 4: '나쁨', 5: '매우 나쁨' }

const load = async (id) => {
  const meta = findWeather(id)
  if (!meta) {
    weather.value = null
    return
  }

  isLoading.value = true
  loadError.value = ''
  try {
    // 요구사항 1: OpenWeatherMap 실시간 날씨
    const weatherRes = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: { q: meta.query, appid: API_KEY, units: 'metric', lang: 'kr' },
    })
    const { lat, lon } = weatherRes.data.coord

    // 요구사항 2: OpenWeatherMap의 다른 무료 API(대기오염) 추가 연동
    const airRes = await axios.get('https://api.openweathermap.org/data/2.5/air_pollution', {
      params: { lat, lon, appid: API_KEY },
    })

    // 요구사항 3: OpenWeatherMap이 아닌 외부 무료 API(Open-Meteo 지오코딩, 키 불필요)로 국가/시간대 조회
    const geoRes = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: { name: meta.query, count: 1, language: 'ko', format: 'json' },
    })
    const geoInfo = geoRes.data.results?.[0]

    weather.value = {
      id: meta.id,
      name: meta.name,
      temp: weatherRes.data.main.temp,
      status: weatherRes.data.weather[0].description,
      humidity: weatherRes.data.main.humidity,
      wind: weatherRes.data.wind.speed,
      aqi: airRes.data.list[0].main.aqi,
      country: geoInfo?.country ?? '-',
      timezone: geoInfo?.timezone ?? '-',
    }
  } catch (error) {
    console.error('상세 날씨 정보 조회 실패:', error)
    loadError.value = '상세 날씨 정보를 가져오지 못했습니다. API 키를 확인해주세요.'
    weather.value = null
  } finally {
    isLoading.value = false
  }
}

onMounted(() => load(props.cityId))
watch(() => props.cityId, load)

const aqiLabel = computed(() => (weather.value ? (AQI_LABELS[weather.value.aqi] ?? '알 수 없음') : ''))

const goBack = () => router.push({ name: 'weather-home' })
</script>

<template>
  <section v-if="isLoading" class="detail">
    <p>상세 날씨 정보를 불러오는 중입니다...</p>
  </section>

  <section v-else-if="loadError" class="detail">
    <h2>{{ loadError }}</h2>
    <button type="button" @click="goBack">← 대시보드로</button>
  </section>

  <section v-else-if="weather" class="detail">
    <h2>{{ weather.name }} 상세 기상관측</h2>

    <dl class="spec">
      <div>
        <dt>도시 코드</dt>
        <dd>{{ weather.id }}</dd>
      </div>
      <div>
        <dt>현재 기온</dt>
        <dd>{{ configStore.toDisplayTemp(weather.temp) }}{{ configStore.unitSymbol }}</dd>
      </div>
      <div>
        <dt>날씨</dt>
        <dd>{{ weather.status }}</dd>
      </div>
      <div>
        <dt>습도</dt>
        <dd>{{ weather.humidity }}%</dd>
      </div>
      <div>
        <dt>풍속</dt>
        <dd>{{ weather.wind }}m/s</dd>
      </div>
      <div>
        <dt>대기질(AQI)</dt>
        <dd>{{ aqiLabel }}</dd>
      </div>
      <div>
        <dt>국가</dt>
        <dd>{{ weather.country }}</dd>
      </div>
      <div>
        <dt>시간대</dt>
        <dd>{{ weather.timezone }}</dd>
      </div>
    </dl>

    <button type="button" @click="favoritesStore.toggleFavorite(weather.id)">
      {{ favoritesStore.isFavorite(weather.id) ? '★ 즐겨찾기 해제' : '☆ 즐겨찾기 추가' }}
    </button>
    <button type="button" @click="goBack">← 대시보드로</button>
  </section>

  <section v-else class="detail">
    <h2>존재하지 않는 도시 코드입니다</h2>
    <p>요청한 코드: {{ cityId }}</p>
    <button type="button" @click="goBack">← 대시보드로</button>
  </section>
</template>

<style scoped>
.spec {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 0.75rem 1.5rem;
  margin-bottom: 1.5rem;
}
.spec div {
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.4rem;
}
dt {
  font-size: 0.8rem;
  opacity: 0.6;
}
dd {
  margin: 0.2rem 0 0;
  font-size: 1.25rem;
  font-weight: 600;
}
</style>
