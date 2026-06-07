<script setup>
import { useRoute, useRouter } from 'vue-router'
import { inject, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import BaseInput from '@/components/BaseInput.vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import config from '@/config.json'
const route = useRoute()
const router = useRouter()
const payload = inject('payload')
const form = ref({
  playlist:{
    title:'',
    description:null,
    volume:null,
    is_private:false,
  },
  originalPrivate:false,
  errors:[],
  isLoading:false
})

const loadPlaylistInfo = async () => {
  const res = await apiFetch("GET",`/playlists/${route.params.id}`)
  if (res.ok){
    form.value.playlist = res.playlist_info
    form.value.originalPrivate = form.value.playlist.is_private
    return
  }
  if (res.code===404){
    await router.push({ name: "notfound"})
  }
  else if (form.value.playlist.userInfo.id !==payload.userID ){

    await router.push({ name: "forbidden"})
  }


}
const edit = async () => {

  if (form.value.isLoading) return;
  form.value.errors = []
  form.value.isLoading = true;

  const formData = new FormData();

  formData.append('title',form.value.playlist.title)
  if (form.value.playlist.description?.length>0) {
    formData.append('description',form.value.playlist.description)
  }


  if (form.value.playlist.volume != null){
    formData.append('volume',form.value.playlist.volume)
  }
  formData.append('is_private',form.value.playlist.is_private)

  const res = await apiFetch("PATCH",`/playlists/${form.value.playlist.id}`,formData)
  form.value.isLoading = false;
  if(res.errors){
    form.value.errors = res.errors;
    return;
  }

  if (form.value.originalPrivate !== form.value.playlist.is_private){
    const res = await apiFetch("PATCH",`/playlists/${form.value.playlist.id}/set-private?status=${form.value.playlist.is_private}`)
  }

  await router.push({ name: "playlist",params:{id:form.value.playlist.id}})

}

const deletePlaylist = async () => {
  const res = await apiFetch("DELETE",`/playlists/${form.value.playlist.id?form.value.playlist.id:route.params.id}`)
  router.push({ name: "playlists"})
}

onMounted(()=>{
  loadPlaylistInfo()
})
</script>

<template>
  <form class="form" @submit.prevent="edit">
    <h2>Создание плейлиста</h2>
    <span class="secondary">Дайте плейлисту имя и обложку. Треки можно добавить позже.</span>

    <BaseInput v-model="form.playlist.title" label="Название" placeholder="Название плейлиста" :error="form.errors?.title" />
    <BaseInput v-model="form.playlist.description" type="textarea" :multiline="true" :rows="3" label="Описание" placeholder="Настрой плейлиста, для кого, что угодно." :error="form.errors?.description" />
    <div class="form-field">
      <span>Текущая обложка</span>
      <img
        :src="form.playlist.volume_path?config.storageHost +form.playlist.volume_path:form.playlist.userInfo?.photo_file?config.storageHost +form.playlist.userInfo?.photo_file:config.storageHost+'/photos/no_pfp.jpg'"
        alt="Обложка"
        style="
          width: 160px;
          height: 160px;
          border-radius: var(--radius);
          object-fit: cover;
          align-self: start;
        "
      />
    </div>
    <BaseFileUpload v-model="form.playlist.volume" label="Обложка" accept="image/*" :error="form.errors?.volume" @photo-deleted="()=>{
        if (form.errors.volume != null){
          form.errors.volume = null
        }
      }" >
      <span>Нажмите</span>
      <span>или</span>
      <span>перетащите файл сюда</span>
    </BaseFileUpload>


    <BaseCheckbox v-model="form.playlist.is_private" label-left="Приватный плейлист" hint="Приватные плейлисты видно только вам." />

    <div class="form-buttons">
      <button class="button" type="submit">Сохранить</button>
      <RouterLink :to="{name:'playlists'}" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>

  <form class="form" style="border: 1px solid var(--like)" @submit.prevent="deletePlaylist">
    <h2 style="color: var(--like)">Удалить плейлист</h2>
    <span class="secondary">Действие нельзя отменить. Сами треки останутся в каталоге.</span>
    <div class="form-buttons">
      <button type="submit" class="button-danger">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-2 14a2 2 0 01-2 2H9a2 2 0 01-2-2L5 6" />
          <path d="M10 11v6M14 11v6" />
        </svg>
        Удалить плейлист
      </button>
      <button @click.prevent="router.back()" class="button-secondary">Отмена</button>
    </div>
  </form>

<!--  <section class="section">-->
<!--    <div class="section-header">-->
<!--      <h2>Добавить треки</h2>-->
<!--      <span class="muted">Из каталога</span>-->
<!--    </div>-->
<!--    <div class="track-list">-->
<!--      <div class="track-list-head">-->
<!--        <span class="num">#</span>-->
<!--        <span>Название</span>-->
<!--        <span class="col-author">Автор</span>-->
<!--        <span class="col-listens">Прослушиваний</span>-->
<!--        <span class="duration">Действие</span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">1</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/cherry/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <span class="track-name">Cherry Waves</span>-->
<!--            <span class="track-author">Deftones</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Deftones</span>-->
<!--        <span class="listens">12 384</span>-->
<!--        <span class="row-actions">-->
<!--          <button type="button" class="row-btn" aria-label="Добавить">-->
<!--            <svg-->
<!--              class="ico"-->
<!--              viewBox="0 0 24 24"-->
<!--              fill="none"-->
<!--              stroke="currentColor"-->
<!--              stroke-width="2"-->
<!--              stroke-linecap="round"-->
<!--              stroke-linejoin="round"-->
<!--            >-->
<!--              <path d="M12 5v14M5 12h14" />-->
<!--            </svg>-->
<!--          </button>-->
<!--        </span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">2</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/midnight/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <span class="track-name">Midnight Drive</span>-->
<!--            <span class="track-author">Lumen</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Lumen</span>-->
<!--        <span class="listens">5 433</span>-->
<!--        <span class="row-actions">-->
<!--          <button type="button" class="row-btn" aria-label="Добавить">-->
<!--            <svg-->
<!--              class="ico"-->
<!--              viewBox="0 0 24 24"-->
<!--              fill="none"-->
<!--              stroke="currentColor"-->
<!--              stroke-width="2"-->
<!--              stroke-linecap="round"-->
<!--              stroke-linejoin="round"-->
<!--            >-->
<!--              <path d="M12 5v14M5 12h14" />-->
<!--            </svg>-->
<!--          </button>-->
<!--        </span>-->
<!--      </div>-->
<!--      <div class="track-row">-->
<!--        <span class="num">3</span>-->
<!--        <div class="track-info">-->
<!--          <img src="https://picsum.photos/seed/grey/100" alt="" />-->
<!--          <div class="track-meta">-->
<!--            <span class="track-name">Grey Skies</span>-->
<!--            <span class="track-author">Anomalia</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <span class="track-author-col">Anomalia</span>-->
<!--        <span class="listens">3 218</span>-->
<!--        <span class="row-actions">-->
<!--          <button type="button" class="row-btn" aria-label="Удалить">-->
<!--            <svg-->
<!--              class="ico"-->
<!--              viewBox="0 0 24 24"-->
<!--              fill="none"-->
<!--              stroke="currentColor"-->
<!--              stroke-width="2"-->
<!--              stroke-linecap="round"-->
<!--              stroke-linejoin="round"-->
<!--            >-->
<!--              <polyline points="3 6 5 6 21 6" />-->
<!--              <path d="M19 6l-2 14a2 2 0 01-2 2H9a2 2 0 01-2-2L5 6" />-->
<!--            </svg>-->
<!--          </button>-->
<!--        </span>-->
<!--      </div>-->
<!--    </div>-->
<!--  </section>-->
</template>

<style scoped></style>
