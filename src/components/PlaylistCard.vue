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
          playlist.volume_path
            ? config.storageHost + playlist.volume_path
            : playlist.user_info.photo_file
              ? config.storageHost + playlist.user_info.photo_file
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
  </RouterLink>
</template>

<style scoped>
.not_available {
  background-color: #efbcbc;
}
</style>
