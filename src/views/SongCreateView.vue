<script setup>
import { inject, ref } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import BaseInput from '@/components/BaseInput.vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/hooks/useToast.js'
const router = useRouter()
async function checkTaskOnce(taskId, delayMs = 5000) {
  await new Promise(resolve => setTimeout(resolve, delayMs));
  try {
    const res = await apiFetch('GET',`/tasks/${taskId}`)
    if (res.status === 'completed') {
      toast.success('Трек успешно загружен! Обновите страницу');
    } else if (res.status === 'failed') {
      toast.error('Ошибка загрузки: ' + (res.message || 'неизвестная ошибка'), 'error');
    } else {
      toast.warning('Обработка ещё не завершена. Пожалуйста, обновите страницу позже.');
    }
  } catch (err) {
    console.error('Ошибка проверки статуса:', err);
  }
}
const form = ref({
  form: {
    name: '',
    author: '',
    volume: null,
    audio: null,
  },
  errors: [],
  isLoading: false,
})
const toast = useToast()
const create = async () => {
  if (form.value.isLoading) return
  form.value.errors = []
  form.value.isLoading = true

  const formData = new FormData()

  formData.append('name', form.value.form.name)
  formData.append('author', form.value.form.author)
  if (form.value.form.volume != null) {
    formData.append('volume', form.value.form.volume)
  }
  if (form.value.form.audio != null) {
    formData.append('audio', form.value.form.audio)
  }

  const res = await apiFetch('POST', '/songs', formData)
  form.value.isLoading = false
  if (res.errors) {
    form.value.errors = res.errors
    return
  }
  if (res.code === 202) {
    const { task_id, message } = res
    toast.success(message);
    checkTaskOnce(task_id, 5000);
  }
  await router.push({ name: 'songs' })
}
</script>

<template>
  <form class="form" @submit.prevent="create">
    <h2>Загрузка трека</h2>
    <span class="secondary">Оригинальное название и автор трека помогут найти текст песни.</span>

    <BaseInput
      v-model="form.form.name"
      label="Название"
      placeholder="Название трека"
      :error="form.errors?.name"
    />
    <BaseInput
      v-model="form.form.author"
      label="Автор"
      placeholder="Оригинальный исполнител(ь/и)"
      :error="form.errors?.author"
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

    <BaseFileUpload
      v-model="form.form.audio"
      label="Аудиофайл"
      accept="audio/*"
      :error="form.errors?.audio"
      @photo-deleted="
        () => {
          if (form.errors.audio != null) {
            form.errors.audio = null
          }
        }
      "
    >
      <span>Выбрать .mp3 / .wav</span>
      <span>или</span>
      <span>перетащите файл сюда</span>
    </BaseFileUpload>

    <div class="form-buttons">
      <button class="button" type="submit">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        Загрузить
      </button>
      <button @click.prevent="router.back()" class="button-secondary">Отмена</button>
    </div>
  </form>
</template>

<style scoped></style>
