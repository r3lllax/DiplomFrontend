<template>
  <div v-if="state.isVisible && hasTrack" class="player" role="region" aria-label="Аудио-плеер">
    <div class="player-info">
      <img
        :src="
          state.currentTrack.volume_path
            ? config.storageHost + state.currentTrack.volume_path
            : state.currentTrack.userInfo.photo_file
              ? config.storageHost + state.currentTrack.userInfo.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
      />
      <div class="player-meta">
        <RouterLink v-if="state.currentTrack"
          :to="{ name: 'song', params: { id: state.currentTrack.id } }"
          class="player-track"
          >{{ state.currentTrack.name }}</RouterLink
        >
        <span class="player-author">{{ state.currentTrack.author }}</span>
      </div>
      <button
        class="player-btn"
        :class="{ liked: state.currentTrack.is_liked }"
        @click="toggleLike"
        aria-label="Лайк"
      >
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
          />
        </svg>
      </button>
      <button class="player-btn collapse" @click="toggleVisibility" aria-label="Скрыть плеер">
        −
      </button>
    </div>
    <div class="player-controls">
      <button
        class="player-btn"
        :class="{ active: state.shuffleEnabled }"
        @click="toggleShuffle"
        aria-label="Перемешать"
      >
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M16 3h5v5M4 20l17-17M21 16v5h-5M15 15l6 6M4 4l5 5" />
        </svg>
      </button>
      <button class="player-btn" @click="prev" aria-label="Предыдущий">
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 6h2v12H6zM9.5 12l8.5 6V6z" />
        </svg>
      </button>
      <button class="player-btn play" @click="togglePlay" aria-label="Воспроизвести/Пауза">
        <svg v-if="!state.isPlaying" class="ico lg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
        <svg v-else class="ico lg" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      </button>
      <button class="player-btn" @click="next" aria-label="Следующий">
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z" />
        </svg>
      </button>
      <button
        class="player-btn"
        :class="{ active: state.repeatMode !== 'none' }"
        @click="cycleRepeat"
        aria-label="Повтор"
      >
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3" />
        </svg>
        <span v-if="state.repeatMode === 'one'" class="repeat-badge">1</span>
      </button>
    </div>
    <div class="player-progress">
      <span>{{ formatTime(state.currentTime) }}</span>
      <div class="bar" ref="progressBarRef" @mousedown="startProgressDrag">
        <div class="fill" :style="{ width: progressPercent + '%' }"></div>
      </div>
      <span>{{ formatTime(state.duration) }}</span>
    </div>
    <div class="player-extra">
      <button class="player-btn" @click="toggleMute" aria-label="Громкость">
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
          <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" />
        </svg>
      </button>
      <div class="volume">
        <div class="bar" ref="volumeBarRef" @mousedown="startVolumeDrag">
          <div class="fill" :style="{ width: state.volume * 100 + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { usePlayer } from '@/hooks/usePlayer'
import config from '@/config.json'
import apiFetch from '@/helpers/apiFetch.js'
import { useToast } from '@/hooks/useToast.js'

const {
  state,
  hasTrack,
  progressPercent,
  togglePlay,
  next,
  prev,
  setVolumeLevel,
  toggleShuffle,
  cycleRepeat,
  seek,
  toggleVisibility,
} = usePlayer()
const coverUrl = computed(() => {
  if (!state.currentTrack?.volume_path)
    return config.storageHost + state.currentTrack.userInfo.photo_file
  return `${config.storageHost}${state.currentTrack.volume_path}`
})
const toast = useToast()
const isLoading = ref(false)
async function toggleLike() {
  if (isLoading.value) return

  isLoading.value = true
  let res
  if (state.currentTrack.is_liked) {
    res = await apiFetch('POST', `/songs/${state.currentTrack.id}/unlike`)
    if (res.ok) {
      state.currentTrack.is_liked = false
      toast.info('Удалено из любимых')

    }
  } else {
    res = await apiFetch('POST', `/songs/${state.currentTrack.id}/like`)
    if (res.ok) {
      state.currentTrack.is_liked = true
      toast.info('Добавлено в любимое')

    }
  }

  isLoading.value = false
}

function onProgressClick(e) {
  const bar = e.currentTarget
  const percent = e.offsetX / bar.offsetWidth
  seek(percent)
}

function onVolumeClick(e) {
  const bar = e.currentTarget
  const percent = e.offsetX / bar.offsetWidth
  setVolumeLevel(percent)
}

function toggleMute() {
  if (state.volume > 0) setVolumeLevel(0)
  else setVolumeLevel(0.8)
}

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0')
  return `${mins}:${secs}`
}

const volumeBarRef = ref(null)
let isDraggingVolume = false

function startVolumeDrag(e) {
  e.preventDefault()
  isDraggingVolume = true
  updateVolumeFromEvent(e)
  window.addEventListener('mousemove', onVolumeDrag)
  window.addEventListener('mouseup', stopVolumeDrag)
}

function onVolumeDrag(e) {
  if (!isDraggingVolume) return
  updateVolumeFromEvent(e)
}

function stopVolumeDrag() {
  isDraggingVolume = false
  window.removeEventListener('mousemove', onVolumeDrag)
  window.removeEventListener('mouseup', stopVolumeDrag)
}

function updateVolumeFromEvent(e) {
  const bar = volumeBarRef.value
  if (!bar) return
  const rect = bar.getBoundingClientRect()
  let percent = (e.clientX - rect.left) / rect.width
  percent = Math.min(1, Math.max(0, percent))
  setVolumeLevel(percent)
}

const progressBarRef = ref(null)
let isDraggingProgress = false

function startProgressDrag(e) {
  e.preventDefault()
  isDraggingProgress = true
  updateProgressFromEvent(e)
  window.addEventListener('mousemove', onProgressDrag)
  window.addEventListener('mouseup', stopProgressDrag)
}

function onProgressDrag(e) {
  if (!isDraggingProgress) return
  updateProgressFromEvent(e)
}

function stopProgressDrag() {
  isDraggingProgress = false
  window.removeEventListener('mousemove', onProgressDrag)
  window.removeEventListener('mouseup', stopProgressDrag)
}

function updateProgressFromEvent(e) {
  const bar = progressBarRef.value
  if (!bar) return
  const rect = bar.getBoundingClientRect()
  let percent = (e.clientX - rect.left) / rect.width
  percent = Math.min(1, Math.max(0, percent))
  seek(percent)
}
</script>

<style scoped>
.active {
  color: #1db954;
}
.repeat-badge {
  font-size: 10px;
  vertical-align: super;
  margin-left: -6px;
}
.collapse {
  margin-left: auto;
}
</style>
