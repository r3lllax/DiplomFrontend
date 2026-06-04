<script setup>

</script>

<template>
  <section class="entity-hero">
    <div class="entity-cover" style="background: linear-gradient(135deg, #2b2b2b, var(--like));">
      <div style="display:flex; align-items:center; justify-content:center; width:100%; height:100%; color:#fff;">
        <svg viewBox="0 0 24 24" fill="currentColor" style="width:80px; height:80px;"><path d="M12 21s-7-4.35-9.5-9C.5 7.5 3 4 6.5 4 8.5 4 10.5 5 12 7c1.5-2 3.5-3 5.5-3C21 4 23.5 7.5 21.5 12 19 16.65 12 21 12 21z"/></svg>
      </div>
    </div>
    <div class="entity-meta">
      <span class="type">Коллекция</span>
      <h1 class="title">Любимые треки</h1>
      <p class="description">Всё, что вы лайкнули, в одном месте.</p>
      <div class="meta-row">
        <span>94 трека</span>
        <span>·</span>
        <span>5ч 42м</span>
      </div>
      <div class="entity-actions">
        <button type="button" class="button">
          <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          Слушать
        </button>
        <button type="button" class="button-secondary">
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20l17-17"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>
          Перемешать
        </button>
      </div>
    </div>
  </section>

  <section class="section">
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
            <a href="song.html" class="track-name" style="text-decoration:none; color:inherit;">Cherry Waves</a>
            <span class="track-author">Deftones</span>
          </div>
        </div>
        <span class="track-author-col">Deftones</span>
        <span class="listens">12 384</span>
        <span class="duration">4:32</span>
      </div>
      <div class="track-row">
        <span class="num">2</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/echoes/100" alt="">
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration:none; color:inherit;">Echoes</a>
            <span class="track-author">Pink Floyd</span>
          </div>
        </div>
        <span class="track-author-col">Pink Floyd</span>
        <span class="listens">98 244</span>
        <span class="duration">23:31</span>
      </div>
      <div class="track-row">
        <span class="num">3</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/aurora/100" alt="">
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration:none; color:inherit;">Aurora</a>
            <span class="track-author">Sigur Rós</span>
          </div>
        </div>
        <span class="track-author-col">Sigur Rós</span>
        <span class="listens">7 119</span>
        <span class="duration">6:51</span>
      </div>
      <div class="track-row">
        <span class="num">4</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/midnight/100" alt="">
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration:none; color:inherit;">Midnight Drive</a>
            <span class="track-author">Lumen</span>
          </div>
        </div>
        <span class="track-author-col">Lumen</span>
        <span class="listens">5 433</span>
        <span class="duration">3:47</span>
      </div>
      <div class="track-row">
        <span class="num">5</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/grey/100" alt="">
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration:none; color:inherit;">Grey Skies</a>
            <span class="track-author">Anomalia</span>
          </div>
        </div>
        <span class="track-author-col">Anomalia</span>
        <span class="listens">3 218</span>
        <span class="duration">5:08</span>
      </div>
      <div class="track-row">
        <span class="num">6</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/rory/100" alt="">
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration:none; color:inherit;">Rory in early 20s</a>
            <span class="track-author">Ai Wade Sitty</span>
          </div>
        </div>
        <span class="track-author-col">Ai Wade Sitty</span>
        <span class="listens">8 712</span>
        <span class="duration">3:12</span>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>