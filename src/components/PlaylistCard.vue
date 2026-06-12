<script setup>
import config from '@/config.json'
import { numToWord } from '../helpers/numbers.js'
import { inject } from 'vue'
const props = defineProps({
  playlist: {
    type: Object,
    required: true,
  },
})
const payload = inject('payload')
</script>

<template>
  <RouterLink
    v-if="playlist"
    :to="{ name: 'playlist', params: { id: playlist.id } }"
    class="card"
    style="text-decoration: none"
    :class="{ not_available: !playlist.is_available }"
  >
    <span class="cover">
      <img
        :src="
          playlist?.volume_path
            ? config.storageHost + playlist.volume_path
            : playlist.user_info?.photo_file
              ? config.storageHost + playlist.user_info?.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
        alt=""
      />
    </span>
    <span class="card-title">{{ playlist.title }}</span>
    <span class="card-sub"
      >{{ playlist.songs_count }}
      {{ numToWord(playlist.songs_count, ['трек', 'трека', 'треков']) }} ·
      {{ playlist.is_private ? 'Приватный' : 'Общедоступный' }}</span
    >
    <span v-if="playlist.is_private" class="play-overlay" style="cursor: pointer;top: 8px; right: 8px;">
      <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
      </svg>
    </span>
  </RouterLink>
</template>

<style scoped>
.not_available {
  background-color: #efbcbc;
}
</style>
