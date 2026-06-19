import { createRouter, createWebHistory } from 'vue-router'
import ErrorView from '@/views/ErrorView.vue'

// ========== Утилиты токена ==========
const TOKEN_KEY = 'token'

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

function setToken(tokenValue) {
  if (tokenValue) {
    localStorage.setItem(TOKEN_KEY, tokenValue)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

function isAuthenticated() {
  const token = getToken()
  return token && token.length > 0
}

// ========== Роутер ==========
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Публичные маршруты
    {
      name: 'home',
      path: '/',
      component: () => import('@/views/HomeView.vue'),
      meta: { requiresAuth: true, guestsOnly: false }
    },
    {
      name: 'login',
      path: '/login',
      component: () => import('@/views/AuthView.vue'),
      meta: { requiresAuth: false, guestsOnly: true }
    },
    {
      name: 'registration',
      path: '/registration',
      component: () => import('@/views/RegistrationView.vue'),
      meta: { requiresAuth: false, guestsOnly: true }
    },
    // Защищённые маршруты
    {
      name: 'favorites',
      path: '/favorites',
      component: () => import('@/views/FavoritesView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'myTracks',
      path: '/tracks/my',
      component: () => import('@/views/MyTracksView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'playlist',
      path: '/playlists/:id',
      component: () => import('@/views/PlaylistView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'playlistEdit',
      path: '/playlists/:id/edit',
      component: () => import('@/views/PlaylistEditView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'playlistCreate',
      path: '/playlists/new',
      component: () => import('@/views/PlaylistCreateView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'playlists',
      path: '/playlists',
      component: () => import('@/views/PlaylistsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'profile',
      path: '/profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'profileEdit',
      path: '/profile/edit',
      component: () => import('@/views/ProfileEditView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'user',
      path: '/users/:id',
      component: () => import('@/views/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'song',
      path: '/songs/:id',
      component: () => import('@/views/SongView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'songCreate',
      path: '/songs/new',
      component: () => import('@/views/SongCreateView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'songEdit',
      path: '/songs/:id/edit',
      component: () => import('@/views/SongEditView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'songs',
      path: '/songs',
      component: () => import('@/views/SongsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      name: 'statistics',
      path: '/statistics',
      component: () => import('@/views/StatisticsView.vue'),
      meta: { requiresAuth: true }
    },
    // Страницы ошибок
    {
      name: 'forbidden',
      path: '/forbidden',
      component: ErrorView,
      props: { code: 403, message: 'Доступ запрещён' }
    },
    {
      name: 'notfound',
      path: '/not-found',
      component: ErrorView,
      props: { code: 404, message: 'Страница не найдена' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/not-found'
    }
  ]
})

// Глобальный guard
//router.beforeEach((to, from, next) => {
//  const loggedIn = isAuthenticated()
//  const requiresAuth = to.meta.requiresAuth === true
// const guestsOnly = to.meta.guestsOnly === true

// if (requiresAuth && !loggedIn) {
//    return next({ name: 'login', query: { redirect: to.fullPath } })
//  }
//  if (guestsOnly && loggedIn) {
//    return next({ name: 'home' })
//  }
//  next()
//})

// Обработка ошибок загрузки чанков
//router.onError((error) => {
//  console.error('Route loading error:', error)
//  if (/Loading chunk .* failed/.test(error.message)) {
//    window.location.reload()
//  }
//})

export { getToken, setToken, isAuthenticated, TOKEN_KEY }
export default router
