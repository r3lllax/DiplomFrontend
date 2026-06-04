<script setup></script>

<template>
  <section class="entity-hero">
    <div class="entity-cover">
      <img src="https://picsum.photos/seed/sigmas/600" alt="Обложка плейлиста" />
    </div>
    <div class="entity-meta">
      <span class="type">Плейлист · <span class="badge private">приватный</span></span>
      <h1 class="title">Плейлист №1</h1>
      <p class="description">Собрано для тех, кто понимает.</p>
      <div class="meta-row">
        <RouterLink :to="{name:'profile'}" class="row" style="text-decoration: none; color: inherit; gap: 8px">
          <img
            src="https://picsum.photos/seed/avatar/100"
            alt=""
            class="avatar sm"
            style="width: 28px; height: 28px"
          />
          <span>r3lllax</span>
        </RouterLink>
        <span>·</span>
        <span>14 треков</span>
        <span>·</span>
        <span>52 мин</span>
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
        <RouterLink :to="{name:'playlistEdit',params:{id:0}}" class="button-secondary">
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
          <img src="https://picsum.photos/seed/cherry/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Cherry Waves</a
            >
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
          <img src="https://picsum.photos/seed/grey/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Grey Skies</a
            >
            <span class="track-author">Anomalia</span>
          </div>
        </div>
        <span class="track-author-col">Anomalia</span>
        <span class="listens">3 218</span>
        <span class="duration">5:08</span>
      </div>
      <div class="track-row">
        <span class="num">3</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/midnight/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Midnight Drive</a
            >
            <span class="track-author">Lumen</span>
          </div>
        </div>
        <span class="track-author-col">Lumen</span>
        <span class="listens">5 433</span>
        <span class="duration">3:47</span>
      </div>
      <div class="track-row">
        <span class="num">4</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/rory/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Rory in early 20s</a
            >
            <span class="track-author">Ai Wade Sitty</span>
          </div>
        </div>
        <span class="track-author-col">Ai Wade Sitty</span>
        <span class="listens">8 712</span>
        <span class="duration">3:12</span>
      </div>
      <div class="track-row">
        <span class="num">5</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/aurora/100" alt="" />
          <div class="track-meta">
            <a href="song.html" class="track-name" style="text-decoration: none; color: inherit"
              >Aurora</a
            >
            <span class="track-author">Sigur Rós</span>
          </div>
        </div>
        <span class="track-author-col">Sigur Rós</span>
        <span class="listens">7 119</span>
        <span class="duration">6:51</span>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
