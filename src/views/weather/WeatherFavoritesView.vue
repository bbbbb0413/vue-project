<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { weathers } from '@/data/weathers'
import { useFavoritesStore } from '@/stores/favoritesStore'

const router = useRouter()
const favoritesStore = useFavoritesStore()

const list = computed(() => weathers.filter((w) => favoritesStore.isFavorite(w.id)))

const goDetail = (id) => router.push({ name: 'weather-detail', params: { cityId: id } })
</script>

<template>
  <section>
    <h2>즐겨찾는 지역</h2>
    <el-empty v-if="!list.length" description="즐겨찾기한 지역이 없습니다." />
    <ul v-else class="fav">
      <li v-for="w in list" :key="w.id">
        <el-button type="primary" plain @click="goDetail(w.id)">{{ w.name }} 상세보기</el-button>
        <el-button @click="favoritesStore.toggleFavorite(w.id)">해제</el-button>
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
