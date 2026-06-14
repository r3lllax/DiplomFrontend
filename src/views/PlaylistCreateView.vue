<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import BaseInput from '@/components/BaseInput.vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import { useToast } from '@/hooks/useToast.js'
import AppLoader from '@/components/AppLoader.vue'
const toast = useToast()
const router = useRouter()
const form = ref({
  form: {
    title: '',
    description: null,
    volume: null,
    is_private: false,
  },
  errors: [],
  isLoading: false,
})

const create = async () => {
  if (form.value.isLoading) return
  form.value.errors = []
  form.value.isLoading = true

  const formData = new FormData()

  formData.append('title', form.value.form.title)
  if (form.value.form.description != null) {
    formData.append('description', form.value.form.description)
  }

  if (form.value.form.volume != null) {
    formData.append('volume', form.value.form.volume)
  }
  formData.append('is_private', form.value.form.is_private)

  const res = await apiFetch('POST', '/playlists', formData)
  form.value.isLoading = false
  if (res.errors) {
    form.value.errors = res.errors
    return
  }
  toast.success('Плейлист создан')
  router.push({ name: 'playlists' })
}
</script>

<template>
  <form class="form" @submit.prevent="create">
    <h2>Создание плейлиста</h2>
    <span class="secondary">Дайте плейлисту имя и обложку. Треки можно добавить позже.</span>
    <BaseInput
      v-model="form.form.title"
      label="Название"
      placeholder="Название плейлиста"
      :error="form.errors?.title"
    />
    <BaseInput
      v-model="form.form.description"
      type="textarea"
      :multiline="true"
      :rows="3"
      label="Описание"
      placeholder="Настрой плейлиста, для кого, что угодно."
      :error="form.errors?.description"
    />
    <BaseFileUpload
      v-model="form.form.volume"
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
      v-model="form.form.is_private"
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
      <button @click.prevent="router.back()" class="button-secondary">Отмена</button>
    </div>
  </form>
</template>

<style scoped></style>
