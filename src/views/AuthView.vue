<script setup>
import { inject, nextTick, ref } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import apiFetch from '@/helpers/apiFetch.js'
import { useRouter } from 'vue-router'
import AppLoader from '@/components/AppLoader.vue'
const router = useRouter()
const form = ref({
  form: {
    email: '',
    password: '',
  },
  errors: [],
  isLoading: false,
})

const setToken = inject('setToken')

const login = async () => {
  if (form.value.isLoading) return
  form.value.errors = []
  form.value.isLoading = true
  const res = await apiFetch('POST', '/login', form.value.form)
  form.value.isLoading = false
  if (res.errors) {
    form.value.errors = res.errors
    return
  }
  if (res.accessToken) {
    setToken(res.accessToken)
    router.push({ name: 'home' })
    return
  }
  if (res.code === 401){
    form.value.errors['email'] = res?.message
    form.value.errors['password'] = res?.message
    return
  }
  await nextTick();
  router.push({ name: 'home' })
}
</script>

<template>
  <form class="form" @submit.prevent="login">
    <h2>Вход</h2>
    <span class="secondary"
      >После входа вы сможете прослушивать, лайкать, добавлять свои треки.</span
    >
    <BaseInput
      v-model="form.form.email"
      label="Email"
      placeholder="example@example.com"
      :error="form.errors?.email"
    />
    <BaseInput
      v-model="form.form.password"
      label="Пароль"
      type="password"
      placeholder="********"
      :error="form.errors?.password"
    />
    <div class="form-buttons">
      <button class="button" type="submit" :disabled="form.isLoading">
        <template v-if="!form.isLoading">
          Войти
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
      <RouterLink :to="{ name: 'registration' }" class="button-secondary"
        >У меня нет аккаунта</RouterLink
      >
    </div>
  </form>
</template>

<style scoped></style>
