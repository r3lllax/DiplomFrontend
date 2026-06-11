<template>
  <div class="song-skeleton">
    <div
      v-for="(line, index) in skeletonLines"
      :key="index"
      class="skeleton-line"
      :style="{ width: line.width }"
    ></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  linesCount: { type: Number, default: 8 },
  minWidth: { type: Number, default: 40 },
  maxWidth: { type: Number, default: 95 }
})

const skeletonLines = computed(() => {
  const lines = []
  for (let i = 0; i < props.linesCount; i++) {
    const width = Math.floor(Math.random() * (props.maxWidth - props.minWidth + 1) + props.minWidth)
    lines.push({ width: `${width}%` })
  }
  return lines
})
</script>

<style scoped>
.song-skeleton {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background: #D6D6D6;
  border-radius: 12px;
}

.skeleton-line {
  height: 20px;
  border-radius: 8px;
  /* Ключевые моменты */
  background: linear-gradient(90deg, #e0e4e8 25%, #ffffff 50%, #e0e4e8 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite ease-in-out;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>