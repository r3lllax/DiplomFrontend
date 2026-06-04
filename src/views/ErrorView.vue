<script setup></script>

<template>
  <div class="error-hero">
    <!--    <div class="error-icon">-->
    <!--      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">-->
    <!--        <path d="M3 8L12 3L21 8L12 13L3 8Z" />-->
    <!--        <path d="M5 12V18L12 23L19 18V12" />-->
    <!--        <path d="M12 13V23" />-->
    <!--        <circle cx="12" cy="9" r="2" fill="var(&#45;&#45;black)"/>-->
    <!--        <line x1="8" y1="4" x2="8" y2="7" />-->
    <!--        <line x1="16" y1="4" x2="16" y2="7" />-->
    <!--      </svg>-->
    <!--    </div>-->
    <div class="error-code">404</div>
    <h1>Страница утеряна в ритме</h1>
    <p>
      Кажется, этот трек не найден. Возможно, ссылка устарела или страница была удалена. Но у нас
      есть для вас кое-что ещё.
    </p>
    <div class="error-actions">
      <RouterLink :to="{name:'home'}" class="button">
        <svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5v14l11-7z" /></svg>
        На главную
      </RouterLink>
      <RouterLink :to="{name:'songs'}" class="button-secondary">
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 6h16M4 12h10M4 18h10" />
          <circle cx="18" cy="16" r="3" />
        </svg>
        К трекам
      </RouterLink>
    </div>
  </div>

  <!-- блок рекомендаций: популярные треки, чтобы удержать пользователя -->
  <section class="section">
    <div class="section-header">
      <h2>Возможно, вам понравится</h2>
      <a href="songs.html" class="link-more">все треки →</a>
    </div>
    <div class="card-grid">
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/id/107/400/400" alt="обложка" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Lost Frequencies</span>
        <span class="card-sub">Are You With Me</span>
      </a>
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/id/29/400/400" alt="обложка" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Midnight City</span>
        <span class="card-sub">M83</span>
      </a>
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/id/155/400/400" alt="обложка" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">Blinding Lights</span>
        <span class="card-sub">The Weeknd</span>
      </a>
      <a href="song.html" class="card">
        <span class="cover">
          <img src="https://picsum.photos/id/96/400/400" alt="обложка" />
          <span class="play-overlay">
            <svg class="ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span class="card-title">After Dark</span>
        <span class="card-sub">Mr.Kitty</span>
      </a>
    </div>
  </section>
</template>

<style scoped></style>
