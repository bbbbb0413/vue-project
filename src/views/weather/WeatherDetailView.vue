<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { findWeather } from '@/data/weathers'

const props = defineProps({
  cityId: { type: String, required: true },
})

const router = useRouter()
const weather = ref(null)

const load = (id) => {
  weather.value = findWeather(id)
}

onMounted(() => load(props.cityId))
watch(() => props.cityId, load)

const goBack = () => router.push({ name: 'weather-home' })
</script>

<template>
  <section v-if="weather" class="detail">
    <h2>{{ weather.name }} 상세 기상관측</h2>

    <dl class="spec">
      <div>
        <dt>도시 코드</dt>
        <dd>{{ weather.id }}</dd>
      </div>
      <div>
        <dt>현재 기온</dt>
        <dd>{{ weather.temp }}℃</dd>
      </div>
      <div>
        <dt>날씨</dt>
        <dd>{{ weather.status }}</dd>
      </div>
    </dl>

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
