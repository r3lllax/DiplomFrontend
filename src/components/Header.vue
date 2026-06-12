<script setup>
import { inject, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { usePlayer } from '@/hooks/usePlayer.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/hooks/useToast.js'
const getToken = inject('getToken')
const deleteToken = inject('deleteToken')
const router = useRouter()
const {resetPlayer} = usePlayer()
const toast = useToast()
const logout = async () => {
  const res = await apiFetch('GET', '/logout')
  if (res === null) {
    deleteToken()
    await router.push({ name: 'login' })
    resetPlayer()
  }
  toast.info('Вы вышли из аккаунта.')
}
const screenWidth = ref(window.innerWidth)
const isAuth = inject('isAuthenticated')
const { state: playerState, toggleVisibility } = usePlayer()
</script>

<template>
  <header>
    <div class="header-inner">
      <nav class="header-menu">
        <RouterLink v-if="isAuth" :to="{ name: 'home' }" class="header-menu_link">Главная</RouterLink>
        <RouterLink v-if="isAuth" :to="{ name: 'songs' }" class="header-menu_link">Треки</RouterLink>
        <RouterLink v-if="isAuth" :to="{ name: 'playlists' }" class="header-menu_link">Плейлисты</RouterLink>
        <RouterLink v-if="isAuth" :to="{ name: 'favorites' }" class="header-menu_link">Любимое</RouterLink>
        <RouterLink v-if="isAuth" :to="{ name: 'statistics' }" class="header-menu_link">Статистика</RouterLink>
        <RouterLink
          v-if="getToken()?.length !== 0"
          :to="{ name: 'profile' }"
          class="header-menu_link"
          >Профиль</RouterLink
        >
        <RouterLink
          v-if="getToken()?.length === 0"
          :to="{ name: 'login' }"
          class="header-menu_link active"
          >Вход</RouterLink
        >
        <a
          v-else
          @click.prevent="
            () => {
              logout()
            }
          "
          style="cursor: pointer"
          class="header-menu_link active"
          >Выход</a
        >
      </nav>

      <div
        v-if="playerState.currentTrack && !playerState.isVisible && screenWidth < 900"
        class="mini-player"
        @click.stop="toggleVisibility"
      >
        <PlayingWaves v-if="playerState.isPlaying" :count="3" :high="'-5px'" />
        <div class="mini-track-info">
          <span class="mini-track-name">{{ playerState.currentTrack.name }}</span>
          <span class="mini-track-author">{{ playerState.currentTrack.author }}</span>
        </div>
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </div>
      <input type="checkbox" name="menu" id="menu" />
      <label for="menu" class="header-label">
        <span class="brand">
          <img src="@/assets/images/logo.png" alt="Logo" class="logo" />
          <span class="menu-title">Contrast</span>
        </span>
      </label>
    </div>
  </header>
</template>

<style scoped>
.header-menu_link.router-link-exact-active {
  background-color: var(--black-soft);
}
</style>
