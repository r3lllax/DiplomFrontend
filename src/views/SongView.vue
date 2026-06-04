<script setup></script>

<template>
  <section class="entity-hero">
    <div class="entity-cover">
      <img src="https://picsum.photos/seed/cherry/600" alt="Обложка трека" />
    </div>
    <div class="entity-meta">
      <span class="type">Трек</span>
      <h1 class="title">Cherry Waves</h1>
      <div class="meta-row">
        <span>Автор: <strong>Deftones</strong></span>
        <span>·</span>
        <span>4:32</span>
        <span>·</span>
        <span>12 384 прослушиваний</span>
      </div>
      <div class="entity-actions">
        <button type="button" class="button">
          <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          Слушать
        </button>
        <button type="button" class="button-secondary">
          <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"
            />
          </svg>
          Лайкнуть
        </button>
        <button type="button" class="button-secondary">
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
          В плейлист
        </button>
        <RouterLink :to="{name:'songEdit',params:{id:0}}" class="button-secondary">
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
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Похожие треки</h2>
      <RouterLink :to="{name:'songs'}" class="link-more">Все треки →</RouterLink>
    </div>
    <div class="card-grid">
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/rory/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Rory in early 20s</span>
        <span class="card-sub">Ai Wade Sitty</span>
      </a>
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/midnight/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Midnight Drive</span>
        <span class="card-sub">Lumen</span>
      </a>
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/grey/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Grey Skies</span>
        <span class="card-sub">Anomalia</span>
      </a>
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/echoes/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Echoes</span>
        <span class="card-sub">Pink Floyd</span>
      </a>
    </div>
  </section>
</template>

<style scoped></style>
