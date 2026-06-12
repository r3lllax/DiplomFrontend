<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import apiFetch from '@/helpers/apiFetch.js'
import SongCard from '@/components/SongCard.vue'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'
import SkeletonCard from '@/components/SkeletonCard.vue'
import { useRoute, useRouter } from 'vue-router'
import BaseInput from '@/components/BaseInput.vue'

function debounce(fn, delay) {
  let timer = null
  const debounced = function(...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
  debounced.cancel = function() {
    clearTimeout(timer)
  }
  return debounced
}

const route = useRoute()
const router = useRouter()

const songs = ref([])
const searchQuery = ref(route.query.search || '')
let abortController = null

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

const { playTrack } = usePlayer()
const { state } = usePlayer()

function play(track, index) {
  playTrack(track, index, songs.value)
}

const loadMoreTracks = async (reset = false) => {
  if (options.value.isLoading) return
  if (!reset && !options.value.canLoadMore) return

  if (abortController) {
    abortController.abort()
  }
  abortController = new AbortController()

  if (reset) {
    songs.value = []
    options.value.pagination.from = 0
    options.value.pagination.currentPage = 1
    options.value.canLoadMore = true
    options.value.totalRows = 0
  }

  options.value.isLoading = true

  const { from, count } = options.value.pagination
  const params = new URLSearchParams({
    start: from,
    count: count,
  })
  if (searchQuery.value) {
    params.append('search', searchQuery.value)
  }

  try {
    const res = await apiFetch('GET', `/songs/?${params.toString()}`, null, {
      signal: abortController.signal,
    })

    if (res.data?.length) {
      if (reset) {
        songs.value = res.data
      } else {
        songs.value.push(...res.data)
      }
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage++

      if (res.data.length < count) {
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
          loadMoreTracks(false)
        }
      }
    } else {
      options.value.canLoadMore = false
      finish()
    }
  } catch (err) {
    if (err.name === 'AbortError') {
      console.log('Запрос отменён')
      return
    }
    console.error('Ошибка подгрузки:', err)
    options.value.canLoadMore = false
    finish()
  } finally {
    options.value.isLoading = false
    abortController = null
  }
}

// Обновление URL при изменении searchQuery
const updateUrlSearch = (search) => {
  const query = { ...route.query }
  if (search && search.trim()) {
    query.search = search
  } else {
    delete query.search
  }
  router.replace({ query })
}

// Debounced версия обновления URL + загрузки
const debouncedSync = debounce(() => {
  updateUrlSearch(searchQuery.value)
  loadMoreTracks(true)
}, 300)

function onSearchInput() {
  debouncedSync()
}

watch(() => route.query.search, (newSearch) => {
  const currentSearch = searchQuery.value
  const urlSearch = newSearch || ''
  if (urlSearch !== currentSearch) {
    searchQuery.value = urlSearch
    // Отменяем отложенный вызов, если был
    debouncedSync.cancel()
    loadMoreTracks(true)
  }
})

onMounted(() => {
  if (songs.value.length === 0 && options.value.canLoadMore) {
    loadMoreTracks(true)
  }
})

watch(searchQuery, (newVal, oldVal) => {
  if (newVal === '' && oldVal !== '') {
    debouncedSync.cancel()
    updateUrlSearch('')
    loadMoreTracks(true)
  }
})
const { triggerRef, finish } = useInfiniteScroll(() => loadMoreTracks(false), {
  rootMargin: '0px 0px 0px 0px',
})

function isTriggerVisible() {
  if (!triggerRef.value) return false
  const rect = triggerRef.value.getBoundingClientRect()
  const buffer = 300
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}


</script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Все треки</h2>
      <div class="search-wrapper">
<!--        <input-->
<!--          v-model="searchQuery"-->
<!--          @input="onSearchInput"-->
<!--          type="text"-->
<!--          placeholder="Поиск по названию или исполнителю..."-->
<!--          class="search-input"-->
<!--        />-->
        <BaseInput
          v-model="searchQuery"
          @input="onSearchInput"
          type="text"
          placeholder="Поиск по названию или исполнителю..."
        />
      </div>
      <RouterLink :to="{ name: 'songCreate' }" class="button">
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
      <template v-if="options.isLoading && songs.length === 0">
        <SkeletonCard v-for="n in options.pagination.count" :key="'skeleton-' + n" />
      </template>
      <SongCard v-else v-for="(song, index) in songs" :play="play" :song="song" :idx="index" />
      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <span>Загрузка...</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.search-wrapper {
  flex: 1;
  max-width: 320px;
  margin: 0 20px;
}

.search-input {
  width: 100%;
  padding: 10px 16px;
  font-size: 14px;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 24px;
  color: #111;
  transition: all 0.2s ease;
  outline: none;
}

.search-input::placeholder {
  color: #999;
  font-weight: 400;
}

.search-input:hover {
  border-color: #aaa;
}

.search-input:focus {
  border-color: #000;
  background: #fff;
}
</style>
