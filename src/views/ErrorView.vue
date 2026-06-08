<script setup>
import { useRoute } from 'vue-router'
import { onMounted, ref, watch } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import apiFetch from '@/helpers/apiFetch.js'
import SongCard from '@/components/SongCard.vue'

const route = useRoute()

const error = route.name === 'forbidden' ? '403' : '404'
const message =
  route.name === 'forbidden'
    ? 'Доступ ограничен. Возможно, ссылка устарела или изменилась приватность ресурса. Но у нас есть для вас кое-что ещё.'
    : 'Кажется, этот трек не найден. Возможно, ссылка устарела или страница была удалена. Но у нас есть для вас кое-что ещё.'

const songs = ref()
const isLoading = ref(false)
const { playTrack } = usePlayer()
const { state } = usePlayer()
const loadSongs = async (from = 0, count = 5) => {
  songs.value = null
  isLoading.value = true
  const res = await apiFetch('GET', `/songs/?start=${from}&count=${count}&sorted=true`)
  if (res.ok) {
    songs.value = res.data
  }
  isLoading.value = false
}

watch(songs, (newSongs, oldSongs) => {
  if (newSongs) {
    state.playlist = newSongs
  }
})
function play(track, index) {
  playTrack(track, index, songs.value)
}
onMounted(async () => {
  await loadSongs()
})
</script>

<template>
  <div class="error-hero">
    <!--    <div class="error-icon">-->
    <!--      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">-->
    <!--        <path d="M3 8L12 3L21 8L12 13L3 8Z" />-->
    <!--        <path d="M5 12V18L12 23L19 18V12" />-->
    <!--        <path d="M12 13V23" />-->
    <!--        <circle cx="12" cy="9" r="2" fill="var(&#45;&#45;black)"/>-->
    <!--        <line x1="8" y1="4" x2="8" y2="7" />-->
    <!--        <line x1="16" y1="4" x2="16" y2="7" />-->
    <!--      </svg>-->
    <!--    </div>-->
    <div class="error-code">{{ error }}</div>
    <h1>Страница утеряна в ритме</h1>
    <p>
      {{ message }}
    </p>
    <div class="error-actions">
      <RouterLink :to="{ name: 'home' }" class="button">
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5v14l11-7z" /></svg>
        На главную
      </RouterLink>
      <RouterLink :to="{ name: 'songs' }" class="button-secondary">
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 6h16M4 12h10M4 18h10" />
          <circle cx="18" cy="16" r="3" />
        </svg>
        К трекам
      </RouterLink>
    </div>
  </div>

  <section class="section">
    <div class="section-header">
      <h2>Возможно, вам понравятся популярные треки</h2>
      <RouterLink :to="{ name: 'songs' }" class="link-more">все треки →</RouterLink>
    </div>
    <div class="card-grid">
      <SongCard v-for="(song, index) in songs" :play="play" :song="song" :idx="index" />
    </div>
  </section>
</template>

<style scoped></style>
