<script setup>
import { useRoute, useRouter } from 'vue-router'
import { inject, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import config from '@/config.json'
import BaseInput from '@/components/BaseInput.vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import { usePlayer } from '@/hooks/usePlayer.js'
import { useToast } from '@/hooks/useToast.js'
import AppLoader from '@/components/AppLoader.vue'
const router = useRouter()
const route = useRoute()
const { state, next } = usePlayer()
const payload = inject('payload')
const form = ref({
  song: {},
  errors: {},
  isLoading: false,
})
const SongIsLoading = ref(false)
const toast = useToast()
const DeleteIsLoading = ref(false)
const loadTrack = async () => {
  SongIsLoading.value = true
  const res = await apiFetch('GET', `/songs/${route.params.id}`)
  SongIsLoading.value = false
  if (res.ok) {
    form.value.song = res.songInfo
    form.value.song.originalIsAvailable = res.songInfo.isAvailable
    if (payload.value?.userID !== form.value.song?.userInfo?.id) {
      toast.warning('Ошибка доступа к треку.')
      router.push({ name: 'forbidden' })
    }
  }
}

const save = async () => {
  if (form.value.isLoading) return

  const formData = new FormData()
  if (form.value.song.name != null) {
    formData.append('name', form.value.song.name)
  }
  if (form.value.song.author != null) {
    formData.append('author', form.value.song.author)
  }
  if (form.value.song.volume != null) {
    formData.append('volume', form.value.song.volume)
  }
  if (form.value.song.audio != null) {
    formData.append('audio', form.value.song.audio)
  }
  form.value.errors = {}

  form.value.isLoading = true
  const res = await apiFetch('PATCH', `/songs/${route.params.id}`, formData)
  form.value.isLoading = false

  if (res.errors) {
    form.value.errors = res.errors
    toast.error('Ошибка валидации.')
    return
  }
  if (form.value.song.originalIsAvailable !== form.value.song.isAvailable) {
    const res = await apiFetch(
      'PATCH',
      `/songs/${route.params.id}/set-available/${form.value.song.isAvailable.toString()}`,
    )
  }
  toast.success('Трек успешно изменен.')

  router.back()
}
const deleteSong = async () => {
  if (DeleteIsLoading.value) return
  DeleteIsLoading.value = true
  const res = await apiFetch('DELETE', `/songs/${route.params.id}`)
  DeleteIsLoading.value = false
  if (res.ok) {
    if (state.currentTrack?.id === route.params.id) {
      next()
    }
    state.playlist = state.playlist.filter((track) => track.id !== route.params.id)
    state.originalPlaylist = state.originalPlaylist.filter((track) => track.id !== route.params.id)
    toast.success('Трек успешно удален.')

    router.push({ name: 'songs' })
    return
  }
  toast.error(`Ошибка удаления трека${res.message?`:`+res.message+'.':'.'}.`)
}

onMounted(() => {
  loadTrack()
})
</script>

<template>
  <AppLoader :visible="SongIsLoading" overlay type="wave" text="Загрузка..." />

  <form v-if="form.song && !SongIsLoading" @submit.prevent="save" class="form">
    <h2>Редактирование трека</h2>
    <span class="secondary">Изменяйте только нужные поля — остальные останутся без изменений.</span>

    <div class="form-field">
      <span>Текущая обложка</span>
      <img
        :src="
          form.song.volumePath
            ? config.storageHost + form.song.volumePath
            : form.song.userInfo?.photo_file
              ? config.storageHost + form.song.userInfo?.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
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
    <BaseInput
      v-model="form.song.name"
      label="Название"
      placeholder=""
      :error="form.errors?.name"
    />
    <BaseInput
      v-model="form.song.author"
      label="Автор"
      placeholder=""
      :error="form.errors?.author"
    />

    <BaseFileUpload
      v-model="form.song.volume"
      label="Новая обложка"
      accept="image/*"
      :error="form.errors?.volume"
      @photo-deleted="
        () => {
          if (form.errors.volume != null) {
            form.errors.volume = null
          }
        }
      "
    >
      <span>Нажмите</span>
      <span>или</span>
      <span>перетащите файл сюда</span>
    </BaseFileUpload>

    <BaseFileUpload
      v-model="form.song.audio"
      label="Новый аудиофайл"
      accept="audio/*"
      :error="form.errors?.audio"
      @photo-deleted="
        () => {
          if (form.errors.photo != null) {
            form.errors.photo = null
          }
        }
      "
    >
      <span>Заменить</span>
      <span>или</span>
      <span>перетащите .mp3 / .wav сюда</span>
    </BaseFileUpload>

    <BaseCheckbox
      v-model="form.song.isAvailable"
      label-left="Трек доступен другим пользвателям"
      hint="Снимите галочку, чтобы временно скрыть трек."
    >
    </BaseCheckbox>

    <div class="form-buttons">
      <button class="button" type="submit" :disabled="form.isLoading">
        <template v-if="!form.isLoading">
          Сохранить
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
      <button
        @click.prevent="
          () => {
            router.back()
          }
        "
        class="button-secondary"
      >
        Отмена
      </button>
    </div>
  </form>

  <form class="form" style="border: 1px solid var(--like)">
    <h2 style="color: var(--like)">Удалить трек</h2>
    <span class="secondary"
      >Это действие нельзя отменить. Трек будет удалён из всех плейлистов.</span
    >
    <div class="form-buttons">
      <button class="button-danger" type="submit" :disabled="form.isLoading" @click.prevent="deleteSong">
        <template v-if="!DeleteIsLoading">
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
          Удалить трек
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
      <button
        :disabled="DeleteIsLoading"
        @click.prevent="
          () => {
            router.back()
          }
        "
        class="button-secondary"
      >
        Отмена
      </button>
    </div>
  </form>
</template>

<style scoped></style>
