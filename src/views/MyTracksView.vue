<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'
import SongRow from '@/components/SongRow.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlayer } from '@/hooks/usePlayer.js'
import AppLoader from '@/components/AppLoader.vue'

const route = useRoute()
const router = useRouter()
const { state, next } = usePlayer()
const globalStats = ref({
  data: {},
  isLoading: false,
})
const songs = ref([])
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
const loadMoreSongs = async () => {
  if (options.value.isLoading || !options.value.canLoadMore) return

  options.value.isLoading = true
  const { from, count } = options.value.pagination

  try {
    const res = await apiFetch(
      'GET',
      `/users/my-tracks/listen-statistics?start=${from}&count=${count}`,
    )

    if (res.statistics?.length) {
      songs.value.push(...res.statistics)
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage++

      if (res.statistics?.length < count) {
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
          loadMoreSongs()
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
const songToDelete = ref(0)
const { triggerRef, finish } = useInfiniteScroll(loadMoreSongs, {
  rootMargin: '0px 0px 0px 0px',
})
function isTriggerVisible() {
  if (!triggerRef.value) return false
  const rect = triggerRef.value.getBoundingClientRect()
  const buffer = 300
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}

const loadGlobalStats = async () => {
  const res = await apiFetch('GET', '/users/my-tracks/general-info')
  if (res.ok) {
    globalStats.value.data = res
  }
}

const showDeleteConfirm = ref(false)

function openDeleteModal(songID) {
  songToDelete.value = songID
  showDeleteConfirm.value = true
}
const isEmpty = computed(()=>songs.value?.length === 0 && !options.value.isLoading)

const deleteTrack = async () => {
  const res = await apiFetch('DELETE', `/songs/${songToDelete.value}`)
  if (res.ok) {
    if (state.currentTrack?.id === songToDelete.value) {
      next()
    }
    state.playlist = state.playlist?.filter((track) => track.id !== songToDelete.value)
    state.originalPlaylist = state.originalPlaylist?.filter(
      (track) => track.id !== songToDelete.value,
    )

    options.value = {
      totalRows: 0,
      isLoading: false,
      canLoadMore: true,
      pagination: {
        currentPage: 1,
        from: 0,
        count: 30,
      },
    }
    songs.value = []
    await loadMoreSongs()
  }
}

onMounted(() => {
  loadGlobalStats()
})
</script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Мои треки</h2>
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

    <div class="stat-grid">
      <div class="stat-card">
        <span class="label">Своих треков</span>
        <span class="value">{{ globalStats.data.songsCount }}</span>
      </div>
      <div class="stat-card">
        <span class="label">Всего лайков</span>
        <span class="value">{{ globalStats.data.tracksLikes }}</span>
      </div>
      <div class="stat-card">
        <span class="label">Прослушиваний</span>
        <span class="value">{{ globalStats.data.tracksListensCount }}</span>
      </div>
      <div class="stat-card">
        <span class="label">Доступно публично</span>
        <span class="value"
          >{{ globalStats.data.publicTracks }} / {{ globalStats.data.songsCount }}</span
        >
      </div>
    </div>
  </section>

  <section class="section">
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-listens">Прослушиваний</span>
        <span class="duration">Действия</span>
      </div>
      <SongRow v-for="(song, index) in songs" :song="song" :index="index" :key="index">
        <RouterLink :to="{ name: 'songEdit', params: { id: song.id } }" class="button">
          <svg
            class="ico"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </RouterLink>
        <button type="button" class="button-secondary" @click.prevent="openDeleteModal(song.id)">
          <svg
            class="ico"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-2 14a2 2 0 01-2 2H9a2 2 0 01-2-2L5 6" />
          </svg>
        </button>
      </SongRow>
      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <span>Загрузка...</span>
        </div>
      </div>
    </div>
    <ConfirmModal
      v-model="showDeleteConfirm"
      title="Удаление трека"
      message="Вы уверены, что хотите удалить этот трек? Действие необратимо."
      confirm-text="Удалить"
      confirm-variant="danger"
      @confirm="deleteTrack"
    />
  </section>
  <AppLoader :visible="globalStats.isLoading || options.isLoading" overlay type="wave" text="Загрузка..." />

</template>

<style scoped>
.modal-overlay {
  background-color: rgba(0, 0, 0, 0.05) !important;
}
</style>
