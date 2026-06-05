<script setup>


import { onMounted, ref, watch } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import apiFetch from '@/helpers/apiFetch.js'
import SongCard from '@/components/SongCard.vue'

const songs = ref()
const options = ref({
  isLoading:false,
  pagination:{
    from:0,
    count:15
  }
})
const { playTrack } = usePlayer();

const {state} = usePlayer()
const loadSongs = async (from=options.value.pagination.from,count=options.value.pagination.count) => {
  if(options.value.isLoading) return

  songs.value = null
  options.value.isLoading = true
  const res = await apiFetch("GET",`/songs/?start=${from}&count=${count}`)
  if (res.ok) {
    songs.value = res.data
  }
  options.value.isLoading = false
}

const pageBack = () => {
  if (options.value.pagination.from - options.value.pagination.count <0){
    options.value.pagination.from = 0
    return
  }
  options.value.pagination.from -= options.value.pagination.count
}
const pageForward = () => {
  options.value.pagination.from += options.value.pagination.count
}

const loadPage = (page) => {}


function play(track, index) {
  playTrack(track, index, songs.value);
}
watch(songs,(newSongs,oldSongs)=>{
  if(newSongs){
    state.playlist=newSongs;
  }
})

watch(
  () => options.value.pagination.from,
  () => {
    loadSongs();
  }
)


onMounted(async ()=> {
  await loadSongs();
})
</script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Все треки</h2>
      <RouterLink :to="{name:'songCreate'}" class="button">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Загрузить трек
      </RouterLink>
    </div>

<!--    <div class="track-list">-->
<!--      <div class="track-list-head">-->
<!--        <span class="num">#</span>-->
<!--        <span>Название</span>-->
<!--        <span class="col-author">Автор</span>-->
<!--        <span class="col-listens">Прослушиваний</span>-->
<!--        <span class="duration">Время</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">1</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/cherry/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Cherry Waves</a-->
<!--            >-->
<!--            <span class="track-author">Deftones</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Deftones</span>-->
<!--        <span class="listens">12 384</span>-->
<!--        <span class="duration">4:32</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">2</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/rory/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Rory in early 20s</a-->
<!--            >-->
<!--            <span class="track-author">Ai Wade Sitty</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Ai Wade Sitty</span>-->
<!--        <span class="listens">8 712</span>-->
<!--        <span class="duration">3:12</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">3</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/midnight/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Midnight Drive</a-->
<!--            >-->
<!--            <span class="track-author">Lumen</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Lumen</span>-->
<!--        <span class="listens">5 433</span>-->
<!--        <span class="duration">3:47</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">4</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/grey/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Grey Skies</a-->
<!--            >-->
<!--            <span class="track-author">Anomalia</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Anomalia</span>-->
<!--        <span class="listens">3 218</span>-->
<!--        <span class="duration">5:08</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">5</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/echoes/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Echoes</a-->
<!--            >-->
<!--            <span class="track-author">Pink Floyd</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Pink Floyd</span>-->
<!--        <span class="listens">98 244</span>-->
<!--        <span class="duration">23:31</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">6</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/sigma/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Contrast Theme</a-->
<!--            >-->
<!--            <span class="track-author">Various</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Various</span>-->
<!--        <span class="listens">1 902</span>-->
<!--        <span class="duration">2:14</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">7</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/aurora/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Aurora</a-->
<!--            >-->
<!--            <span class="track-author">Sigur Rós</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Sigur Rós</span>-->
<!--        <span class="listens">7 119</span>-->
<!--        <span class="duration">6:51</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">8</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/myt1/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"-->
<!--              >Demo 1</a-->
<!--            >-->
<!--            <span class="track-author">r3lllax</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">r3lllax</span>-->
<!--        <span class="listens">312</span>-->
<!--        <span class="duration">2:48</span>-->
<!--      </div>-->
<!--    </div>-->
    <div class="card-grid">
      <SongCard v-for="(song,index) in songs" :play="play" :song="song" :idx="index" />
    </div>
    <div class="row wrap mt-24" style="justify-content: center; gap: 10px">
      <button @click="pageBack" class="button-secondary">← Назад</button>
<!--      <button class="button-secondary">1</button>-->
<!--      <button class="button">2</button>-->
<!--      <button class="button-secondary">3</button>-->
      {{options.pagination.from}}
      {{options.pagination.count}}
      <button @click="pageForward" class="button-secondary">Вперёд →</button>
    </div>
  </section>
</template>

<style scoped></style>
