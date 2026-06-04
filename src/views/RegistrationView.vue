<script setup>

</script>

<template>
  <form action="login.html" class="form">
    <h2>Регистрация</h2>
    <span class="secondary">Начните пользоваться Contrast прямо сейчас.</span>
    <div class="form-field">
      <label for="name">Имя</label>
      <input name="name" id="name" type="text" class="input" placeholder="Александр" />
    </div>
    <div class="form-field">
      <label for="email">Email</label>
      <input name="email" id="email" type="email" class="input" placeholder="example@gmail.com" />
    </div>
    <div class="form-field">
      <label for="password">Пароль</label>
      <input name="password" id="password" type="password" class="input" placeholder="Введите ваш пароль" />
    </div>
    <div class="form-field">
      <label for="passwordConfirm">Повтор пароля</label>
      <input name="passwordConfirm" id="passwordConfirm" type="password" class="input" placeholder="Повторите пароль" />
    </div>
    <div class="form-field">
      <span>Аватар</span>
      <input name="photo" id="photo" type="file" />
      <label for="photo" class="dropzone">
        <span>Нажмите</span>
        <span>или</span>
        <span>перетащите файл сюда</span>
      </label>
    </div>
    <div class="form-buttons">
      <button class="button" type="submit">Зарегистрироваться</button>
      <a href="login.html" class="button-secondary">У меня уже есть аккаунт</a>
    </div>
  </form>

</template>

<style scoped>

</style>