<script setup>

</script>

<template>
  <form class="form" action="index.html">
    <h2>Вход</h2>
    <span class="secondary">После входа вы сможете прослушивать, лайкать, добавлять свои треки.</span>
    <div class="form-field">
      <label for="email">Email</label>
      <input name="email" id="email" type="email" class="input" placeholder="example@gmail.com" />
    </div>
    <div class="form-field">
      <label for="password">Пароль</label>
      <input name="password" id="password" type="password" class="input" placeholder="Введите ваш пароль" />
    </div>
    <div class="form-buttons">
      <button class="button" type="submit">Войти</button>
      <a href="registration.html" class="button-secondary">У меня нет аккаунта</a>
    </div>
  </form>
</template>

<style scoped>

</style>