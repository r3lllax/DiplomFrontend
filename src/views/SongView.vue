<script setup>
import { inject, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import apiFetch from '@/helpers/apiFetch.js'
import config from '@/config.json'
import { secondsToHms, secondsToMS } from '../helpers/times.js'
import { numToWord } from '../helpers/numbers.js'
import { usePlayer } from '@/hooks/usePlayer.js'
import PlayingWaves from '@/components/PlayingWaves.vue'
import AddToPlaylistModal from '@/components/AddToPlaylistModal.vue'

const route = useRoute()
const song = ref()
const isLoading = ref(false)
const { state, playTrack } = usePlayer()
const payload = inject('payload')

const router = useRouter()
const loadTrack = async () => {
  if(isLoading.value || !route.params.id) return;

  isLoading.value = true
  const res = await apiFetch("GET",`/songs/${route.params.id}`)
  isLoading.value = false
  if (res.songInfo){
    song.value = res.songInfo
    song.value.file_path = res.songInfo.filePath
    song.value.volume_path = res.songInfo.volumePath
  } else if(res?.code===404){
    router.push({ name: "notfound" })
  }
}

function play(track, index) {
  playTrack(track, index, null);
}

async function toggleLike() {
  if (isLoading.value) return;

  isLoading.value = true;
  let res;
  if (song.value.is_liked){
    res = await apiFetch("POST",`/songs/${song.value.id}/unlike`)
    if (res.ok ){
      song.value.is_liked = false;
      if (state.currentTrack.id === song.value.id){
        state.currentTrack.is_liked = false;
      }
    }
  }else {
    res = await apiFetch("POST",`/songs/${song.value.id}/like`)
    if (res.ok){
      song.value.is_liked = true;
      if (state.currentTrack.id === song.value.id){
        state.currentTrack.is_liked = true;
      }
    }
  }

  isLoading.value = false;
}

const showPlaylistModal = ref(false);

const openPlaylistModal = () => {
  showPlaylistModal.value = true;
};
const onAddedToPlaylist = () => {

}
onMounted(()=>{
  loadTrack()
})

</script>

<template>
  <section v-if="song" class="entity-hero">
    <div class="entity-cover">
      <img :src="song.volumePath?config.storageHost+song.volumePath:config.storageHost+song.userInfo.photo_file" alt="Обложка трека" />
    </div>
    <div class="entity-meta">
      <span class="type">Трек</span>
      <h1 class="title">{{ song.name }}</h1>
      <div class="meta-row">
        <span>Автор: <strong>{{song.author}}</strong></span>
        <span>·</span>
        <span>{{secondsToHms(song.duration)}}</span>
        <span>·</span>
        <span>{{song.listens}} {{numToWord(song.listens,["прослушивание","прослушивания","прослушиваний"]) }}</span>
      </div>
      <div class="entity-actions">
        <button v-if="state.currentTrack?.id !== song.id" type="button" class="button" @click="play(song,0)">
          <svg  class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          Слушать
        </button>
        <button v-else type="button" class="button" @click="play(song.value,0)">
          <PlayingWaves />
        </button>
        <button type="button" class="button-secondary" @click="toggleLike">
          <svg v-if="!song.is_liked" class="ico" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
            />
          </svg>
          <template v-if="!song.is_liked">Лайкнуть</template>
          <svg v-else class="ico" viewBox="0 0 24 24" fill="#B14545FF">
            <path
              d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
            />
          </svg>
        </button>
        <button type="button" class="button-secondary" @click.prevent="openPlaylistModal">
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
          В плейлист
        </button>
        <RouterLink v-if="song.userInfo.id===payload.userID" :to="{name:'songEdit',params:{id:song.id}}" class="button-secondary">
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
      </div>
    </div>
  </section>
  <AddToPlaylistModal
    v-model="showPlaylistModal"
    :track-id="song?.id"
    @added="onAddedToPlaylist"
  />
<!--  <section class="section">-->
<!--    <div class="section-header">-->
<!--      <h2>Похожие треки</h2>-->
<!--      <RouterLink :to="{name:'songs'}" class="link-more">Все треки →</RouterLink>-->
<!--    </div>-->
<!--    <div class="card-grid">-->
<!--      <a href="song.html" class="card">-->
<!--        <span class="cover">-->
<!--          <img src="https://picsum.photos/seed/rory/400" alt="" />-->
<!--          <span class="play-overlay"-->
<!--            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">-->
<!--              <path d="M8 5v14l11-7z" /></svg-->
<!--          ></span>-->
<!--        </span>-->
<!--        <span class="card-title">Rory in early 20s</span>-->
<!--        <span class="card-sub">Ai Wade Sitty</span>-->
<!--      </a>-->
<!--      <a href="song.html" class="card">-->
<!--        <span class="cover">-->
<!--          <img src="https://picsum.photos/seed/midnight/400" alt="" />-->
<!--          <span class="play-overlay"-->
<!--            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">-->
<!--              <path d="M8 5v14l11-7z" /></svg-->
<!--          ></span>-->
<!--        </span>-->
<!--        <span class="card-title">Midnight Drive</span>-->
<!--        <span class="card-sub">Lumen</span>-->
<!--      </a>-->
<!--      <a href="song.html" class="card">-->
<!--        <span class="cover">-->
<!--          <img src="https://picsum.photos/seed/grey/400" alt="" />-->
<!--          <span class="play-overlay"-->
<!--            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">-->
<!--              <path d="M8 5v14l11-7z" /></svg-->
<!--          ></span>-->
<!--        </span>-->
<!--        <span class="card-title">Grey Skies</span>-->
<!--        <span class="card-sub">Anomalia</span>-->
<!--      </a>-->
<!--      <a href="song.html" class="card">-->
<!--        <span class="cover">-->
<!--          <img src="https://picsum.photos/seed/echoes/400" alt="" />-->
<!--          <span class="play-overlay"-->
<!--            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">-->
<!--              <path d="M8 5v14l11-7z" /></svg-->
<!--          ></span>-->
<!--        </span>-->
<!--        <span class="card-title">Echoes</span>-->
<!--        <span class="card-sub">Pink Floyd</span>-->
<!--      </a>-->
<!--    </div>-->
<!--  </section>-->
</template>

<style scoped></style>
