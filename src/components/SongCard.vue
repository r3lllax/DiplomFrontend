<script setup>
import config from '@/config.json'
import { usePlayer } from '@/hooks/usePlayer.js'
import { ref } from 'vue'
const props = defineProps({
  song:{
    type: Object,
    required: true
  },
  idx:{
    type: Number,
  },
  play:{
    default:()=>{}
  }
})



</script>

<template>
  <div class="card">
        <span class="cover">
          <img :src="song.volume_path?config.storageHost +song.volume_path:config.storageHost +song.userInfo.photo_file" alt="" />
          <span class="play-overlay" style="cursor: pointer" @click="play(song,idx)">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
    <span class="card-title">{{song.name}}</span>
    <span class="card-sub">{{song.author}}</span>
  </div>
</template>

<style scoped>

</style>