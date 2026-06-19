<script setup>
import { useRoute, useRouter } from 'vue-router'
import { inject, nextTick, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'
import config from '@/config.json'
import { numToWord } from '../helpers/numbers.js'
import { secondsToHms } from '../helpers/times.js'
import SongRow from '@/components/SongRow.vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import AppLoader from '@/components/AppLoader.vue'
const payload = inject('payload')
const route = useRoute()
const router = useRouter()
const isLoading = ref(false)
const { state, playTrack } = usePlayer()
const playlist = ref()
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
const PlaylistInfoIsLoading = ref(false)

const loadPlaylistInfo = async () => {
  PlaylistInfoIsLoading.value = true
  const res = await apiFetch('GET', `/playlists/${route.params.id}`)
  PlaylistInfoIsLoading.value = false
  if (res.ok) {
    playlist.value = res.playlist_info
  } else if (res.code === 403) {
    router.push({ name: 'forbidden' })
  } else if (res.code === 404) {
    router.push({ name: 'notfound' })
  }
}

const loadMoreSongs = async () => {
  if (options.value.isLoading || !options.value.canLoadMore) return

  options.value.isLoading = true
  const { from, count } = options.value.pagination

  try {
    const res = await apiFetch(
      'GET',
      `/playlists/${route.params.id}/songs?start=${from}&count=${count}`,
    )

    if (res.songs?.length) {
      songs.value.push(
        ...res.songs.map((song) => ({
          ...song,
          volume_path: song.volumePath,
          file_path: song.filePath,
        })),
      )
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage++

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
    console.log(options.value)
  }
}



const { triggerRef, finish } = useInfiniteScroll(loadMoreSongs, {
  rootMargin: '0px 0px 200px 0px',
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

const playFromZero = () => {
  const song = songs.value[0]
  play(song, 0)
}

async function toggleLike() {
  if (isLoading.value) return

  isLoading.value = true
  let res
  if (playlist.value.is_liked) {
    res = await apiFetch('POST', `/playlists/${playlist.value.id}/unlike`)
    if (res == null) {
      playlist.value.is_liked = false
    }
  } else {
    res = await apiFetch('POST', `/playlists/${playlist.value.id}/like`)
    if (res == null) {
      playlist.value.is_liked = true
    }
  }

  isLoading.value = false
}

const afterDelete = async () => {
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

onMounted(() => {
  loadPlaylistInfo()
//  loadMoreSongs()
})
</script>

<template>
  <AppLoader :visible="PlaylistInfoIsLoading" overlay type="wave" text="Загрузка..." />

  <section v-if="playlist && !PlaylistInfoIsLoading" class="entity-hero">
    <div class="entity-cover">
      <img
        :src="
          playlist.volume_path
            ? config.storageHost + playlist.volume_path
            : playlist.user_info?.photo_file
              ? config.storageHost + playlist.user_info.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
        alt="Обложка плейлиста"
      />
    </div>
    <div class="entity-meta">
      <span class="type"
        >Плейлист ·
        <span class="badge" :class="{ private: playlist.is_private }">{{
          playlist.is_private ? 'Приватный' : 'Общедоступный'
        }}</span></span
      >
      <h1 class="title">{{ playlist.title ? playlist.title : playlist.name }}</h1>
      <p class="description">
        {{ playlist.description ? playlist.description : 'Описание отсутствует' }}
      </p>
      <div class="meta-row">
        <RouterLink
          :to="{ name: `${playlist.user_info.id == payload.userID?'profile':'user'}`, params: { id: playlist.user_info.id } }"
          class="row"
          style="text-decoration: none; color: inherit; gap: 8px"
        >
          <img
            :src="
              playlist.user_info.photo_file
                ? config.storageHost + playlist.user_info.photo_file
                : config.storageHost + '/photos/no_pfp.jpg'
            "
            class="avatar sm"
            style="width: 28px; height: 28px"
          />
          <span>{{ playlist.user_info.name }}</span>
        </RouterLink>
        <span>·</span>
        <span
          >{{ playlist.songs_count }}
          {{ numToWord(playlist.songs_count, ['трек', 'трека', 'треков']) }}</span
        >
        <span>·</span>
        <span>{{ secondsToHms(playlist.duration) }}</span>
      </div>
      <div class="entity-actions">
        <button
          type="button"
          v-if="playlist.songs_count !== 0"
          class="button"
          @click.prevent="playFromZero"
        >
          <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          Слушать
        </button>
        <button
          v-if="playlist.user_info.id !== payload.userID"
          type="button"
          class="button-secondary"
          @click.prevent="toggleLike"
        >
          <svg
            class="ico"
            viewBox="0 0 24 24"
            :fill="playlist.is_liked ? '#B14545FF' : 'currentColor'"
          >
            <path
              d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
            />
          </svg>
          <template v-if="!playlist.is_liked">Лайкнуть</template>
        </button>
        <RouterLink
          v-if="payload.userID === playlist.user_info.id"
          :to="{ name: 'playlistEdit', params: { id: playlist.id } }"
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
<section class="section">
    <div class="track-list">
      <!-- Шапка и список треков, если они есть -->
      <template v-if="songs.length > 0">
        <div class="track-list-head">
          <span class="num">#</span>
          <span>Название</span>
          <span class="col-listens">Прослушиваний</span>
          <span class="duration">Время</span>
        </div>
        <SongRow
          v-for="(song, index) in songs"
          :song="song"
          :index="index"
          :key="index"
          :playlist="playlist"
          :afterDelete="afterDelete"
          :play="play"
        />
      </template>
      <!-- Сообщение, если треков нет -->
      <div v-else-if="!options.isLoading" class="empty-state">
        <h3>Пустой плейлист</h3>
      </div>

      <!-- Триггер всегда присутствует в DOM, даже если треков нет -->
      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <AppLoader :visible="options.isLoading" type="wave" size="lg" customColor="#000" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
