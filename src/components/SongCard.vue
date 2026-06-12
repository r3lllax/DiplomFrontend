<script setup>
import config from '@/config.json'
import { usePlayer } from '@/hooks/usePlayer.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
import apiFetch from '@/helpers/apiFetch.js'
import { ref } from 'vue'
import AddToPlaylistModal from '@/components/AddToPlaylistModal.vue'
import { useToast } from '@/hooks/useToast.js'
const props = defineProps({
  song: {
    type: Object,
    required: true,
  },
  idx: {
    type: Number,
  },
  play: {
    default: () => {},
  },
})

const isLoading = ref(false)
const { state,togglePlay } = usePlayer()
const toast = useToast()
async function toggleLike() {
  if (isLoading.value) return

  isLoading.value = true
  let res
  if (props.song.is_liked) {
    res = await apiFetch('POST', `/songs/${props.song.id}/unlike`)
    if (res.ok) {
      props.song.is_liked = false
      if (state.currentTrack?.id === props.song?.id) {
        state.currentTrack.is_liked = false
      }
      toast.info('Удалено из любимых')


    }
  } else {
    res = await apiFetch('POST', `/songs/${props.song.id}/like`)
    if (res.ok) {
      props.song.is_liked = true
      if (state.currentTrack?.id === props.song?.id) {
        state.currentTrack.is_liked = true
      }
      toast.info('Добавлено в любимое')

    }
  }

  isLoading.value = false
}

const showPlaylistModal = ref(false)

const openPlaylistModal = () => {
  showPlaylistModal.value = true
}

const onAddedToPlaylist = ({ playlist, trackId }) => {
  console.log(`Трек ${trackId} добавлен в плейлист ${playlist.name}`)
}
</script>

<template>
  <RouterLink :to="{ name: 'song', params: { id: song?.id } }" class="card">
    <span class="cover">
      <img
        :src="
          song.volume_path
            ? config.storageHost + song.volume_path
            : song.userInfo.photo_file
              ? config.storageHost + song.userInfo.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
        alt=""
      />
    </span>
    <span class="card-title">{{ song.name }}</span>
    <span class="card-sub">{{ song.author }}</span>
    <!--      Проверка при нажатии что трек уже играет-->

    <span v-if="state.isPlaying && state.currentTrack?.id === song?.id" class="play-overlay" style="cursor: pointer" >
      <PlayingWaves
        :count="3"
        high="-5px"
        :color="'#fff'"

      />

    </span>
    <span v-else-if="state.currentTrack?.id === song?.id" class="play-overlay" style="cursor: pointer" @click.prevent="togglePlay">
      <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
    <span v-else class="play-overlay" style="cursor: pointer" @click.prevent="play(song, idx)">
      <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
    <span
      class="play-overlay"
      style="cursor: pointer; top: 6px; left: 50px"
      @click.prevent="openPlaylistModal"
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
        <path d="M12 5v14M5 12h14" />
      </svg>
    </span>
    <span
      class="play-overlay"
      style="cursor: pointer; top: 6px; left: 6px"
      @click.prevent="toggleLike"
    >
      <svg class="ico" viewBox="0 0 24 24" :fill="song.is_liked ? '#B14545FF' : 'currentColor'">
        <path
          d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
        />
      </svg>
    </span>
    <AddToPlaylistModal
      v-model="showPlaylistModal"
      :track-id="song.id"
      @added="onAddedToPlaylist"
    />
  </RouterLink>
</template>

<style scoped>
.card {
  text-decoration: none !important;
}
</style>
