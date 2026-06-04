<script setup>
</script>

<template>
  <form class="form">
    <h2>Редактирование трека</h2>
    <span class="secondary">Изменяйте только нужные поля — остальные останутся без изменений.</span>

    <div class="form-field">
      <span>Текущая обложка</span>
      <img
        src="https://picsum.photos/seed/cherry/600"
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

    <div class="form-field">
      <label for="name">Название</label>
      <input name="name" id="name" type="text" class="input" value="Вишневые волны" />
    </div>
    <div class="form-field">
      <label for="author">Автор</label>
      <input name="author" id="author" type="text" class="input" value="Deftones" />
    </div>

    <div class="form-field">
      <span>Новая обложка</span>
      <input name="volume" id="volume" type="file" accept="image/*" />
      <label for="volume" class="dropzone">
        <span>Заменить</span>
        <span>или</span>
        <span>перетащите изображение сюда</span>
      </label>
    </div>

    <div class="form-field">
      <span>Новый аудиофайл</span>
      <input name="audio" id="audio" type="file" accept="audio/*" />
      <label for="audio" class="dropzone">
        <span>Заменить</span>
        <span>или</span>
        <span>перетащите .mp3 / .wav сюда</span>
      </label>
    </div>

    <div class="form-field">
      <label class="row space-between" style="cursor: pointer">
        <span>Трек доступен другим пользователям</span>
        <input type="checkbox" name="available" checked style="width: 18px; height: 18px" />
      </label>
      <span class="secondary">Снимите галочку, чтобы временно скрыть трек.</span>
    </div>

    <div class="form-buttons">
      <button class="button" type="submit">Сохранить</button>
      <RouterLink :to="{name:'song',params:{id:0}}" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>

  <form class="form" style="border: 1px solid var(--like)">
    <h2 style="color: var(--like)">Удалить трек</h2>
    <span class="secondary"
      >Это действие нельзя отменить. Трек будет удалён из всех плейлистов.</span
    >
    <div class="form-buttons">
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
        Удалить трек
      </button>
      <RouterLink :to="{name:'song',params:{id:0}}" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>
</template>

<style scoped></style>
