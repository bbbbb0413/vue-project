import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// ── 실습 파일 자동 수집 ──
const modules = import.meta.glob([
  '../components/practices/basic/*.vue',
  '../components/hands-on/*.vue',
])

const toKebab = (s) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()

const PREFIX_RULES = [
  { dir: 'practices/basic', strip: /^Sample(?=[A-Z])/ },
  // hands-on 은 규칙 없음 → 파일명 그대로
]

const autoRoutes = Object.entries(modules)
  .map(([file, loader]) => {
    const rel = file.replace('../components/', '').replace(/\.vue$/, '')
    const segments = rel.split('/')
    const fileName = segments.pop()
    const dir = segments.join('/')

    const rule = PREFIX_RULES.find((r) => r.dir === dir)
    const cleaned = rule ? fileName.replace(rule.strip, '') : fileName

    return {
      path: '/' + [...segments, toKebab(cleaned)].join('/'),
      name: `${dir}/${fileName}`,
      component: loader,
      meta: { group: dir, label: cleaned },
    }
  })
  .sort((a, b) => a.path.localeCompare(b.path))

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    ...autoRoutes,
  ],
})

export default router
