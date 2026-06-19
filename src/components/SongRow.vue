<script setup>
import config from '@/config.json'
import { convertDateTimeToLocal, secondsToHms } from '@/helpers/times.js'
import { inject, ref } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useRouter } from 'vue-router'
const router = useRouter()
const payload = inject('payload')
const { state } = usePlayer()
const props = defineProps({
  song: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    required: true,
  },
  withTimeStamp: {
    type: Boolean,
    default: false,
  },
  playlist: {
    type: Object,
    required: false,
  },
  linkFlag: {
    type: Boolean,
    default: true,
  },
  afterDelete: {
    type: Function,
    default: () => {},
  },
  play: {
    type: Function,
    default: null,
  },
})
const deleteFromPlaylist = async () => {
  if (!props.playlist || !props.song) return
  const res = await apiFetch('DELETE', `/playlists/${props.playlist.id}/songs/${props.song.id}`)
  if (res === null || res?.ok) {
    await props.afterDelete()
  }
}
</script>

<template>
  <div v-if="song" class="track-row" :class="{'private_song':!song.isAvailable}">
    <span v-if="state.currentTrack?.id === song?.id && state.isPlaying" class="num">
      <PlayingWaves :count="3" high="-7px" gap="3px" color="black" />
    </span>

    <svg
      v-else-if="play !== null"
      class="ico"
      viewBox="0 0 24 24"
      fill="currentColor"
      @click.prevent="play(song, index)"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
    <span v-else class="num">{{ index + 1 }}</span>

    <div class="track-info">
      <img
        v-if="song.volume_path"
        :src="
          song.volume_path
            ? config.storageHost + song.volume_path
            : song.userInfo?.photo_file
              ? config.storageHost + song.userInfo?.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
      />
      <img
        v-else
        :src="
          song.volumePath
            ? config.storageHost + song.volumePath
            : song.userInfo?.photo_file
              ? config.storageHost + song.userInfo?.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
      />
      <div class="track-meta">
        <span v-if="linkFlag" class="track-name">
          <RouterLink :to="{ name: 'song', params: { id: song.id } }">{{ song.name }}</RouterLink>
        </span>
        <span v-else class="track-name">{{ song.name }}</span>
        <span class="track-author">{{ song.author }}</span>
      </div>
    </div>
    <span class="listens">{{ song.listens }}</span>
    <span v-if="withTimeStamp" class="duration">{{
      convertDateTimeToLocal(song.last_listen_time)
    }}</span>
    <span v-if="song.listen_time" class="duration">{{ secondsToHms(song.listen_time, true) }}</span>
    <span v-else-if="song.duration" class="duration">{{ secondsToHms(song.duration, true) }}</span>
    <button
      v-if="playlist?.id && payload.userID === playlist.user_info?.id"
      type="button"
      class="button-secondary"
      @click.prevent="deleteFromPlaylist"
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
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-2 14a2 2 0 01-2 2H9a2 2 0 01-2-2L5 6" />
      </svg>
    </button>
    <slot></slot>
  </div>
</template>

<style scoped>
.private_song{
  background-color: #d6b57f;
}
</style>
