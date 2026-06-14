<script setup>

import { computed, inject, nextTick, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useRoute } from 'vue-router'
import { formatContrastSince, secondsToHms } from '@/helpers/times.js'
import config from '@/config.json'
import PlaylistCard from '@/components/PlaylistCard.vue'
import SongRow from '@/components/SongRow.vue'
import AppLoader from '@/components/AppLoader.vue'

const payload = inject("payload")
const route = useRoute()
const userInfo = ref({})
const playlists = ref([])
const myTracks = ref([])
const UserInfoIsLoading = ref(false)
const PlaylistsIsLoading = ref(false)
const TracksIsLoading = ref(false)

const loadPlaylists = async () => {
  PlaylistsIsLoading.value = true
  let userID = 0
  if (route.name==="profile"){
    userID = payload.value.userID
  }else {
    userID = route.params.id
  }
    const res = await apiFetch(
      'GET',
      `/users/${userID}/playlists?count=5`,
    )
  PlaylistsIsLoading.value = false

    if (res.playlists?.length) {
      playlists.value = res.playlists
    }

}
const loadTracks = async () => {
  TracksIsLoading.value = true
  const res = await apiFetch(
    'GET',
    `/users/my-tracks/listen-statistics?count=5`,
  )
  TracksIsLoading.value = false
  if (res.ok && res.statistics?.length > 0) {
    myTracks.value = res.statistics
  }
}
const playlistsEmpty = computed(()=>playlists.value?.length==0)
const songsEmpty = computed(()=>myTracks.value?.length==0)
const loadUserInfo = async ()=>{
  let userID = 0
  if (route.name==="profile"){
    userID = payload.value.userID
  }else {
    userID = route.params.id
  }
  UserInfoIsLoading.value = true
  const res = await apiFetch("GET",`/users/${userID}`)
  UserInfoIsLoading.value = false
  if (res.ok) {
    userInfo.value = res
  }
}

onMounted(()=>{
  loadUserInfo()
  loadPlaylists()
  loadTracks()
})

</script>

<template>
  <section v-if="userInfo" class="profile-header">
    <img
      :src="
          userInfo.photo_file
              ? config.storageHost + userInfo.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
      alt="Аватар" class="avatar lg" />
    <div class="profile-info">
      <span class="badge">{{userInfo.is_private?'Закрытый профиль':'Открытый профиль'}}</span>
      <span class="name">{{userInfo.name}}</span>
      <span v-if="userInfo.email && payload.userID === userInfo.id" class="email muted">{{ userInfo.email }}</span>
      <span class="muted">{{formatContrastSince(userInfo.registrated_at)}}</span>
    </div>
    <div v-if="userInfo?.id === payload.userID" class="profile-actions">
      <RouterLink :to="{ name: 'profileEdit' }" class="button">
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
      <RouterLink :to="{ name: 'statistics' }" class="button-secondary">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
        Статистика
      </RouterLink>
    </div>
  </section>

  <section v-if="userInfo?.id === payload.userID && !UserInfoIsLoading" class="section">
    <div class="stat-grid">
      <div class="stat-card">
        <span class="label">Прослушиваний</span>
        <span class="value">{{userInfo.listens}}</span>
      </div>
      <div class="stat-card">
        <span class="label">Время прослушивания</span>
        <span class="value">{{secondsToHms(userInfo.listenTime,true)}}</span>
      </div>
      <div class="stat-card">
        <span class="label">Лайков</span>
        <span class="value">{{userInfo.likesCount}}</span>
      </div>
      <div class="stat-card">
        <span class="label">Своих треков</span>
        <span class="value">{{ userInfo.songsCount }}</span>
      </div>
    </div>
  </section>

  <section v-if="userInfo?.id === payload.userID && !PlaylistsIsLoading" class="section">
    <div class="section-header">
      <h2>Мои плейлисты</h2>
      <RouterLink :to="{ name: 'playlistCreate' }" class="link-more">+ Создать</RouterLink>
    </div>
    <div v-if="!playlistsEmpty" class="card-grid">
      <PlaylistCard v-for="(playlist, index) in playlists" :playlist="playlist" :key="index" />
    </div>
    <div v-else style="text-align: center">
      <p>У вас пока нет добавленных плейлистов</p>
    </div>
  </section>

  <section v-if="userInfo?.id === payload.userID && !TracksIsLoading" class="section">
    <div class="section-header">
      <h2>Мои треки</h2>
      <RouterLink :to="{ name: 'myTracks' }" class="link-more">Все →</RouterLink>
    </div>

    <div v-if="!songsEmpty" class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-listens">Прослушиваний</span>
      </div>
      <SongRow v-for="(song, index) in myTracks" :song="song" :index="index" :key="index" />
    </div>
    <div v-else  style="text-align: center">
      <p>У вас пока нет треков</p>
    </div>
  </section>

  <AppLoader :visible="UserInfoIsLoading || PlaylistsIsLoading || TracksIsLoading" overlay type="wave" text="Загрузка..." />

</template>

<style scoped></style>
