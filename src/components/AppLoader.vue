<template>
  <div
    v-if="visible"
    class="app-loader"
    :class="{
      'overlay': overlay,
      'inline': !overlay,
      [size]: true,
      [theme]: true
    }"
    :style="customColor ? { '--loader-color': customColor } : {}"
  >
    <div class="loader-content">
      <!-- Анимация в зависимости от типа -->
      <div v-if="type === 'spinner'" class="spinner">
        <div class="circle"></div>
      </div>

      <div v-else-if="type === 'dots'" class="dots">
        <span></span><span></span><span></span>
      </div>

      <div v-else-if="type === 'wave'" class="wave">
        <span></span><span></span><span></span><span></span><span></span>
      </div>

      <div v-else-if="type === 'note'" class="note">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
        </svg>
      </div>

      <p v-if="text" class="loader-text">{{ text }}</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  visible: { type: Boolean, default: false },
  overlay: { type: Boolean, default: false },   // на весь экран
  type: { type: String, default: 'spinner' },   // spinner, dots, wave, note
  size: { type: String, default: 'md' },        // sm, md, lg
  text: { type: String, default: '' },
  customColor: { type: String, default: '' },   // например, '#1db954'
  theme: { type: String, default: 'dark' }      // dark, light
});
</script>

<style scoped>
/* Базовые стили */
.app-loader {
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.app-loader.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}

.app-loader.inline {
  position: relative;
}

.loader-content {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.loader-text {
  font-size: 0.85rem;
  color: var(--loader-color, #ffffff);
  font-weight: 500;
}

/* ========== SPINNER ========== */
.spinner .circle {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(29, 185, 84, 0.2);
  border-top-color: var(--loader-color, #ffffff);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ========== DOTS ========== */
.dots {
  display: flex;
  gap: 8px;
}
.dots span {
  width: 10px;
  height: 10px;
  background: var(--loader-color, #ffffff);
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out both;
}
.dots span:nth-child(1) { animation-delay: -0.32s; }
.dots span:nth-child(2) { animation-delay: -0.16s; }
@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

/* ========== WAVE (музыкальная волна) ========== */
.wave {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 30px;
}
.wave span {
  width: 4px;
  background: var(--loader-color, #ffffff);
  border-radius: 2px;
  animation: wave 1s ease-in-out infinite;
}
.wave span:nth-child(1) { height: 12px; animation-delay: 0s; }
.wave span:nth-child(2) { height: 20px; animation-delay: 0.1s; }
.wave span:nth-child(3) { height: 28px; animation-delay: 0.2s; }
.wave span:nth-child(4) { height: 20px; animation-delay: 0.3s; }
.wave span:nth-child(5) { height: 12px; animation-delay: 0.4s; }
@keyframes wave {
  0%, 100% { transform: scaleY(0.6); opacity: 0.6; }
  50% { transform: scaleY(1.2); opacity: 1; }
}

/* ========== NOTE (вращающаяся нота) ========== */
.note svg {
  width: 32px;
  height: 32px;
  color: var(--loader-color, #ffffff);
  animation: rotateNote 1.2s ease-in-out infinite;
}
@keyframes rotateNote {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(15deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1); }
}

/* ========== РАЗМЕРЫ ========== */
.sm .spinner .circle { width: 24px; height: 24px; border-width: 2px; }
.sm .dots span { width: 6px; height: 6px; }
.sm .wave span { width: 2px; }
.sm .note svg { width: 20px; height: 20px; }
.sm .loader-text { font-size: 0.7rem; }

.lg .spinner .circle { width: 56px; height: 56px; border-width: 4px; }
.lg .dots span { width: 14px; height: 14px; }
.lg .wave span { width: 6px; }
.lg .note svg { width: 44px; height: 44px; }

/* ========== СВЕТЛАЯ ТЕМА ========== */
.app-loader.light.overlay {
  background: rgba(255, 255, 255, 0.85);
}
.light .loader-text {
  color: var(--loader-color, #ffffff);
}
.light .spinner .circle {
  border-color: rgba(0, 0, 0, 0.1);
  border-top-color: var(--loader-color, #ffffff);
}
.light .dots span,
.light .wave span,
.light .note svg {
  color: var(--loader-color, #ffffff);
}
</style>