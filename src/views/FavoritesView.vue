<script setup>
import { inject, nextTick, onMounted, ref, watch } from 'vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import apiFetch from '@/helpers/apiFetch.js'
import SongCard from '@/components/SongCard.vue'
import useJwtRefresher from '@/hooks/useJwtRefresher.js'
import { numToWord } from '../helpers/numbers.js'
import { secondsToHms } from '../helpers/times.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll.js'

const songs = ref([])
const duration = ref()
const { state,playTrack } = usePlayer();
const options = ref({
  totalRows:0,
  isLoading:false,
  canLoadMore:true,
  pagination:{
    currentPage:1,
    from:0,
    count:30
  }
})
const payload = inject('payload')


const loadMoreTracks = async () => {
  if (options.value.isLoading || !options.value.canLoadMore) return

  options.value.isLoading = true
  const { from, count } = options.value.pagination

  try {
    const res = await apiFetch("GET",`/users/${payload.value.userID}/likes?start=${from}&count=${count}`)

    if (res.songs?.length) {
      songs.value.push(...res.songs)
      options.value.totalRows = res.totalRows
      options.value.pagination.from += count
      options.value.pagination.currentPage ++
      duration.value = res.duration

      if (res.songs?.length < count) {
        options.value.canLoadMore = false
        finish()
      } else {
        await nextTick()
        if (triggerRef.value && isTriggerVisible() && options.value.canLoadMore && !options.value.isLoading) {
          loadMoreTracks() // рекурсивно грузим следующую страницу
        }
      }
    } else {
      options.value.canLoadMore = false
      finish()
    }
  } catch (err) {
    console.error('Ошибка подгрузки:', err)
    options.value.canLoadMore = false
    finish()
  } finally {
    options.value.isLoading = false
  }
}

const { triggerRef, finish } = useInfiniteScroll(loadMoreTracks, {
  rootMargin: '0px 0px 0px 0px',
})
function isTriggerVisible() {
  if (!triggerRef.value) return false
  const rect = triggerRef.value.getBoundingClientRect()
  const buffer = 300 // соответствует rootMargin: '0px 0px 300px 0px'
  const windowHeight = window.innerHeight
  return rect.top <= windowHeight + buffer && rect.bottom >= -buffer
}


function play(track, index) {
  playTrack(track, index, songs.value);
}
watch(songs,(newSongs,oldSongs)=>{
  if(newSongs){
    state.playlist=newSongs;
  }
})
onMounted( ()=> {
  loadMoreTracks()
})
const playFromZero = () =>{
  if(state.isPlaying) return;
  const song = songs.value[0]
  play(song,0)
}
const playByShuffle = () => {
  const song = songs.value[Math.floor(Math.random() * songs.value.length)]
  const index = songs.value.indexOf(song)
  play(song,index)
}

</script>

<template>
  <section class="entity-hero">
    <div class="entity-cover" style="background: linear-gradient(135deg, #2b2b2b, var(--like))">
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          color: #fff;
        "
      >
        <svg viewBox="0 0 24 24" fill="currentColor" style="width: 80px; height: 80px">
          <path
            d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
          />
        </svg>
      </div>
    </div>
    <div class="entity-meta">
      <span class="type">Коллекция</span>
      <h1 class="title">Любимые треки</h1>
      <p class="description">Всё, что вы лайкнули, в одном месте.</p>
      <div class="meta-row">
        <span>{{options.totalRows}} {{ numToWord(songs?.length,["трек","трека","треков"]) }}</span>
        <span>·</span>
        <span>{{secondsToHms(duration)}}</span>
      </div>
      <div class="entity-actions">
        <button type="button" class="button" @click="playFromZero">
          <svg v-if="!state.isPlaying" class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          <PlayingWaves v-else :count="3"/>
          Слушать
        </button>
        <button type="button" class="button-secondary" @click="playByShuffle">
          <svg
            class="ico"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M16 3h5v5" />
            <path d="M4 20l17-17" />
            <path d="M21 16v5h-5" />
            <path d="M15 15l6 6" />
            <path d="M4 4l5 5" />
          </svg>
          Перемешать
        </button>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="card-grid">
      <SongCard v-for="(song,index) in songs" :play="play" :song="song" :idx="index" />
      <div ref="triggerRef" class="scroll-trigger">
        <div v-if="options.isLoading" class="loader">
          <span>Загрузка...</span>
        </div>
      </div>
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
<!--        <span class="num">3</span>-->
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
<!--        <span class="num">4</span>-->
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
<!--        <span class="num">5</span>-->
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
<!--        <span class="num">6</span>-->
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
<!--    </div>-->
  </section>
</template>

<style scoped></style>
