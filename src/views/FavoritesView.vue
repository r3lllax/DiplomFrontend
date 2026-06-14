<script setup>
import { inject, nextTick, onMounted, ref, watch } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import apiFetch from '@/helpers/apiFetch.js'
import SongCard from '@/components/SongCard.vue'
import useJwtRefresher from '@/hooks/useJwtRefresher.js'
import { numToWord } from '../helpers/numbers.js'
import { secondsToHms } from '../helpers/times.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'
import AppLoader from '@/components/AppLoader.vue'

const songs = ref([])
const duration = ref()
const { state, playTrack } = usePlayer()
const options = ref({
  totalRows: 0,
  isLoading: false,
  canLoadMore: true,
  pagination: {
    currentPage: 1,
    from: 0,
    count: 30,
  },
})
const payload = inject('payload')

const loadMoreTracks = async () => {
  if (options.value.isLoading || !options.value.canLoadMore) return

  options.value.isLoading = true
  const { from, count } = options.value.pagination

  try {
    const res = await apiFetch(
      'GET',
      `/users/${payload.value?.userID}/likes?start=${from}&count=${count}`,
    )

    if (res.songs?.length) {
      songs.value.push(...res.songs)
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage++
      duration.value = res.duration

      if (res.songs?.length < count) {
        options.value.canLoadMore = false
        finish()
      } else {
        await nextTick()
        if (
          triggerRef.value &&
          isTriggerVisible() &&
          options.value.canLoadMore &&
          !options.value.isLoading
        ) {
          loadMoreTracks()
        }
      }
    } else {
      options.value.canLoadMore = false
      finish()
    }
  } catch (err) {
    console.error('Ошибка подгрузки:', err)
    options.value.canLoadMore = false
    finish()
  } finally {
    options.value.isLoading = false
  }
}

const { triggerRef, finish } = useInfiniteScroll(loadMoreTracks, {
  rootMargin: '0px 0px 0px 0px',
})
function isTriggerVisible() {
  if (!triggerRef.value) return false
  const rect = triggerRef.value.getBoundingClientRect()
  const buffer = 300
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}

function play(track, index) {
  playTrack(track, index, songs.value)
}
watch(songs, (newSongs, oldSongs) => {
  if (newSongs) {
    state.playlist = newSongs
  }
})
onMounted(() => {
  loadMoreTracks()
})
const playFromZero = () => {
  if (state.isPlaying) return
  const song = songs.value[0]
  play(song, 0)
}
const playByShuffle = () => {
  const song = songs.value[Math.floor(Math.random() * songs.value.length)]
  const index = songs.value.indexOf(song)
  play(song, index)
}
</script>

<template>
  <section class="entity-hero">
    <div class="entity-cover" style="background: linear-gradient(135deg, #2b2b2b, var(--like))">
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          color: #fff;
        "
      >
        <svg viewBox="0 0 24 24" fill="currentColor" style="width: 80px; height: 80px">
          <path
            d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
          />
        </svg>
      </div>
    </div>
    <div class="entity-meta">
      <span class="type">Коллекция</span>
      <h1 class="title">Любимые треки</h1>
      <p class="description">Всё, что вы лайкнули, в одном месте.</p>
      <div class="meta-row">
        <span
          >{{ options.totalRows }} {{ numToWord(songs?.length, ['трек', 'трека', 'треков']) }}</span
        >
        <span>·</span>
        <span>{{ secondsToHms(duration) }}</span>
      </div>
      <div class="entity-actions">
        <button type="button" class="button" @click="playFromZero">
          <svg v-if="!state.isPlaying" class="ico" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          <PlayingWaves v-else :count="3" />
          Слушать
        </button>
        <button type="button" class="button-secondary" @click="playByShuffle">
          <svg
            class="ico"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M16 3h5v5" />
            <path d="M4 20l17-17" />
            <path d="M21 16v5h-5" />
            <path d="M15 15l6 6" />
            <path d="M4 4l5 5" />
          </svg>
          Перемешать
        </button>
      </div>
    </div>
  </section>
  <AppLoader :visible="options.isLoading" overlay type="wave" text="Загрузка..." />
  <section v-if="songs" class="section">
    <div class="card-grid">
      <SongCard v-for="(song, index) in songs" :play="play" :song="song" :idx="index" />
      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader" style="display: flex; width: 100%; align-items: center; justify-content: center;">
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
