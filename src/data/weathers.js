// 실제 온도/날씨 상태는 더 이상 여기 담지 않고, OpenWeatherMap API로 실시간 조회한다.
// query: OpenWeatherMap 검색용 영문 도시명
export const weathers = [
  { id: 'city_01', name: '서울', query: 'Seoul' },
  { id: 'city_02', name: '수원', query: 'Suwon' },
  { id: 'city_03', name: '부산', query: 'Busan' },
  { id: 'city_04', name: '속초', query: 'Sokcho' },
  { id: 'city_05', name: 'LA', query: 'Los Angeles' },
]

export const findWeather = (id) => weathers.find((w) => w.id === id) ?? null
