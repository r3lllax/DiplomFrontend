<script setup></script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Мои плейлисты</h2>
      <RouterLink :to="{name:'playlistCreate'}" href="playlist-edit.html" class="button">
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
        Создать плейлист
      </RouterLink>
    </div>
    <div class="card-grid">
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/sigmas/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Плейлист для сигм))</span>
        <span class="card-sub">14 треков · приватный</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/chill/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Lo-fi Evening</span>
        <span class="card-sub">23 трека</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/workout/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Workout Heavy</span>
        <span class="card-sub">18 треков</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/road/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Road Trip</span>
        <span class="card-sub">31 трек</span>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Лайкнутые плейлисты</h2>
      <RouterLink :to="{name:'playlists'}" class="link-more">Все →</RouterLink>
    </div>
    <div class="card-grid">
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/jazz/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Smooth Jazz Café</span>
        <span class="card-sub">от Liana K.</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/retro/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Synthwave 80s</span>
        <span class="card-sub">от Maxx</span>
      </a>
      <a href="playlist.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/seed/rain/400" alt="" />
          <span class="play-overlay"
            ><svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" /></svg
          ></span>
        </span>
        <span class="card-title">Rainy Mood</span>
        <span class="card-sub">от sasha</span>
      </a>
    </div>
  </section>
</template>

<style scoped></style>
