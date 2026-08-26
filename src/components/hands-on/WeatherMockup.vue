<script setup>
import { ref } from 'vue'

const weatherList = ref([
  {
    id: 'city_01',
    name: '서울',
    temp: 28,
    status: '맑음',
  },
  {
    id: 'city_02',
    name: '수원',
    temp: 24,
    status: '비',
  },
  {
    id: 'city_03',
    name: '부산',
    temp: 26,
    status: '구름',
  },
  {
    id: 'city_04',
    name: '속초',
    temp: 21,
    status: '눈',
  },
  {
    id: 'city_05',
    name: 'LA',
    temp: 30,
    status: '맑음',
  },
])

const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해보세요.')
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <section class="search-box">
      <h3>🔍 도시 검색</h3>
      <!-- input type="text" v-model="searchQuery" placeholder="검색할 도시 이름 입력" / -->
      <input type="text" :value="searchQuery" @input="(e) => (searchQuery = e.target.value)" placeholder="검색할 도시 이름 입력" />
      <p>
        검색 중인 도시: <strong>{{ searchQuery }}</strong>
      </p>
    </section>

    <section class="list-box">
      <h3>🏙️ 지역별 날씨 현황</h3>

      <div v-for="item in weatherList" :key="item.id" class="weather-card" @click="selectedCityInfo = `${item.name}이 선택되었습니다.`">
        <h4>{{ item.name }} ({{ item.status }})</h4>
        <p>현재 기온: {{ item.temp }}°C</p>

        <span v-if="item.temp >= 25" class="badge hot">🔥 더움 (25도 이상)</span>
        <span v-else class="badge cool">❄️ 선선함 (25도 미만)</span>

        <button class="btn-detail" @click.stop="showDetail(item.name, item.status)">상세보기</button>
      </div>
    </section>

    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>

<style scoped>
.dashboard-wrapper {
  --line: #e5e7eb;
  --bg-soft: #f9fafb;
  --text: #111827;
  --text-sub: #6b7280;

  max-width: 720px;
  margin: 0 auto;
  padding: 24px;
  color: var(--text);
  font-family:
    'Pretendard',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
}

/* ── 공통 섹션 ── */
.search-box,
.list-box {
  background: var(--bg-soft);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
}

.search-box h3,
.list-box h3 {
  margin: 0 0 14px;
  font-size: 15px;
  font-weight: 700;
}

/* ── 검색 ── */
.search-box input {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 14px;
  font-size: 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.search-box input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
}

.search-box p {
  margin: 10px 0 0;
  font-size: 13px;
  color: var(--text-sub);
}

.search-box strong {
  color: #4f46e5;
}

/* ── 카드 ── */
.weather-card {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'title  action'
    'temp   action'
    'badge  action';
  align-items: center;
  gap: 4px 12px;

  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 16px 18px;
  margin-bottom: 10px;
  cursor: pointer;
  transition:
    border-color 0.15s,
    box-shadow 0.15s,
    transform 0.15s;
}

.weather-card:last-child {
  margin-bottom: 0;
}

.weather-card:hover {
  border-color: #c7d2fe;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transform: translateY(-1px);
}

.weather-card h4 {
  grid-area: title;
  margin: 0;
  font-size: 15px;
  font-weight: 700;
}

.weather-card p {
  grid-area: temp;
  margin: 0;
  font-size: 13px;
  color: var(--text-sub);
}

/* ── 배지 ── */
.badge {
  grid-area: badge;
  justify-self: start;
  margin-top: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}

.badge.hot {
  background: #fee2e2;
  color: #b91c1c;
}

.badge.cool {
  background: #dbeafe;
  color: #1d4ed8;
}

/* ── 버튼 ── */
.btn-detail {
  grid-area: action;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-sub);
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s,
    border-color 0.15s;
}

.btn-detail:hover {
  background: #4f46e5;
  border-color: #4f46e5;
  color: #fff;
}

/* ── 상태바 ── */
.status-bar {
  padding: 14px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #166534;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 10px;
}

/* ── 반응형 ── */
@media (max-width: 480px) {
  .dashboard-wrapper {
    padding: 16px;
  }

  .weather-card {
    grid-template-columns: 1fr;
    grid-template-areas:
      'title'
      'temp'
      'badge'
      'action';
  }

  .btn-detail {
    justify-self: stretch;
    margin-top: 12px;
  }
}
</style>
