export const weathers = [
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '속초', temp: 21, status: '눈' },
  { id: 'city_05', name: 'LA', temp: 30, status: '맑음' },
]

export const findWeather = (id) => weathers.find((w) => w.id === id) ?? null