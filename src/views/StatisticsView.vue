<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import { secondsToHms, secondsToMS } from '../helpers/times.js'
import config from '@/config.json'
import SongRow from '@/components/SongRow.vue'
import AppLoader from '@/components/AppLoader.vue'
const userStats = ref({
  general: {},
  songs: [],
  mySongs: [],
  isLoading: false,
})
const SongsIsLoading = ref(false)
const MySongsIsLoading = ref(false)
const listenTimeSort = ref(false)

const LoadGeneralStats = async () => {
  userStats.value.isLoading = true
  const res = await apiFetch('GET', `/users/general-listen_statistics`)
  if (res.ok) {
    userStats.value.general = res
  }
  userStats.value.isLoading = false

}
const isEmpty = computed(()=>userStats.value.general.listenSongsCount?.length == 0)
const isEmptyMySongs = computed(()=>userStats.value.mySongs === undefined && !userStats.value.isLoading)
const LoadSongsStats = async (val) => {
  SongsIsLoading.value = true
  const res = await apiFetch(
    'GET',
    `/users/listen-statistics?count=30${listenTimeSort.value ? '&countSort=true' : ''}`,
  )
  SongsIsLoading.value = false

  if (res.ok) {
    userStats.value.songs = res.statistics
  }
}

const LoadMySongsStats = async (val) => {
  MySongsIsLoading.value = true

  const res = await apiFetch('GET', `/users/my-tracks/listen-statistics`)
  if (res.ok) {
    userStats.value.mySongs = res.statistics
  }
  MySongsIsLoading.value = false

}

const toggleSort = (val) => {
  listenTimeSort.value = val
}

watch(listenTimeSort, async (value, oldValue) => {
  await LoadSongsStats(value)
})

onMounted(async () => {
   LoadGeneralStats()
   LoadSongsStats()
   LoadMySongsStats()
})
</script>

<template>
  <section v-if="!isEmpty && !userStats.isLoading" class="section">
    <div class="section-header">
      <h2>Ваша статистика</h2>
      <span class="muted">Обновлено только что</span>
    </div>
    <div class="stat-grid">
      <div class="stat-card">
        <span class="label">Всего прослушиваний</span>
        <span class="value">{{ userStats.general.listenSongsCount }}</span>
      </div>
      <div class="stat-card">
        <span class="label">Общее время</span>
        <span class="value">{{ secondsToHms(userStats.general.totalListenTime, true) }}</span>
      </div>
      <div class="stat-card">
        <span class="label">Поставлено лайков</span>
        <span class="value">{{ userStats.general.likesCount }}</span>
      </div>
      <div class="stat-card">
        <span class="label">Лайков на моих треках</span>
        <span class="value">{{ userStats.general.userSongsLikes }}</span>
      </div>
    </div>
  </section>
  <section v-else-if="!MySongsIsLoading || !SongsIsLoading || !userStats.isLoading" class="section" style="text-align: center">
    <h2>У вас пока нет собранной статистики</h2>
  </section>
  <section v-if="!isEmpty && !SongsIsLoading" class="section">
    <div class="section-header">
      <h2>Что вы слушали</h2>
      <RouterLink :to="{ name: 'favorites' }" class="link-more">Любимое →</RouterLink>
    </div>
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span style="cursor: pointer" @click="toggleSort(false)" class="col-listens"
          >Прослушиваний
          <svg v-if="!listenTimeSort" class="ico" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10l5 5 5-5z" /></svg
        ></span>
        <span style="cursor: pointer" @click="toggleSort(true)" class="duration"
          >Время
          <svg v-if="listenTimeSort" class="ico" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10l5 5 5-5z" /></svg
        ></span>
      </div>
      <SongRow v-for="(song, index) in userStats.songs" :key="index" :song="song" :index="index" />
    </div>
  </section>

  <section v-if="!isEmptyMySongs && !MySongsIsLoading" class="section">
    <div class="section-header">
      <h2>Слушают ваши треки</h2>
      <RouterLink :to="{ name: 'myTracks' }" class="link-more">Все мои треки →</RouterLink>
    </div>
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-listens">Прослушиваний</span>
      </div>
      <SongRow
        v-for="(song, index) in userStats.mySongs"
        :key="index"
        :index="index"
        :song="song"
      />
    </div>
  </section>
  <section v-else-if="!MySongsIsLoading || !SongsIsLoading || !userStats.isLoading" class="section" style="text-align: center">
    <h2>У вас пока нет статистики по загруженным трекам</h2>
  </section>
  <AppLoader :visible="userStats.isLoading || SongsIsLoading || MySongsIsLoading " overlay type="wave" text="Загрузка..." />

</template>

<style scoped></style>
