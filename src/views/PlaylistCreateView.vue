<script setup>

import { useRouter } from 'vue-router'
import { ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import BaseInput from '@/components/BaseInput.vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'

const router = useRouter()
const form = ref({
  form:{
    title:'',
    description:null,
    volume:null,
    is_private:false,
  },
  errors:[],
  isLoading:false
})


const create = async () => {
  if (form.value.isLoading) return;
  form.value.errors = []
  form.value.isLoading = true;

  const formData = new FormData();

  formData.append('title',form.value.form.title)
  if (form.value.form.description != null) {
    formData.append('description',form.value.form.description)
  }


  if (form.value.form.volume != null){
    formData.append('volume',form.value.form.volume)
  }
  formData.append('is_private',form.value.form.is_private)

  const res = await apiFetch("POST","/playlists",formData)
  form.value.isLoading = false;
  if(res.errors){
    form.value.errors = res.errors;
    return;
  }


  await router.push({ name: "playlists" })


}
</script>

<template>
  {{form.form.description}}
  <form class="form" @submit.prevent="create">
    <h2>Создание плейлиста</h2>
    <span class="secondary">Дайте плейлисту имя и обложку. Треки можно добавить позже.</span>
    <BaseInput v-model="form.form.title" label="Название" placeholder="Название плейлиста" :error="form.errors?.title" />
    <BaseInput v-model="form.form.description" type="textarea" :multiline="true" :rows="3" label="Описание" placeholder="Настрой плейлиста, для кого, что угодно." :error="form.errors?.description" />
    <BaseFileUpload v-model="form.form.volume" label="Обложка" accept="image/*" :error="form.errors?.volume" @photo-deleted="()=>{
        if (form.errors.volume != null){
          form.errors.volume = null
        }
      }" >
      <span>Нажмите</span>
      <span>или</span>
      <span>перетащите файл сюда</span>
    </BaseFileUpload>


    <BaseCheckbox v-model="form.form.is_private" label-left="Приватный плейлист" hint="Приватные плейлисты видно только вам." />


    <div class="form-buttons">
      <button class="button" type="submit">Сохранить</button>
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
