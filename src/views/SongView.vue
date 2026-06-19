<script setup>
import { computed, inject, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import apiFetch from '@/helpers/apiFetch.js'
import config from '@/config.json'
import { secondsToHms, secondsToMS } from '../helpers/times.js'
import { numToWord } from '../helpers/numbers.js'
import { usePlayer } from '@/hooks/usePlayer.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
import AddToPlaylistModal from '@/components/AddToPlaylistModal.vue'
import { loadLyrics, parseLrc } from '@/helpers/songText.js'
import SkeletonCard from '@/components/SkeletonText.vue'
import { useToast } from '@/hooks/useToast.js'
import AppLoader from '@/components/AppLoader.vue'

const route = useRoute()
const song = ref()
const isLoading = ref(false)
const { state, playTrack,seekToTime,togglePlay } = usePlayer()
const payload = inject('payload')
const router = useRouter()

const lyricsLoading = ref()
const lyrics = ref([])
const toast = useToast()
const loadTrack = async () => {
  if (isLoading.value || !route.params.id) return

  isLoading.value = true
  const res = await apiFetch('GET', `/songs/${route.params.id}`)
  isLoading.value = false
  if (res.songInfo) {
    song.value = res.songInfo
    song.value.file_path = res.songInfo.filePath
    song.value.volume_path = res.songInfo.volumePath
  } else if (res?.code === 404) {
    router.push({ name: 'notfound' })
  }
}
function play(track, index) {
  playTrack(track, index, null)
}
async function toggleLike() {
  if (isLoading.value) return

  isLoading.value = true
  let res
  if (song.value.is_liked) {
    res = await apiFetch('POST', `/songs/${song.value.id}/unlike`)
    if (res.ok) {
      song.value.is_liked = false
      if (state.currentTrack?.id === song.value.id) {
        state.currentTrack.is_liked = false
      }
      toast.info('Удалено из любимых')

    }
  } else {
    res = await apiFetch('POST', `/songs/${song.value.id}/like`)
    if (res.ok) {
      song.value.is_liked = true
      if (state.currentTrack?.id === song.value.id) {
        state.currentTrack.is_liked = true
      }
      toast.info('Добавлено в любимые')

    }
  }

  isLoading.value = false
}
const showPlaylistModal = ref(false)
const openPlaylistModal = () => {
  showPlaylistModal.value = true
}
const onAddedToPlaylist = () => {}
watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      loadTrack()
    }
  },
  { immediate: true }
)

watch(song, async () => {
  if (!song.value) return

  const rawLyrics = await loadLyrics(
    song.value.author,
    song.value.name,
    lyricsLoading
  )

  lyrics.value = parseLrc(rawLyrics)
})

const currentLineIndex = computed(() => {
  const time = state.currentTime

  for (let i = lyrics.value.length - 1; i >= 0; i--) {
    if (time >= lyrics.value[i].time) {
      return i
    }
  }

  return -1
})
onMounted( () => {
  loadTrack()
})
</script>

<template>
  <AppLoader :visible="isLoading" overlay type="wave" text="Загрузка..." />

  <section v-if="song" class="entity-hero">
    <div class="entity-cover">
      <img
        :src="
          song.volumePath
            ? config.storageHost + song.volumePath
            : config.storageHost + song.userInfo.photo_file
        "
        alt="Обложка трека"
      />
    </div>
    <div class="entity-meta">
      <span class="type">Трек</span>
      <h1 class="title">{{ song.name }}</h1>
      <div class="meta-row">
        <span>Автор:</span><RouterLink :to="{name:'songs',query:{search:song.author}}" > <strong>{{ song.author }}</strong></RouterLink>
        <span>·</span>
        <span>{{ secondsToHms(song.duration) }}</span>
        <span>·</span>
        <span
          >{{ song.listens }}
          {{ numToWord(song.listens, ['прослушивание', 'прослушивания', 'прослушиваний']) }}</span
        >
      </div>
      <div class="entity-actions">
        <button v-if="state.isPlaying && state.currentTrack?.id === song.id" type="button" class="button" @click="togglePlay">
          <PlayingWaves />
        </button>
        <button
          v-else-if="state.currentTrack?.id !== song.id"
          type="button"
          class="button"
          @click="play(song, 0)"
        >
          <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          Слушать
        </button>
        <button
          v-else
          type="button"
          class="button"
          @click="togglePlay()"
        >
          <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          Слушать
        </button>
        <button type="button" class="button-secondary" @click="toggleLike">
          <svg v-if="!song.is_liked" class="ico" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
            />
          </svg>
          <template v-if="!song.is_liked">Лайкнуть</template>
          <svg v-else class="ico" viewBox="0 0 24 24" fill="#B14545FF">
            <path
              d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
            />
          </svg>
        </button>
        <button type="button" class="button-secondary" @click.prevent="openPlaylistModal">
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
          В плейлист
        </button>
        <RouterLink
          v-if="song.userInfo.id === payload.userID"
          :to="{ name: 'songEdit', params: { id: song.id } }"
          class="button-secondary"
        >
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
          Редактировать
        </RouterLink>
      </div>
    </div>
  </section>
  <section>
    <h1>Текст песни</h1>
    <SkeletonCard v-if="lyricsLoading" />
    <div v-else class="lyrics">
          <template v-if="song?.id === state.currentTrack?.id">
        <p
          v-for="(line, index) in lyrics"
          :key="index"
          :style="{ cursor: line.time !== null ? 'pointer' : 'default' }"
          :class="{
            active: line.time !== null && index === currentLineIndex
          }"
          @click="line.time !== null ? seekToTime(line.time) : null"
        >
          {{ line.text }}
        </p>
      </template>

      <template v-else>
        <p
          v-for="(line, index) in lyrics"
          :key="index"
          :style="{ cursor: line.time !== null ? 'pointer' : 'default' }"
        >
          {{ line.text }}
        </p>
      </template>

      <p v-if="!lyricsLoading && (!lyrics || lyrics.length === 0)">
        Для данного трека не найдено текста.
      </p>
    </div>
  </section>
  <AddToPlaylistModal v-model="showPlaylistModal" :track-id="song?.id" @added="onAddedToPlaylist" />
</template>

<style scoped>
.lyrics {
  max-height: 500px;
  overflow-y: auto;
  overflow-x: hidden;

}
.lyrics::-webkit-scrollbar{
  visibility: hidden !important;
}

.lyrics p {
  opacity: .4;
  transition: .2s;
  margin: 8px 0;
}

.lyrics p.active {
  opacity: 1;
  font-weight: 600;
  transform: scale(1.03) translateX(2%);
}
</style>
