<script setup>

import config from '@/config.json'
import { convertDateTimeToLocal, secondsToHms } from '@/helpers/times.js'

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
  }
})

</script>

<template>
  <div class="track-row">
    <span class="num">{{index+1}}</span>
    <div class="track-info">
      <img :src="song.volume_path
      ? config.storageHost + song.volume_path
      : song.userInfo?.photo_file
          ? config.storageHost + song.userInfo?.photo_file
          : config.storageHost+'/photos/no_pfp.jpg'"
      />
      <div class="track-meta">
        <span class="track-name">{{song.name}}</span>
        <span class="track-author">{{ song.author }}</span>
      </div>
    </div>
    <span class="listens">{{song.listens}}</span>
    <span v-if="withTimeStamp" class="duration">{{convertDateTimeToLocal(song.last_listen_time)}}</span>
    <span v-else class="duration">{{secondsToHms(song.listen_time,true)}}</span>
  </div>
</template>

<style scoped>

</style>