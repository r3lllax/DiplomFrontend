<script setup>

import { computed, inject, onMounted, ref, watch } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import SongCard from '@/components/SongCard.vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import SongRow from '@/components/SongRow.vue'
const payload = inject('payload')

const songs = ref()
const isLoading = ref(false)
const { playTrack } = usePlayer();
const {state} = usePlayer()
const loadSongs = async (from=0,count=20) => {

  songs.value = null
  isLoading.value = true
  const res = await apiFetch("GET",`/songs/?start=${from}&count=${count}&sorted=true`)
  if (res.ok) {
    songs.value = res.data
  }
  isLoading.value = false
}


const recentlyTracks = ref([])
const loadRecentlyTracks = async () => {

  recentlyTracks.value = null
  isLoading.value = true
  const res = await apiFetch("GET",`/users/listen-statistics/recently`)
  if (res.ok) {
    recentlyTracks.value = res.statistics
  }
  isLoading.value = false
}

const mostPopular5Songs = computed(()=>{
  return songs.value?songs.value.slice(0,5):songs.value
})

function play(track, index) {
  playTrack(track, index, songs.value);
}
watch(songs,(newSongs,oldSongs)=>{
  if(newSongs && !state.isPlaying){
    state.playlist=newSongs;
  }
})

onMounted(async ()=> {
  await loadSongs();
  await loadRecentlyTracks();
})

</script>

<template>
  <section class="home-hero">
    <h1 class="Greeting">Добро пожаловать в <span>Contrast</span>
      <template v-if="payload.userName">
        <span>, </span>
        <span>{{payload.userName}}</span>
      </template>
    </h1>
    <p>
      Слушайте, лайкайте и собирайте свои плейлисты. Загружайте собственные треки и делитесь ими с
      другими.
    </p>
    <div class="hero-actions">
      <RouterLink :to="{name:'songs'}" class="button">
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
        Слушать
      </RouterLink>
      <RouterLink :to="{name:'songCreate'}" class="button-secondary">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Загрузить трек
      </RouterLink>
    </div>
  </section>

  <section class="quick-links">
    <RouterLink :to="{name:'favorites'}" class="quick-link">
      <span class="ico-wrap">
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
          />
        </svg>
      </span>
      Любимое
    </RouterLink>
    <RouterLink :to="{name:'playlists'}" class="quick-link">
      <span class="ico-wrap">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h10M4 18h10" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </span>
      Плейлисты
    </RouterLink>
    <RouterLink :to="{name:'myTracks'}" class="quick-link">
      <span class="ico-wrap">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </span>
      Мои треки
    </RouterLink>
    <RouterLink :to="{name:'statistics'}" class="quick-link">
      <span class="ico-wrap">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
      </span>
      Статистика
    </RouterLink>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Популярные треки</h2>
      <RouterLink :to="{name:'songs'}" class="link-more">Все треки →</RouterLink>
    </div>
    <div class="card-grid">

      <SongCard v-for="(song,index) in mostPopular5Songs" :play="play" :song="song" :idx="index" />
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Подборки плейлистов</h2>
      <RouterLink :to="{name:'playlists'}" class="link-more">Все плейлисты →</RouterLink>
    </div>
    <div class="card-grid">
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/sigmas/400" alt="" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Плейлист для сигм))</span>
        <span class="card-sub">14 треков</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/chill/400" alt="" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Lo-fi Evening</span>
        <span class="card-sub">23 трека</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/workout/400" alt="" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Workout Heavy</span>
        <span class="card-sub">18 треков</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/road/400" alt="" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Road Trip</span>
        <span class="card-sub">31 трек</span>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Недавно прослушанные</h2>
      <RouterLink :to="{name:'statistics'}" class="link-more">Статистика →</RouterLink>
    </div>
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-listens">Прослушиваний</span>
        <span class="duration">Последнее прослушивание</span>
      </div>
      <SongRow v-for="(song,index) in recentlyTracks" :song="song" :index="index" :key="index" :withTimeStamp="true" />
    </div>
  </section>
</template>

<style scoped></style>
