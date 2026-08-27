# vue

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```


### 1. 프로젝트 생성 
1.  
```sh 
npm create vue@3.22.3
npm notice run npx
npm notice run 'create-vue'
┌  Vue.js - The Progressive JavaScript Framework
│
◇  Project name (target directory):
│  vue
│
◇  Use TypeScript?
│  No
│
◇  Select features to include in your project: (↑/↓ to navigate, space to select, a to toggle all, enter to confirm)
│  Router (SPA development), Pinia (state management), Linter (error prevention), Prettier (code formatting)
│
◇  Select experimental features to include in your project: (↑/↓ to navigate, space to select, a to toggle all, enter to confirm)
│  none
│
◇  Skip all example code and start with a blank Vue project?
│  No

Scaffolding project in /Users/seungwon/Documents/수업자료/vuejs /vue...
│
└  Done. Now run:

   cd vue
   npm install
   npm run format
   npm run dev

| Optional: Initialize Git in your project directory with:

   git init && git add -A && git commit -m "initial commit"
```
2. Sample 코드를 각각 다른 경로에서 확인할수 있도록 자동 라우팅 설정 추가(index.js, App.vue)

### 2. Weather MockUp
1. 도시 데이터 추가하여 정상적으로 노출 되는지 확인 

### 3. Weather Composition
1. 더운 도시만 보기 기능 추가

- `showHotOnly` (ref): 체크박스와 `v-model`로 연결된 `true`/`false` 상태
- `visibleWeatherList` (computed): `filteredWeatherList`를 재료로 25°C 이상만 한 번 더 필터링한 최종 목록
- `hotCityCount` (computed): 검색 결과 중 더운 도시 개수, computed는 배열뿐 아니라 숫자도 계산 가능
- `watch(showHotOnly)`: 체크박스를 켜고 끌 때 이전 값(`oldVal`)과 새 값(`newVal`)을 콘솔에 출력
- 빈 목록 문구는 필터 상태에 따라 '검색 결과 없음'과 '더운 도시 없음'으로 구분해 표시

### 4.. Weather Component 

1. BaseDashboardCard 개선
title을 props로 부모로 부터 전달받게하여 대시보드 제목을 한곳에서 관리할수 있도록 개선(현재 SearchBar 와 Parent에 존재함)


### 5. Weather Router

1. Mock Data 분리 (`src/data/weathers.js`)
   `WeatherParent.vue` 안의 배열을 별도 파일로 옮김. Home / Detail / Favorites 세 화면이 같은 데이터를 참조해야 해서 한 곳에서 관리하도록 함. 단건 조회용 `findWeather(id)`도 함께 export

2. `/weather` 하위 중첩 라우팅
   기존 `/`는 문법 예제 목록으로 사용 중이라 과제 화면은 `/weather` 아래로 묶음. `WeatherLayout.vue`에 `<RouterView />`를 두어 화면이 바뀌어도 상단 메뉴는 유지됨

3. 즐겨찾기 view (`WeatherFavoritesView.vue`)
   추가 view로 작성. 즐겨찾기한 도시 ID 배열을 `ref`로 들고 `computed`로 해당 도시만 걸러 표시

4. 검색
   `SearchBar`의 `update-query` 이벤트로 받은 입력값을 `computed`에서 필터링. 도시 이름과 코드 둘 다 검색되며 대소문자 구분 없음

5. 상세 이동 시 ID 변환
   `WeatherCard`가 도시 이름을 emit하는데 라우팅에는 ID가 필요해 view에서 이름으로 도시를 찾아 ID로 `router.push()` 처리. 기본 컴포넌트는 수정하지 않음

6. 상세 페이지에서 `watch` 사용
   `onMounted`만으로는 상세 페이지에서 다른 도시로 이동할 때 화면이 갱신되지 않아 `cityId`를 `watch`로 감시

7. 잘못된 도시 코드 처리
   없는 코드로 접근 시 404가 아닌 상세 페이지 내 안내 문구로 표시

### 6. Weather Store (Pinia)

1. 단위 설정 스토어 (`src/stores/configStore.js`)
   온도 단위(`unit`: `'celsius'` | `'fahrenheit'`)를 전역 상태로 관리. `unitSymbol`(℃/℉ 기호)과 `toggleUnit()`(단위 전환), `toDisplayTemp(celsius)`(섭씨 값을 현재 단위에 맞게 변환) 세 가지를 제공. 원본 데이터(`weathers.js`)는 항상 섭씨로 유지하고, 화면에 표시할 때만 이 함수로 변환

2. `UnitToggler.vue` (`src/components/hands-on/UnitToggler.vue`)
   현재 단위와 토글 버튼만 있는 단순한 컴포넌트. `WeatherLayout.vue`의 상단 네비게이션(`weather-nav`) 안에 배치하고 `margin-left: auto`로 우측 정렬해서 "네비게이션 바 옆"에 보이도록 함

3. 메인/상세 화면에 단위 적용
   `WeatherCard.vue`(메인 대시보드에서 사용)와 `WeatherDetailView.vue`(상세 페이지) 두 곳에서 각각 `configStore.toDisplayTemp()` + `configStore.unitSymbol`을 호출해 온도를 표시. 두 파일에 같은 호출 코드가 중복되지만, 과제 안내대로 Composable 추출은 하지 않음(범위 제외)

4. 추가 Store: 즐겨찾기 스토어 (`src/stores/favoritesStore.js`)
   기존에는 `WeatherFavoritesView.vue` 안에만 있던 즐겨찾기 목록(로컬 `ref`)을 Pinia 스토어로 옮김. `favoriteIds`, `isFavorite(id)`, `toggleFavorite(id)`만 있는 단순한 구조(`configStore`와 동일한 패턴)

### 7. Axios & 외부 API 연동

1. Axios 설치 및 API 키 관리
   `npm install axios`로 설치. API 키는 소스 코드에 직접 적지 않고 `.env` 파일의 `VITE_OPENWEATHER_API_KEY`로 관리(`import.meta.env.VITE_OPENWEATHER_API_KEY`로 사용). `.env`는 `.gitignore`에 추가해 커밋되지 않도록 하고, 키 발급 후 채워 넣을 항목만 보여주는 `.env.example`을 대신 커밋함

2. 실제 날씨 데이터 적용
   기존 `weathers.js`의 하드코딩된 `temp`/`status`를 제거하고, 도시 메타데이터(`name`, OpenWeatherMap 조회용 영문명 `query`)만 남김. 실제 온도/날씨 상태는 OpenWeatherMap 무료 API인 Current Weather Data(`/data/2.5/weather`)로 조회
   - 메인 대시보드(`WeatherHomeView.vue`): 5개 도시를 `Promise.all`로 동시 조회해 목록 구성. 로딩 중/에러 상태 문구 추가
   - 상세 페이지(`WeatherDetailView.vue`): 해당 도시 하나를 조회해 기온·날씨·습도·풍속 표시

3. OpenWeatherMap의 다른 무료 API 추가: Air Pollution API(`/data/2.5/air_pollution`)
   상세 조회로 얻은 위도/경도(`coord`)로 대기오염 정보를 추가 호출해, 대기질 지수(1~5)를 "좋음~매우 나쁨" 문구로 변환해 상세 페이지에 표시

4. OpenWeatherMap이 아닌 외부 무료 API 추가: Open-Meteo 지오코딩 API(`geocoding-api.open-meteo.com`)
   도시 영문명으로 국가명/시간대를 조회해 상세 페이지 목록에 텍스트로 표시 (처음에 국기 이미지를 붙였다가 불필요한 기능이라 제거하고 텍스트 정보만 남김)

5. 즐겨찾기 목록 단순화
   `weathers.js`에 더 이상 고정 온도가 없어서, 즐겨찾기 목록(`WeatherFavoritesView.vue`)에서는 실시간 온도를 다시 불러오지 않고 도시 이름만 표시하도록 단순화함. 실시간 상세 정보는 상세 페이지에서 확인

### 8. UI Library (Element Plus)

1. 라이브러리 등록
    `main.js`에서 `app.use(ElementPlus)`로 전체 등록하고 기본 스타일(`element-plus/dist/index.css`)을 불러옴.

2. 날씨 대시보드 화면에 적용
   순수 HTML 태그로 만들어져 있던 UI 요소들을 Element Plus 컴포넌트로 교체

### 9. Vite Build & Deployment (Vercel)

1. ESLint 점검
   `npm run lint` 실행해 에러 0건 확인

2. API 키 환경 변수 처리
   `.env`(`VITE_OPENWEATHER_API_KEY`)는 `.gitignore`로 커밋 제외, `.env.example`만 커밋. Vercel 프로젝트 설정의 Environment Variables에 동일한 키 등록

3. Build
   `npm run build`로 `dist/` 폴더에 정적 파일 생성

4. Vercel 배포
   `vercel.json`에 SPA rewrite 규칙(`/(.*)` → `/index.html`) 추가. Vercel 대시보드에서 저장소 Import (Framework: Vite, Build Command `npm run build`, Output Directory `dist`)
