<script setup>
import { useRoute, useRouter } from 'vue-router'
import { inject, onMounted, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import BaseInput from '@/components/BaseInput.vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import config from '@/config.json'
import { useToast } from '@/hooks/useToast.js'
import AppLoader from '@/components/AppLoader.vue'
const route = useRoute()
const router = useRouter()
const payload = inject('payload')
const form = ref({
  playlist: {
    title: '',
    description: null,
    volume: null,
    is_private: false,
  },
  originalPrivate: false,
  errors: [],
  isLoading: false,
})
const PlaylistIsLoading = ref(false)
const toast = useToast()
const DeleteIsLoading = ref(false)
const loadPlaylistInfo = async () => {
  PlaylistIsLoading.value = true
  const res = await apiFetch('GET', `/playlists/${route.params.id}`)
  PlaylistIsLoading.value = false
  if (res.ok) {
    form.value.playlist = res.playlist_info
    form.value.originalPrivate = form.value.playlist.is_private
    return
  }
  if (res.code === 404) {
    router.push({ name: 'notfound' })
  } else if (form.value.playlist.userInfo.id !== payload.userID) {
    router.push({ name: 'forbidden' })
  }
}
const edit = async () => {
  if (form.value.isLoading) return
  form.value.errors = []
  form.value.isLoading = true

  const formData = new FormData()

  formData.append('title', form.value.playlist.title)
  if (form.value.playlist.description?.length > 0) {
    formData.append('description', form.value.playlist.description)
  }

  if (form.value.playlist.volume != null) {
    formData.append('volume', form.value.playlist.volume)
  }
  formData.append('is_private', form.value.playlist.is_private)

  const res = await apiFetch('PATCH', `/playlists/${form.value.playlist.id}`, formData)
  form.value.isLoading = false
  if (res.errors) {
    form.value.errors = res.errors
    return
  }

  if (form.value.originalPrivate !== form.value.playlist.is_private) {
    const res = await apiFetch(
      'PATCH',
      `/playlists/${form.value.playlist.id}/set-private?status=${form.value.playlist.is_private}`,
    )
  }
  toast.success('Плейлист изменен')
  router.push({ name: 'playlist', params: { id: form.value.playlist.id } })
}

const deletePlaylist = async () => {
  if  (DeleteIsLoading.value) return

  DeleteIsLoading.value = true
  const res = await apiFetch(
    'DELETE',
    `/playlists/${form.value.playlist.id ? form.value.playlist.id : route.params.id}`,
  )
  DeleteIsLoading.value = false
  toast.success('Плейлист удален')
  router.push({ name: 'playlists' })
}

onMounted(() => {
  loadPlaylistInfo()
})
</script>

<template>
  <AppLoader :visible="PlaylistIsLoading" overlay type="wave" text="Загрузка..." />

  <form v-if="!PlaylistIsLoading" class="form" @submit.prevent="edit">
    <h2>Создание плейлиста</h2>
    <span class="secondary">Дайте плейлисту имя и обложку. Треки можно добавить позже.</span>

    <BaseInput
      v-model="form.playlist.title"
      label="Название"
      placeholder="Название плейлиста"
      :error="form.errors?.title"
    />
    <BaseInput
      v-model="form.playlist.description"
      type="textarea"
      :multiline="true"
      :rows="3"
      label="Описание"
      placeholder="Настрой плейлиста, для кого, что угодно."
      :error="form.errors?.description"
    />
    <div class="form-field">
      <span>Текущая обложка</span>
      <img
        :src="
          form.playlist.volume_path
            ? config.storageHost + form.playlist.volume_path
            : form.playlist.userInfo?.photo_file
              ? config.storageHost + form.playlist.userInfo?.photo_file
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
    <BaseFileUpload
      v-model="form.playlist.volume"
      label="Обложка"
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

    <BaseCheckbox
      v-model="form.playlist.is_private"
      label-left="Приватный плейлист"
      hint="Приватные плейлисты видно только вам."
    />

    <div class="form-buttons">
      <button class="button" type="submit" :disabled="form.isLoading">
        <template v-if="!form.isLoading">
          Сохранить
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
      <RouterLink :to="{ name: 'playlists' }" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>

  <form class="form" style="border: 1px solid var(--like)" @submit.prevent="deletePlaylist">
    <h2 style="color: var(--like)">Удалить плейлист</h2>
    <span class="secondary">Действие нельзя отменить. Сами треки останутся в каталоге.</span>
    <div class="form-buttons">

      <button class="button-danger" type="submit" :disabled="form.isLoading" @click.prevent="deletePlaylist">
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
          Удалить плейлист
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
      <button :disabled="DeleteIsLoading" @click.prevent="router.back()" class="button-secondary">Отмена</button>
    </div>
  </form>
</template>

<style scoped></style>
