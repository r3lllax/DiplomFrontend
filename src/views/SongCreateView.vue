<script setup></script>

<template>
  <form class="form">
    <h2>Загрузка трека</h2>
    <span class="secondary">Заполните информацию о треке и выберите аудиофайл с обложкой.</span>

    <div class="form-field">
      <label for="name">Название</label>
      <input name="name" id="name" type="text" class="input" placeholder="Cherry Waves" />
    </div>
    <div class="form-field">
      <label for="author">Автор</label>
      <input name="author" id="author" type="text" class="input" placeholder="Deftones" />
    </div>

    <div class="form-field">
      <span>Обложка</span>
      <input name="volume" id="volume" type="file" accept="image/*" />
      <label for="volume" class="dropzone">
        <span>Выбрать изображение</span>
        <span>или</span>
        <span>перетащите файл сюда</span>
      </label>
    </div>

    <div class="form-field">
      <span>Аудиофайл</span>
      <input name="audio" id="audio" type="file" accept="audio/*" />
      <label for="audio" class="dropzone">
        <span>Выбрать .mp3 / .wav</span>
        <span>или</span>
        <span>перетащите файл сюда</span>
      </label>
    </div>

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
      <RouterLink :to="{name:'songs'}" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>
</template>

<style scoped></style>
