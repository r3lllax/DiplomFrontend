<script setup>
import BaseInput from '@/components/BaseInput.vue'
import { ref } from 'vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useToast } from '@/hooks/useToast.js'
import { useRouter } from 'vue-router'
import AppLoader from '@/components/AppLoader.vue'
const router = useRouter()
const form = ref({
  form: {
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    photo_file: null,
  },
  errors: [],
  isLoading: false,
})
const toast = useToast()
const registration = async () => {
  if (form.value.isLoading) return

  const formData = new FormData()
  formData.append('name', form.value.form.name)
  formData.append('email', form.value.form.email)
  formData.append('password', form.value.form.password)
  formData.append('passwordConfirm', form.value.form.passwordConfirm)
  if (form.value.form.photo_file != null) {
    formData.append('photo_file', form.value.form.photo_file)
  }

  form.value.errors = []
  form.value.isLoading = true
  const res = await apiFetch('POST', '/registration', formData)
  form.value.isLoading = false
  if (res.errors) {
    form.value.errors = res.errors
    return
  }
  toast.success('Успешная регистрация');
  router.push({ name: 'login' })
}
</script>

<template>
  <form class="form" @submit.prevent="registration">
    <h2>Регистрация</h2>
    <span class="secondary">Начните пользоваться Contrast прямо сейчас.</span>
    <BaseInput v-model="form.form.name" label="Имя" placeholder="Имя" :error="form.errors?.name" />
    <BaseInput
      v-model="form.form.email"
      label="Email"
      placeholder="example@example.com"
      :error="form.errors?.email"
    />
    <BaseInput
      v-model="form.form.password"
      label="Пароль"
      placeholder="Введите ваш пароль"
      :error="form.errors?.password"
    />
    <BaseInput
      v-model="form.form.passwordConfirm"
      label="Повтор пароля"
      placeholder="Повторите пароль"
      :error="form.errors?.passwordconfirm"
    />
    <BaseFileUpload
      v-model="form.form.photo_file"
      label="Аватар"
      accept="image/*"
      :error="form.errors?.photo"
      @photo-deleted="
        () => {
          if (form.errors.photo != null) {
            form.errors.photo = null
          }
        }
      "
    >
      <span>Нажмите</span>
      <span>или</span>
      <span>перетащите файл сюда</span>
    </BaseFileUpload>
    <div class="form-buttons">
      <button class="button" type="submit" :disabled="form.isLoading">
        <template v-if="!form.isLoading">
          Войти
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
      <RouterLink :to="{ name: 'login' }" class="button-secondary">
        У меня уже есть аккаунт
      </RouterLink>
    </div>
  </form>
</template>

<style scoped></style>
