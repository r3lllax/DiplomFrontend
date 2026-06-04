<script setup></script>

<template>
  <form class="form">
    <h2>Создание плейлиста</h2>
    <span class="secondary">Дайте плейлисту имя и обложку. Треки можно добавить позже.</span>

    <div class="form-field">
      <label for="title">Название</label>
      <input name="title" id="title" type="text" class="input" placeholder="Плейлист для сигм))" />
    </div>

    <div class="form-field">
      <label for="description">Описание</label>
      <textarea
        name="description"
        id="description"
        class="textarea"
        placeholder="onlysigmas"
      ></textarea>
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
      <label class="row space-between" style="cursor: pointer">
        <span>Приватный плейлист</span>
        <input type="checkbox" name="is_private" style="width: 18px; height: 18px" />
      </label>
      <span class="secondary">Приватные плейлисты видны только вам.</span>
    </div>

    <div class="form-buttons">
      <button class="button" type="submit">Сохранить</button>
      <RouterLink :to="{name:'playlists'}" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>

  <form class="form" style="border: 1px solid var(--like)">
    <h2 style="color: var(--like)">Удалить плейлист</h2>
    <span class="secondary">Действие нельзя отменить. Сами треки останутся в каталоге.</span>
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
        Удалить плейлист
      </button>
      <RouterLink :to="{name:'playlists'}" class="button-secondary">Отмена</RouterLink>
    </div>
  </form>

  <section class="section">
    <div class="section-header">
      <h2>Добавить треки</h2>
      <span class="muted">Из каталога</span>
    </div>
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-author">Автор</span>
        <span class="col-listens">Прослушиваний</span>
        <span class="duration">Действие</span>
      </div>
      <div class="track-row">
        <span class="num">1</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/cherry/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Cherry Waves</span>
            <span class="track-author">Deftones</span>
          </div>
        </div>
        <span class="track-author-col">Deftones</span>
        <span class="listens">12 384</span>
        <span class="row-actions">
          <button type="button" class="row-btn" aria-label="Добавить">
            <svg
              class="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </span>
      </div>
      <div class="track-row">
        <span class="num">2</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/midnight/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Midnight Drive</span>
            <span class="track-author">Lumen</span>
          </div>
        </div>
        <span class="track-author-col">Lumen</span>
        <span class="listens">5 433</span>
        <span class="row-actions">
          <button type="button" class="row-btn" aria-label="Добавить">
            <svg
              class="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </span>
      </div>
      <div class="track-row">
        <span class="num">3</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/grey/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Grey Skies</span>
            <span class="track-author">Anomalia</span>
          </div>
        </div>
        <span class="track-author-col">Anomalia</span>
        <span class="listens">3 218</span>
        <span class="row-actions">
          <button type="button" class="row-btn" aria-label="Удалить">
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
            </svg>
          </button>
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
