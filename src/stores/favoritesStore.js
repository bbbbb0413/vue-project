import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  // 즐겨찾기한 도시 ID 목록 (초기값: 서울, 부산)
  const favoriteIds = ref(['city_01', 'city_03'])

  function isFavorite(id) {
    return favoriteIds.value.includes(id)
  }

  function toggleFavorite(id) {
    favoriteIds.value = isFavorite(id) ? favoriteIds.value.filter((v) => v !== id) : [...favoriteIds.value, id]
  }

  return { favoriteIds, isFavorite, toggleFavorite }
})
