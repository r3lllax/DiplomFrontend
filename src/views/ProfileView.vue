<script setup></script>

<template>
  <section class="profile-header">
    <img src="https://picsum.photos/seed/avatar/300" alt="Аватар" class="avatar lg" />
    <div class="profile-info">
      <span class="badge">Открытый профиль</span>
      <span class="name">r3lllax</span>
      <span class="email muted">turkevicaleksandr2@gmail.com</span>
      <span class="muted">На Contrast с марта 2025</span>
    </div>
    <div class="profile-actions">
      <RouterLink :to="{name:'profileEdit'}" class="button">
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
        Редактировать
      </RouterLink>
      <RouterLink :to="{name:'statistics'}" class="button-secondary">
        <svg
          class="ico"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
        Статистика
      </RouterLink>
    </div>
  </section>

  <section class="section">
    <div class="stat-grid">
      <div class="stat-card">
        <span class="label">Прослушиваний</span>
        <span class="value">1 247</span>
      </div>
      <div class="stat-card">
        <span class="label">Время прослушивания</span>
        <span class="value">82ч 14м</span>
      </div>
      <div class="stat-card">
        <span class="label">Лайков</span>
        <span class="value">94</span>
      </div>
      <div class="stat-card">
        <span class="label">Своих треков</span>
        <span class="value">12</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Мои плейлисты</h2>
      <RouterLink :to="{name:'playlistCreate'}" class="link-more">+ Создать</RouterLink>
    </div>
    <div class="card-grid">
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/sigmas/400" alt="" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Плейлист №1</span>
        <span class="card-sub">14 треков · приватный</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/chill/400" alt="" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Lo-fi Evening</span>
        <span class="card-sub">23 трека</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/workout/400" alt="" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Workout Heavy</span>
        <span class="card-sub">18 треков</span>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Мои треки</h2>
      <RouterLink :to="{name:'myTracks'}" class="link-more">Все →</RouterLink>
    </div>
    <div class="track-list">
      <div class="track-list-head">
        <span class="num">#</span>
        <span>Название</span>
        <span class="col-author">Автор</span>
        <span class="col-listens">Прослушиваний</span>
        <span class="duration">Время</span>
      </div>
      <div class="track-row">
        <span class="num">1</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/myt1/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Demo 1</span>
            <span class="track-author">r3lllax</span>
          </div>
        </div>
        <span class="track-author-col">r3lllax</span>
        <span class="listens">312</span>
        <span class="duration">2:48</span>
      </div>
      <div class="track-row">
        <span class="num">2</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/myt2/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Late Night Sketch</span>
            <span class="track-author">r3lllax</span>
          </div>
        </div>
        <span class="track-author-col">r3lllax</span>
        <span class="listens">198</span>
        <span class="duration">3:21</span>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
