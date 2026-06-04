<script setup></script>

<template>
  <section class="section">
    <div class="section-header">
      <h2>Ваша статистика</h2>
      <span class="muted">Обновлено только что</span>
    </div>
    <div class="stat-grid">
      <div class="stat-card">
        <span class="label">Всего прослушиваний</span>
        <span class="value">1 247</span>
      </div>
      <div class="stat-card">
        <span class="label">Общее время</span>
        <span class="value">82ч 14м</span>
      </div>
      <div class="stat-card">
        <span class="label">Поставлено лайков</span>
        <span class="value">94</span>
      </div>
      <div class="stat-card">
        <span class="label">Лайков на моих треках</span>
        <span class="value">256</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Что вы слушали</h2>
      <RouterLink :to="{name:'favorites'}" class="link-more">Любимое →</RouterLink>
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
          <img src="https://picsum.photos/seed/cherry/100" alt="" />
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
          <img src="https://picsum.photos/seed/echoes/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Echoes</span>
            <span class="track-author">Pink Floyd</span>
          </div>
        </div>
        <span class="track-author-col">Pink Floyd</span>
        <span class="listens">96</span>
        <span class="duration">23:31</span>
      </div>
      <div class="track-row">
        <span class="num">3</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/rory/100" alt="" />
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
        <span class="num">4</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/midnight/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Midnight Drive</span>
            <span class="track-author">Lumen</span>
          </div>
        </div>
        <span class="track-author-col">Lumen</span>
        <span class="listens">71</span>
        <span class="duration">3:47</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-header">
      <h2>Слушают ваши треки</h2>
      <RouterLink :to="{name:'myTracks'}" class="link-more">Все мои треки →</RouterLink>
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
      <div class="track-row">
        <span class="num">3</span>
        <div class="track-info">
          <img src="https://picsum.photos/seed/myt3/100" alt="" />
          <div class="track-meta">
            <span class="track-name">Garage Session</span>
            <span class="track-author">r3lllax</span>
          </div>
        </div>
        <span class="track-author-col">r3lllax</span>
        <span class="listens">84</span>
        <span class="duration">4:02</span>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
