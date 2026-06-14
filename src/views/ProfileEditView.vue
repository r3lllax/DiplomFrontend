<script setup>

import { onMounted, ref,inject } from 'vue'
import apiFetch from '@/helpers/apiFetch.js'
import config from '@/config.json'
import BaseInput from '@/components/BaseInput.vue'
import BaseFileUpload from '@/components/BaseFileUpload.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/hooks/useToast.js'
import AppLoader from '@/components/AppLoader.vue'
const router = useRouter()
const payload = inject('payload')
const form = ref({
  user:{
    name:'',
    email:'',
    photo:null,
    is_private:false
  },
  deletePhoto:false,
  originalUser:null,
  errors:{},
  isLoading:false
})
const UserInfoIsLoading = ref(false)
const toast = useToast()
const loadUserInfo = async ()=>{
  UserInfoIsLoading.value = true
  const res = await apiFetch("GET",`/users/${payload.value.userID}`)
  UserInfoIsLoading.value = false
  if (res.ok) {
    form.value.user = res
    form.value.originalUser = JSON.parse(JSON.stringify(res))
  }
}


const edit = async () => {
  if (form.value.isLoading) return
  form.value.errors = {}

  form.value.isLoading = true
  const formData = new FormData()
  if (form.value.originalUser.name !== form.value.user.name) {
    formData.append('name', form.value.user.name)
  }
  if (form.value.originalUser.email !== form.value.user.email)
  {
    formData.append('email', form.value.user.email)
  }
  if (form.value.user.photo) {
    formData.append('photo', form.value.user.photo)
  }
  if (form.value.deletePhoto) {
    formData.append('deletePhoto', form.value.deletePhoto)
  }

  const res = await apiFetch("PATCH",`/users/${payload.value.userID}`,formData)

  if (res?.errors){
    form.value.errors = res.errors
    return
  }

  if (form.value.originalUser.is_private !==  form.value.user.is_private) {
    const res = await apiFetch("PATCH",`/users/set-private?status=${form.value.user.is_private}`)
  }
  toast.success('Профиль успешно изменен.')
  router.push({name: 'profile'})
}


const logoutAll = async ()=>{
  const res = await apiFetch("GET",'/logout-all')
  router.push({ name: 'login' })
}

const deleteAccount = async ()=>{
  const res = await apiFetch("DELETE",'/users')
  router.push({ name: 'login' })
}
onMounted(()=>{
  loadUserInfo();
})

</script>

<template>
  <AppLoader :visible="UserInfoIsLoading" overlay type="wave" text="Загрузка..." />

  <form v-if="!UserInfoIsLoading" class="form" @submit.prevent="edit">
    <h2>Редактирование профиля</h2>
    <span class="secondary"
      >Обновите свои данные. Поля, которые вы не хотите менять, можно оставить пустыми.</span
    >

    <div class="form-field">
      <span>Текущий аватар</span>
      <img
        :src="
          form.user.photo_file
              ? config.storageHost + form.user.photo_file
              : config.storageHost + '/photos/no_pfp.jpg'
        "
        alt="Аватар"
        class="avatar"
        style="align-self: start"
      />
    </div>

    <BaseInput
      v-model="form.user.name"
      label="Имя"
      placeholder=""
      :error="form.errors?.name"
    />

    <BaseInput
      v-model="form.user.email"
      label="Email"
      placeholder="example@example.com"
      :error="form.errors?.email"
    />
    <BaseFileUpload
      v-model="form.user.photo"
      label="Новый аватар"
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

    <BaseCheckbox
      v-if="form.user.photo_file?.length > 0"
      v-model="form.deletePhoto"
      label-right="Удалить текущий аватар"
    />

    <BaseCheckbox
      v-model="form.user.is_private"
      label-left="Сделать профиль приватным"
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

  <form class="form" style="border: 1px solid var(--like)">
    <h2 style="color: var(--like)">Опасная зона</h2>
    <span class="secondary">Эти действия необратимы. Будьте внимательны.</span>
    <div class="form-buttons">
      <button @click.prevent="logoutAll" class="button-secondary" :disabled="form.isLoading">
        <template v-if="!form.isLoading">
          Выйти со всех устройств
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
      <button class="button-danger" type="button" :disabled="form.isLoading" @click.prevent="deleteAccount">
        <template v-if="!form.isLoading">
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
          Удалить аккаунт
        </template>
        <AppLoader :visible="form.isLoading" size="sm" type="wave" />
      </button>
    </div>
  </form>
</template>

<style scoped></style>
