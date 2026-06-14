<script setup>
import { inject, nextTick, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'
import PlaylistCard from '@/components/PlaylistCard.vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import AppLoader from '@/components/AppLoader.vue'

const payload = inject('payload')
const playlists = ref([])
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
const optionsAll = ref({
  totalRows: 0,
  isLoading: false,
  canLoadMore: true,
  pagination: {
    currentPage: 1,
    from: 0,
    count: 30,
  },
})
const playlistsAll = ref([])

const loadMorePlaylists = async () => {
  if (options.value.isLoading || !options.value.canLoadMore) return

  options.value.isLoading = true
  const { from, count } = options.value.pagination

  try {
    const res = await apiFetch(
      'GET',
      `/users/${payload.value.userID}/playlists?start=${from}&count=${count}`,
    )

    if (res.playlists?.length) {
      playlists.value.push(...res.playlists)
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage++

      if (res.playlists?.length < count) {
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
          loadMorePlaylists()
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
const loadMoreAllPlaylists = async () => {
  if (optionsAll.value.isLoading || !optionsAll.value.canLoadMore) return

  optionsAll.value.isLoading = true
  const { from, count } = optionsAll.value.pagination

  try {
    const res = await apiFetch('GET', `/playlists?start=${from}&count=${count}`)

    if (res.playlists?.length) {
      playlistsAll.value.push(...res.playlists)
      optionsAll.value.totalRows = res.totalRows
      optionsAll.value.pagination.from += count
      optionsAll.value.pagination.currentPage++

      if (res.playlistsAll?.length < count) {
        optionsAll.value.canLoadMore = false
        finishAll()
      } else {
        await nextTick()
        if (
          triggerRefAll?.value &&
          isTriggerVisibleAll() &&
          optionsAll.value.canLoadMore &&
          !optionsAll.value.isLoading
        ) {
          loadMoreAllPlaylists()
        }
      }
    } else {
      optionsAll.value.canLoadMore = false
      finishAll()
    }
  } catch (err) {
    console.error('Ошибка подгрузки:', err)
    optionsAll.value.canLoadMore = false
    finishAll()
  } finally {
    optionsAll.value.isLoading = false
  }
}
const { triggerRef, finish } = useInfiniteScroll(loadMorePlaylists, {
  rootMargin: '0px 0px 0px 0px',
})
const { triggerRef: triggerRefAll, finish: finishAll } = useInfiniteScroll(loadMoreAllPlaylists, {
  rootMargin: '0px 0px 0px 0px',
})
function isTriggerVisible() {
  if (!triggerRef.value) return false
  const rect = triggerRef.value.getBoundingClientRect()
  const buffer = 300
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}
function isTriggerVisibleAll() {
  if (!triggerRefAll.value) return false
  const rect = triggerRefAll.value.getBoundingClientRect()
  const buffer = 300
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}

onMounted(() => {
  loadMorePlaylists()
  loadMoreAllPlaylists()
})
</script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Избранные плейлисты</h2>
      <RouterLink :to="{ name: 'playlistCreate' }" href="playlist-edit.html" class="button">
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
    <p v-if="playlists?.length===0 && !options.isLoading">У вас нет избранных плейлистов</p>
    <div v-else class="card-grid">
      <PlaylistCard v-for="(playlist, index) in playlists" :playlist="playlist" :key="index" />
      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <AppLoader :visible="options.isLoading" type="wave" size="lg" :customColor="'#000'" />
        </div>
      </div>
    </div>

  </section>

  <section class="section">
    <div class="section-header">
      <h2>Все плейлисты</h2>
    </div>
    <div class="card-grid">
      <PlaylistCard v-for="(playlist, index) in playlistsAll" :playlist="playlist" :key="index" />
      <div ref="triggerRefAll" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <AppLoader :visible="options.isLoading" type="wave" size="lg" :customColor="'#000'" />

        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
