<script setup>

import { onMounted, ref, watch } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { secondsToHms, secondsToMS } from '../helpers/times.js'
import config from '@/config.json'
const userStats = ref({
  general:{
    likesCount: 0,
    listenSongsCount: 0,
    totalListenTime: 0,
    userSongsLikes: 0
  },
  songs:[],
  mySongs:[],
  isLoading:false
})

const listenTimeSort = ref(false)

const LoadGeneralStats = async () => {
  const res = await apiFetch("GET",`/users/general-listen_statistics`)
  if(res.ok){
    userStats.value.general = res
  }
}

const LoadSongsStats = async (val) => {
  const res = await apiFetch("GET",`/users/listen-statistics${listenTimeSort.value?'?countSort=true':''}`)

  if(res.ok){
    userStats.value.songs = res.statistics
  }
}

const LoadMySongsStats = async (val) => {
  const res = await apiFetch("GET",`/users/my-tracks/listen-statistics`)
  if(res.ok){
    userStats.value.mySongs = res.statistics
  }
}

const toggleSort = (val) => {
  listenTimeSort.value = val
}

watch(listenTimeSort,async (value, oldValue) => {
  await LoadSongsStats(value);
})

onMounted(async () => {
  await LoadGeneralStats();
  await LoadSongsStats();
  await LoadMySongsStats();
})

</script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Ваша статистика</h2>
      <span class="muted">Обновлено только что</span>
    </div>
    <div class="stat-grid">
      <div class="stat-card">
        <span class="label">Всего прослушиваний</span>
        <span class="value">{{userStats.general.listenSongsCount}}</span>
      </div>
      <div class="stat-card">
        <span class="label">Общее время</span>
        <span class="value">{{ secondsToHms(userStats.general.totalListenTime,true) }}</span>
      </div>
      <div class="stat-card">
        <span class="label">Поставлено лайков</span>
        <span class="value">{{userStats.general.likesCount}}</span>
      </div>
      <div class="stat-card">
        <span class="label">Лайков на моих треках</span>
        <span class="value">{{ userStats.general.userSongsLikes }}</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Что вы слушали</h2>
      <RouterLink :to="{name:'favorites'}" class="link-more">Любимое →</RouterLink>
    </div>
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span style="cursor: pointer" @click="toggleSort(false)" class="col-listens">Прослушиваний <svg v-if="!listenTimeSort" class="ico" viewBox="0 0 24 24" fill="currentColor">
  <path d="M7 10l5 5 5-5z"/>
</svg></span>
        <span style="cursor: pointer" @click="toggleSort(true)" class="duration">Время <svg v-if="listenTimeSort" class="ico" viewBox="0 0 24 24" fill="currentColor">
  <path d="M7 10l5 5 5-5z"/>
</svg></span>
      </div>
      <div v-for="(song,index) in userStats.songs" :key="index" class="track-row">
        <span class="num">{{index+1}}</span>
        <div class="track-info">
          <img :src="config.storageHost + song.volume_path" alt="" />
          <div class="track-meta">
            <span class="track-name">{{song.name}}</span>
            <span class="track-author">{{ song.author }}</span>
          </div>
        </div>
        <span class="listens">{{song.listens}}</span>
        <span class="duration">{{secondsToHms(song.listen_time,true)}}</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Слушают ваши треки</h2>
      <RouterLink :to="{name:'myTracks'}" class="link-more">Все мои треки →</RouterLink>
    </div>
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-listens">Прослушиваний</span>
      </div>
      <div v-for="(song,index) in userStats.mySongs" :key="index" class="track-row">
        <span class="num">{{index+1}}</span>
        <div class="track-info">
          <img :src="config.storageHost + song.volume_path" alt="" />
          <div class="track-meta">
            <span class="track-name">{{song.name}}</span>
            <span class="track-author">{{ song.author }}</span>
          </div>
        </div>
        <span class="listens">{{song.listens}}</span>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
