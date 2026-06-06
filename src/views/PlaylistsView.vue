<script setup>
import { inject, nextTick, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'
import PlaylistCard from '@/components/PlaylistCard.vue'

const payload = inject('payload')
const playlists = ref([])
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

const loadMorePlaylists = async () => {
  if (options.value.isLoading || !options.value.canLoadMore) return

  options.value.isLoading = true
  const { from, count } = options.value.pagination

  try {
    const res = await apiFetch("GET",`/users/${payload.value.userID}/playlists?start=${from}&count=${count}`)

    if (res.playlists?.length) {
      playlists.value.push(...res.playlists)
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage ++

      if (res.playlists?.length < count) {
        options.value.canLoadMore = false
        finish()
      } else {
        await nextTick()
        if (triggerRef.value && isTriggerVisible() && options.value.canLoadMore && !options.value.isLoading) {
          loadMorePlaylists() // рекурсивно грузим следующую страницу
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

const { triggerRef, finish } = useInfiniteScroll(loadMorePlaylists, {
  rootMargin: '0px 0px 0px 0px',
})
function isTriggerVisible() {
  if (!triggerRef.value) return false
  const rect = triggerRef.value.getBoundingClientRect()
  const buffer = 300 // соответствует rootMargin: '0px 0px 300px 0px'
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}

onMounted(()=>{
  loadMorePlaylists()
})
</script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Избранные плейлисты</h2>
      <RouterLink :to="{name:'playlistCreate'}" href="playlist-edit.html" class="button">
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
        Создать плейлист
      </RouterLink>
    </div>
    <div class="card-grid">
      <PlaylistCard v-for="(playlist,index) in playlists" :playlist="playlist" :key="index" />
      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <span>Загрузка...</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Все плейлисты</h2>
      <RouterLink :to="{name:'playlists'}" class="link-more">Все →</RouterLink>
    </div>
    <div class="card-grid">
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/jazz/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Smooth Jazz Café</span>
        <span class="card-sub">от Liana K.</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/retro/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Synthwave 80s</span>
        <span class="card-sub">от Maxx</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/rain/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Rainy Mood</span>
        <span class="card-sub">от sasha</span>
      </a>
    </div>
  </section>
</template>

<style scoped></style>
