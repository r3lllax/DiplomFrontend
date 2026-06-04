<script setup>

</script>

<template>
  <section class="home-hero">
    <h1 class="Greeting">Добро пожаловать в <span>Contrast</span></h1>
    <p>Слушайте, лайкайте и собирайте свои плейлисты. Загружайте собственные треки и делитесь ими с другими.</p>
    <div class="hero-actions">
      <a href="songs.html" class="button">
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
        Слушать
      </a>
      <a href="song-create.html" class="button-secondary">
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        Загрузить трек
      </a>
    </div>
  </section>

  <section class="quick-links">
    <a href="liked-songs.html" class="quick-link">
                <span class="ico-wrap">
                    <svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"/></svg>
                </span>
      Любимое
    </a>
    <a href="playlists.html" class="quick-link">
                <span class="ico-wrap">
                    <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h10"/><circle cx="18" cy="16" r="3"/></svg>
                </span>
      Плейлисты
    </a>
    <a href="my-tracks.html" class="quick-link">
                <span class="ico-wrap">
                    <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                </span>
      Мои треки
    </a>
    <a href="statistics.html" class="quick-link">
                <span class="ico-wrap">
                    <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>
                </span>
      Статистика
    </a>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Популярные треки</h2>
      <a href="songs.html" class="link-more">Все треки →</a>
    </div>
    <div class="card-grid">
      <a href="song.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/cherry/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Cherry Waves</span>
        <span class="card-sub">Deftones</span>
      </a>
      <a href="song.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/rory/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Rory in early 20s</span>
        <span class="card-sub">Ai Wade Sitty</span>
      </a>
      <a href="song.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/sigma/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Midnight Drive</span>
        <span class="card-sub">Lumen</span>
      </a>
      <a href="song.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/echoes/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Echoes</span>
        <span class="card-sub">Pink Floyd</span>
      </a>
      <a href="song.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/grey/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Grey Skies</span>
        <span class="card-sub">Anomalia</span>
      </a>
      <a href="song.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/contrast/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Contrast Theme</span>
        <span class="card-sub">Various</span>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Подборки плейлистов</h2>
      <a href="playlists.html" class="link-more">Все плейлисты →</a>
    </div>
    <div class="card-grid">
      <a href="playlist.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/sigmas/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Плейлист для сигм))</span>
        <span class="card-sub">14 треков</span>
      </a>
      <a href="playlist.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/chill/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Lo-fi Evening</span>
        <span class="card-sub">23 трека</span>
      </a>
      <a href="playlist.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/workout/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Workout Heavy</span>
        <span class="card-sub">18 треков</span>
      </a>
      <a href="playlist.html" class="card">
                    <span class="cover">
                        <img src="https://picsum.photos/seed/road/400" alt="">
                        <span class="play-overlay">
                            <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </span>
                    </span>
        <span class="card-title">Road Trip</span>
        <span class="card-sub">31 трек</span>
      </a>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Недавно прослушанные</h2>
      <a href="statistics.html" class="link-more">Статистика →</a>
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
          <img src="https://picsum.photos/seed/cherry/100" alt="">
          <div class="track-meta">
            <span class="track-name">Cherry Waves</span>
            <span class="track-author">Deftones</span>
          </div>
        </div>
        <span class="track-author-col">Deftones</span>
        <span class="listens">128</span>
        <span class="duration">4:32</span>
      </div>
      <div class="track-row">
        <span class="num">2</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/rory/100" alt="">
          <div class="track-meta">
            <span class="track-name">Rory in early 20s</span>
            <span class="track-author">Ai Wade Sitty</span>
          </div>
        </div>
        <span class="track-author-col">Ai Wade Sitty</span>
        <span class="listens">87</span>
        <span class="duration">3:12</span>
      </div>
      <div class="track-row">
        <span class="num">3</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/grey/100" alt="">
          <div class="track-meta">
            <span class="track-name">Grey Skies</span>
            <span class="track-author">Anomalia</span>
          </div>
        </div>
        <span class="track-author-col">Anomalia</span>
        <span class="listens">42</span>
        <span class="duration">5:08</span>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>