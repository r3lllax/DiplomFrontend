<script setup>

</script>

<template>
  <header>
    <div class="header-inner">
      <nav class="header-menu">
        <a href="index.html" class="header-menu_link">Главная</a>
        <a href="songs.html" class="header-menu_link">Треки</a>
        <a href="playlists.html" class="header-menu_link">Плейлисты</a>
        <a href="liked-songs.html" class="header-menu_link">Любимое</a>
        <a href="statistics.html" class="header-menu_link">Статистика</a>
        <a href="login.html" class="header-menu_link active">Вход</a>
      </nav>
      <input type="checkbox" name="menu" id="menu" />
      <label for="menu">
                <span class="brand">
                    <img src="@/assets/images/logo.png" alt="Logo" class="logo">
                    <span class="menu-title">Contrast</span>
                </span>
      </label>
    </div>
  </header>
</template>

<style scoped>

</style>