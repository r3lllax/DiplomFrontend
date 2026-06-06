<script setup>

import config from '@/config.json'
import { convertDateTimeToLocal, secondsToHms } from '@/helpers/times.js'
import { inject } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
const payload = inject('payload')
const {state } = usePlayer()
const props = defineProps({
  song:{
    type: Object,
    required: true
  },
  index:{
    type: Number,
    required: true
  },
  withTimeStamp:{
    type: Boolean,
    default: false
  },
  playlist:{
    type: Object,
    required: false
  },
  linkFlag:{
    type: Boolean,
    default: true
  }
})

</script>

<template>
  <div class="track-row">
    <span v-if="state.currentTrack?.id === song?.id" class="num">
      <PlayingWaves :count="3" high="-7px" gap="3px" color="black" />
    </span>
    <span v-else class="num">{{index+1}}</span>
    <div class="track-info">
      <img v-if="song.volume_path" :src="song.volume_path
      ? config.storageHost + song.volume_path
      : song.userInfo?.photo_file
          ? config.storageHost + song.userInfo?.photo_file
          : config.storageHost+'/photos/no_pfp.jpg'"
      />
      <img v-else :src="song.volumePath
      ? config.storageHost + song.volumePath
      : song.userInfo?.photo_file
          ? config.storageHost + song.userInfo?.photo_file
          : config.storageHost+'/photos/no_pfp.jpg'"
      />
      <div class="track-meta">
        <span v-if="linkFlag" class="track-name">
          <RouterLink :to="{name:'song',params:{id:song.id}}">{{song.name}}</RouterLink>
        </span>
        <span v-else class="track-name">{{song.name}}</span>
        <span class="track-author">{{ song.author }}</span>
      </div>
    </div>
    <span class="listens">{{song.listens}}</span>
    <span v-if="withTimeStamp" class="duration">{{convertDateTimeToLocal(song.last_listen_time)}}</span>
    <span v-if="song.listen_time" class="duration">{{secondsToHms(song.listen_time,true)}}</span>
    <span v-else-if="song.duration" class="duration">{{secondsToHms(song.duration,true)}}</span>
    <button v-if="playlist?.id && payload.userID===playlist.userInfo.id" type="button" class="button-secondary">
      <svg class="ico" viewBox="0 0 24 24" :fill="playlist.id?'#B14545FF':'currentColor'">
        <path
          d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>

</style>