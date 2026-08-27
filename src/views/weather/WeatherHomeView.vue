<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { weathers } from '@/data/weathers'
import BaseDashboardCard from '@/components/hands-on/BaseDashboardCard.vue'
import SearchBar from '@/components/hands-on/SearchBar.vue'
import WeatherCard from '@/components/hands-on/WeatherCard.vue'

const router = useRouter()
const keyword = ref('')
const message = ref('')

const filtered = computed(() => {
  const k = keyword.value.trim().toLowerCase()
  if (!k) return weathers
  return weathers.filter((w) => w.name.toLowerCase().includes(k) || w.id.toLowerCase().includes(k))
})

const onUpdateQuery = (value) => {
  keyword.value = value
}

const onSelect = (msg) => {
  message.value = msg
}

// WeatherCard는 (name, status)를 emit → view에서 id로 변환 후 이동
const goDetail = (name) => {
  const target = weathers.find((w) => w.name === name)
  if (!target) return
  router.push(`/weather/${target.id}`)
}
</script>

<template>
  <section class="home">
    <h2>실시간 기상 대시보드</h2>

    <SearchBar :current-query="keyword" @update-query="onUpdateQuery" />

    <p v-if="message" class="msg">{{ message }}</p>
    <p v-if="!filtered.length" class="empty">"{{ keyword }}"에 해당하는 도시가 없습니다.</p>

    <div class="grid">
      <BaseDashboardCard v-for="w in filtered" :key="w.id" :title="w.name">
        <WeatherCard :city-item="w" @select-card="onSelect" @click-detail="goDetail" />
      </BaseDashboardCard>
    </div>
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
.empty {
  opacity: 0.6;
}
</style>
