<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { weathers } from '@/data/weathers'

const router = useRouter()
const favorites = ref(['city_01', 'city_03'])

const list = computed(() => weathers.filter((w) => favorites.value.includes(w.id)))

const toggle = (id) => {
  favorites.value = favorites.value.includes(id) ? favorites.value.filter((v) => v !== id) : [...favorites.value, id]
}

const goDetail = (id) => router.push({ name: 'weather-detail', params: { cityId: id } })
</script>

<template>
  <section>
    <h2>즐겨찾는 지역</h2>
    <p v-if="!list.length">즐겨찾기한 지역이 없습니다.</p>
    <ul class="fav">
      <li v-for="w in list" :key="w.id">
        <button type="button" @click="goDetail(w.id)">{{ w.name }} · {{ w.temp }}℃</button>
        <button type="button" @click="toggle(w.id)">해제</button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.fav {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}
.fav li {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}
</style>
