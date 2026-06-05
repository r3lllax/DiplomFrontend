<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import apiFetch from '@/helpers/apiFetch.js'
import SongCard from '@/components/SongCard.vue'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'

const songs = ref([])
const options = ref({
  totalRows:0,
  isLoading:false,
  canLoadMore:true,
  pagination:{
    currentPage:1,
    from:0,
    count:30
  }
})
const { playTrack } = usePlayer();
const {state} = usePlayer()
function play(track, index) {
  playTrack(track, index, songs.value);
}

const loadMoreTracks = async () => {
  if (options.value.isLoading || !options.value.canLoadMore) return

  options.value.isLoading = true
  const { from, count } = options.value.pagination

  try {
    const res = await apiFetch('GET', `/songs/?start=${from}&count=${count}`)

    if (res.data?.length) {
      songs.value.push(...res.data)
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage ++

      if (res.data.length < count) {
        options.value.canLoadMore = false
        finish()
      } else {
        await nextTick()
        if (triggerRef.value && isTriggerVisible() && options.value.canLoadMore && !options.value.isLoading) {
          loadMoreTracks() // рекурсивно грузим следующую страницу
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
  const buffer = 300 // соответствует rootMargin: '0px 0px 300px 0px'
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}
onMounted(() => {
  if (songs.value.length === 0 && options.value.canLoadMore) {
    loadMoreTracks()
  }
})




watch(songs, (newSongs) => {
  if (newSongs.length) {
    state.playlist = newSongs
  }
}, { deep: false })
</script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Все треки</h2>
      <RouterLink :to="{name:'songCreate'}" class="button">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Загрузить трек
      </RouterLink>
    </div>
    <div class="card-grid">
      <SongCard v-for="(song,index) in songs" :play="play" :song="song" :idx="index" />

      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <span>Загрузка...</span>
        </div>
      </div>


    </div>
  </section>
</template>

<style scoped></style>
