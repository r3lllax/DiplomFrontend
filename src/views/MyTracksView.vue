<script setup></script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Мои треки</h2>
      <RouterLink :to="{name:'songCreate'}" class="button">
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
        Загрузить трек
      </RouterLink>
    </div>

    <div class="stat-grid">
      <div class="stat-card">
        <span class="label">Своих треков</span>
        <span class="value">12</span>
      </div>
      <div class="stat-card">
        <span class="label">Всего лайков</span>
        <span class="value">256</span>
      </div>
      <div class="stat-card">
        <span class="label">Прослушиваний</span>
        <span class="value">1 248</span>
      </div>
      <div class="stat-card">
        <span class="label">Доступно публично</span>
        <span class="value">10 / 12</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-author">Лайков</span>
        <span class="col-listens">Прослушиваний</span>
        <span class="duration">Действия</span>
      </div>
      <div class="track-row">
        <span class="num">1</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/myt1/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Demo 1</a
            >
            <span class="track-author">r3lllax</span>
          </div>
        </div>
        <span class="track-author-col">48</span>
        <span class="listens">312</span>
        <span class="row-actions">
          <a href="song-edit.html" class="row-btn" aria-label="Редактировать">
            <svg
              class="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </a>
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
      <div class="track-row">
        <span class="num">2</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/myt2/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Late Night Sketch</a
            >
            <span class="track-author">r3lllax</span>
          </div>
        </div>
        <span class="track-author-col">31</span>
        <span class="listens">198</span>
        <span class="row-actions">
          <a href="song-edit.html" class="row-btn" aria-label="Редактировать">
            <svg
              class="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </a>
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
      <div class="track-row">
        <span class="num">3</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/myt3/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Garage Session</a
            >
            <span class="track-author">r3lllax</span>
          </div>
        </div>
        <span class="track-author-col">12</span>
        <span class="listens">84</span>
        <span class="row-actions">
          <a href="song-edit.html" class="row-btn" aria-label="Редактировать">
            <svg
              class="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </a>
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
      <div class="track-row">
        <span class="num">4</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/myt4/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Drift</a
            >
            <span class="track-author">r3lllax · скрыт</span>
          </div>
        </div>
        <span class="track-author-col">3</span>
        <span class="listens">21</span>
        <span class="row-actions">
          <a href="song-edit.html" class="row-btn" aria-label="Редактировать">
            <svg
              class="ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </a>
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
