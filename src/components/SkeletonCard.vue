<template>
  <div class="skeleton-card">
    <div class="skeleton-cover"></div>
    <div class="skeleton-info">
      <div class="skeleton-title"></div>
      <div class="skeleton-artist"></div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  background: #cbcbcb;
  border-radius: 12px;
  overflow: hidden;
  animation: pulse 1.5s infinite;
}
.skeleton-cover {
  width: 100%;
  aspect-ratio: 1;
  background: #cbcbcb;
}
.skeleton-info {
  padding: 12px;
}
.skeleton-title,
.skeleton-artist {
  height: 16px;
  background: #C4C4C4;
  border-radius: 4px;
  margin-bottom: 8px;
}
.skeleton-title {
  width: 70%;
}
.skeleton-artist {
  width: 50%;
}
@keyframes pulse {
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
}
</style>