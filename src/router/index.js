import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'home',
      path: '/',
      component: () => import('@/views/HomeView.vue'),
      meta: {
        auth: {
          onlyAuthorized: false,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'login',
      path: '/login',
      component: () => import('@/views/AuthView.vue'),
      meta: {
        auth: {
          onlyAuthorized: false,
          onlyGuest: true,
        },
      },
    },
    {
      name: 'registration',
      path: '/registration',
      component: () => import('@/views/RegistrationView.vue'),
      meta: {
        auth: {
          onlyAuthorized: false,
          onlyGuest: true,
        },
      },
    },
    {
      name: 'favorites',
      path: '/favorites',
      component: () => import('@/views/FavoritesView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'myTracks',
      path: '/tracks/my',
      component: () => import('@/views/MyTracksView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'playlist',
      path: '/playlists/:id',
      component: () => import('@/views/PlaylistView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'playlistEdit',
      path: '/playlists/:id/edit',
      component: () => import('@/views/PlaylistEditView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'playlistCreate',
      path: '/playlists/new',
      component: () => import('@/views/PlaylistCreateView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'playlists',
      path: '/playlists',
      component: () => import('@/views/PlaylistsView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'profile',
      path: '/profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'profileEdit',
      path: '/profile/edit',
      component: () => import('@/views/ProfileEditView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'user',
      path: '/users/:id',
      component: () => import('@/views/ProfileView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'song',
      path: '/songs/:id',
      component: () => import('@/views/SongView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'songCreate',
      path: '/songs/new',
      component: () => import('@/views/SongCreateView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'songEdit',
      path: '/songs/:id/edit',
      component: () => import('@/views/SongEditView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'songs',
      path: '/songs',
      component: () => import('@/views/SongsView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'statistics',
      path: '/statistics',
      component: () => import('@/views/StatisticsView.vue'),
      meta: {
        auth: {
          onlyAuthorized: true,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'notfound',
      path: '/not-found',
      component: () => import('@/views/ErrorView.vue'),
      meta: {
        auth: {
          onlyAuthorized: false,
          onlyGuest: false,
        },
      },
    },
    {
      name: 'forbidden',
      path: '/forbidden',
      component: () => import('@/views/ErrorView.vue'),
      meta: {
        auth: {
          onlyAuthorized: false,
          onlyGuest: false,
        },
      },
    },
  ],
})

const isAuthenticated = () => !!localStorage.getItem('token')

router.beforeEach((to, from) => {
  // const { onlyAuthorized, onlyGuest } = to.meta.auth || {}
  // const loggedIn = isAuthenticated()

  // if (onlyAuthorized && !loggedIn) {
  //   return { name: 'login', query: { redirect: to.fullPath } }
  // }
  // if (onlyGuest && loggedIn) {
  //   return { name: 'home' }
  // }

  return true
})
export default router
