<script setup>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import { computed, onMounted, provide, ref } from 'vue'
import useJwtRefresher from '@/hooks/useJwtRefresher.js'
import PlayerBar from '@/components/PlayerBar.vue'
import { useRoute } from 'vue-router'
import { usePlayer } from '@/hooks/usePlayer.js'
import ToastContainer from '@/components/ToastContainer.vue'
import LegalNoticeModal from '@/components/LegalNoticeModal.vue'

const token = ref(localStorage.getItem('token') || '')
const { state: playerState, toggleVisibility } = usePlayer()
const setToken = (newToken) => {
  localStorage.setItem('token', newToken)
  syncToken()
}
const getToken = () => {
  return token.value
}
const deleteToken = () => {
  localStorage.removeItem('token')
  token.value = ''
}

provide('setToken', setToken)
provide('getToken', getToken)
provide('deleteToken', deleteToken)

const syncToken = () => {
  token.value = localStorage.getItem('token')
}

const { payload, invalidToken } = useJwtRefresher(token, setToken)
provide('payload', payload)

provide('deleteToken', deleteToken)

const route = useRoute()
const isAuthenticated = computed(()=>token.value?.length > 0)
provide('isAuthenticated', isAuthenticated)
const shouldShowPlayer = computed(() => {
  return isAuthenticated && !hiddenRoutes.includes(route.name)
})

const hiddenRoutes = ['login', 'register']



onMounted(async ()=>{
})
const openPlayer = () => {
  if (!playerState.isVisible) toggleVisibility()
}
</script>

<template>
  <Header />
  <main class="container">
    <RouterView />
  </main>
  <Footer />
  <PlayerBar v-if="shouldShowPlayer" />
  <button
    v-if="shouldShowPlayer && !playerState.isVisible && playerState.currentTrack"
    class="floating-player-btn"
    @click="openPlayer"
    aria-label="Открыть плеер"
  >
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
  </button>
  <ToastContainer />
  <LegalNoticeModal />
</template>

<style scoped>
.floating-player-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #ffffff;
  border: none;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}
.floating-player-btn:hover {
  transform: scale(1.05);
}
</style>
