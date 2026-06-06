<script setup>
import config from '@/config.json'
import { numToWord } from '../helpers/numbers.js'
import { inject } from 'vue'
const props = defineProps({
  playlist:{
    type: Object,
    required: true
  }
})
const payload = inject('payload')
</script>

<template>
  <RouterLink v-if="playlist" :to="{name:'playlist',params:{id:playlist.id}}" class="card" style="text-decoration: none">
        <span class="cover">
          <img :src="playlist.volume_path
          ?config.storageHost+playlist.volume_path
          :playlist.user_info.photo_file
            ?config.storageHost+playlist.user_info.photo_file
            :config.storageHost+'/photos/no_pfp.jpg'" alt="" />
<!--          <span class="play-overlay"-->
<!--          ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">-->
<!--              <path d="M8 5v14l11-7z" /></svg-->
<!--          ></span>-->
        </span>
    <span class="card-title">{{playlist.title}}</span>
    <span class="card-sub">{{playlist.songs_count}} {{ numToWord(playlist.songs_count,["трек","трека","треков"]) }} · {{playlist.is_private?"Приватный":"Общедоступный"}}</span>
  </RouterLink>
</template>

<style scoped>

</style>