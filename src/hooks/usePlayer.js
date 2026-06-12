import { reactive, ref, computed, watch, readonly } from 'vue'
import { useAudio } from './useAudio'
import config from '@/config.json'
import apiFetch from '@/helpers/apiFetch.js'
const savedRepeatMode = localStorage.getItem('player_repeat_mode') || 'none';
const savedShuffle = localStorage.getItem('player_shuffle') === 'true';

const state = reactive({
  currentTrack: null, // объект трека (ваш формат)
  playlist: [], // массив треков
  currentIndex: -1,
  isPlaying: false,
  volume: 0.8,
  repeatMode: savedRepeatMode, // 'none', 'one', 'all'
  shuffleEnabled: savedShuffle,
  currentTime: 0,
  duration: 0,
  isVisible: true, // ручное скрытие плеера
  originalPlaylist: [],
  statisticSent: false,
  listenedSeconds: 0,
  lastUpdateTime: 0,
})

const { audio, play, pause, setVolume, setCurrentTime, onTimeUpdate, onLoadedMetadata, onEnded } =
  useAudio()

const hasTrack = computed(() => state.currentTrack !== null)
const progressPercent = computed(() => (state.currentTime / state.duration) * 100 || 0)

function loadTrack(track, index = 0, playlistTracks = null) {
  if (!track) return
  state.currentTrack = track
  resetStatisticFlag()
  if (playlistTracks) {
    state.playlist = playlistTracks
    state.currentIndex = index
  } else if (state.playlist.length === 0) {
    state.playlist = [track]
    state.currentIndex = 0
  }
  audio.src = `${config.storageHost}${track.file_path}`
  audio.load()
  if (state.isPlaying) {
    play()
  }
}

async function sendStatistic() {
  if (!state.currentTrack || state.statisticSent) return
  const trackId = state.currentTrack.id
  if (!trackId) return

  try {
    const response = await apiFetch('POST', `/songs/${trackId}/add_listen`)
    if (response === null) {
      state.statisticSent = true
      state.listenedSeconds = 0
      state.lastUpdateTime = state.currentTime
    } else if (response.code === 403) {
      state.statisticSent = true
      state.listenedSeconds = 0
      state.lastUpdateTime = state.currentTime
    }
  } catch (err) {
    console.error('Ошибка при отправке статистики:', err)
  }
}

function checkHalfAndSend() {
  if (!state.currentTrack || !state.duration || state.statisticSent) return
  const half = state.duration / 2
  if (state.listenedSeconds >= half) {
    sendStatistic()
  }
}
function resetPlayer() {
  if (state.isPlaying) {
    pause();
    state.isPlaying = false;
  }
  state.currentTrack = null;
  state.playlist = [];
  state.originalPlaylist = [];
  state.currentIndex = -1;
  state.currentTime = 0;
  state.duration = 0;
  state.statisticSent = false;
  state.listenedSeconds = 0;
  state.isVisible = true;
  audio.src = '';
  resetStatisticFlag()
}
function resetStatisticFlag() {
  state.statisticSent = false
  state.listenedSeconds = 0
  state.lastUpdateTime = state.currentTime
}

function updateListenedTime(currentTime) {
  if (!state.isPlaying) return

  const delta = currentTime - state.lastUpdateTime
  if (delta > 0) {
    state.listenedSeconds += delta
    checkHalfAndSend()
  }
  state.lastUpdateTime = currentTime
}
function syncLastUpdateTime() {
  state.lastUpdateTime = state.currentTime
}
function playTrack(track, index, playlistTracks) {
  if (!track) return
  if (!state.isVisible) {
    state.isVisible = true
  }
  loadTrack(track, index, playlistTracks)
  play()
  syncLastUpdateTime()
  state.isPlaying = true
}

function togglePlay() {
  if (!state.currentTrack) return
  if (state.isPlaying) {
    pause()
  } else {
    syncLastUpdateTime()
    play()
  }
  state.isPlaying = !state.isPlaying
}

function next() {
  if (!state.playlist.length) return

  if (state.repeatMode === 'one') {
    resetStatisticFlag()
    audio.currentTime = 0
    play()
    return
  }

  let nextIndex = state.currentIndex + 1
  if (nextIndex >= state.playlist.length) {
    if (state.repeatMode === 'all') nextIndex = 0
    else {
      pause()
      state.isPlaying = !state.isPlaying

      return
    }
  }
  state.currentIndex = nextIndex
  loadTrack(state.playlist[nextIndex], nextIndex, state.playlist)
  play()

  state.isPlaying = true
}

function prev() {
  if (!state.playlist.length) return
  let procente = 1
  try {
    procente = (state.currentTime / state.duration) * 100
  } catch {}
  if (procente > 2 || state.currentTime > 2) {
    resetStatisticFlag()
    audio.currentTime = 0
    play()
    return
  }
  let prevIndex = state.currentIndex - 1
  if (prevIndex < 0) {
    if (state.repeatMode === 'all') prevIndex = state.playlist.length - 1
    else return
  }
  state.currentIndex = prevIndex
  loadTrack(state.playlist[prevIndex], prevIndex, state.playlist)
  play()
  state.isPlaying = true
}

function setVolumeLevel(vol) {
  state.volume = Math.min(1, Math.max(0, vol))
  setVolume(state.volume)
  localStorage.setItem('player_volume', state.volume)
}

function toggleShuffle() {
  if (!state.currentTrack) return
  state.shuffleEnabled = !state.shuffleEnabled
  if (state.shuffleEnabled && state.playlist.length) {
    state.originalPlaylist = state.playlist
    const shuffled = [...state.playlist]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    const currentTrackId = state.currentTrack.id
    const newIndex = shuffled.findIndex((t) => t.id === currentTrackId)
    if (newIndex !== -1) state.currentIndex = newIndex
    state.playlist = shuffled
  } else {
    state.playlist = state.originalPlaylist
  }
}

function cycleRepeat() {
  const modes = ['none', 'all', 'one']
  const idx = modes.indexOf(state.repeatMode)
  state.repeatMode = modes[(idx + 1) % modes.length]
}

function seek(percent) {
  if (!state.duration) return
  const newTime = percent * state.duration
  setCurrentTime(newTime)
  state.currentTime = newTime
  syncLastUpdateTime()
}
function seekToTime(time) {
  if (!state.duration || isNaN(time) || !isFinite(time)) return

  setCurrentTime(time)
  state.currentTime = time
  syncLastUpdateTime()
}

function toggleVisibility() {
  state.isVisible = !state.isVisible
}

onTimeUpdate((time) => {
  state.currentTime = time
  const previousTime = state.currentTime
  updateListenedTime(time)
})
onLoadedMetadata((dur) => {
  state.duration = dur
})
onEnded(() => {
  if (state.repeatMode === 'one') {
    resetStatisticFlag()
    audio.currentTime = 0
    play()
  } else {
    next()
  }
})

const savedVolume = localStorage.getItem('player_volume')
if (savedVolume !== null) setVolumeLevel(parseFloat(savedVolume))

watch(() => state.repeatMode, (val) => {
  localStorage.setItem('player_repeat_mode', val);
});
watch(() => state.shuffleEnabled, (val) => {
  localStorage.setItem('player_shuffle', val);
});

export function usePlayer() {
  return {
    state: state,
    hasTrack,
    progressPercent,
    playTrack,
    togglePlay,
    next,
    prev,
    setVolumeLevel,
    toggleShuffle,
    cycleRepeat,
    seek,
    seekToTime,
    toggleVisibility,
    resetPlayer
  }
}
