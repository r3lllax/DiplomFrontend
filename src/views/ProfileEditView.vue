<script setup></script>

<template>
  <form class="form">
    <h2>Редактирование профиля</h2>
    <span class="secondary"
      >Обновите свои данные. Поля, которые вы не хотите менять, можно оставить пустыми.</span
    >

    <div class="form-field">
      <span>Текущий аватар</span>
      <img
        src="https://picsum.photos/seed/avatar/300"
        alt="Аватар"
        class="avatar"
        style="align-self: start"
      />
    </div>

    <div class="form-field">
      <label for="name">Имя</label>
      <input name="name" id="name" type="text" class="input" value="r3lllax" />
    </div>
    <div class="form-field">
      <label for="email">Email</label>
      <input
        name="email"
        id="email"
        type="email"
        class="input"
        value="turkevicaleksandr2@gmail.com"
      />
    </div>
    <div class="form-field">
      <span>Новый аватар</span>
      <input name="photo" id="photo" type="file" />
      <label for="photo" class="dropzone">
        <span>Выбрать файл</span>
        <span>или</span>
        <span>перетащите изображение сюда</span>
      </label>
    </div>

    <div class="form-field">
      <label class="row" style="cursor: pointer">
        <input type="checkbox" name="deletePhoto" style="width: 18px; height: 18px" />
        <span>Удалить текущий аватар</span>
      </label>
    </div>

    <div class="form-field">
      <label class="row space-between" style="cursor: pointer">
        <span>Сделать профиль приватным</span>
        <input type="checkbox" name="is_private" style="width: 18px; height: 18px" />
      </label>
      <span class="secondary"
        >В приватном режиме ваши плейлисты и статистика не видны другим пользователям.</span
      >
    </div>

    <div class="form-buttons">
      <button class="button" type="submit">Сохранить</button>
      <RouterLink :to="{name:'profile'}" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>

  <form class="form" style="border: 1px solid var(--like)">
    <h2 style="color: var(--like)">Опасная зона</h2>
    <span class="secondary">Эти действия необратимы. Будьте внимательны.</span>
    <div class="form-buttons">
      <a href="login.html" class="button-secondary">Выйти со всех устройств</a>
      <button type="button" class="button-danger">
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
      </button>
    </div>
  </form>
</template>

<style scoped></style>
