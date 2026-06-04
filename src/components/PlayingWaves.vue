<script setup>
const props = defineProps({
  color:{
    type: String,
    default: "white",
  },
  count:{
    type: Number,
    default: 3,
  },
  size:{
    type: String,
    default: '5px',
  },
  gap:{
    type: String,
    default: '5px',
  },
  high:{
    type: String,
    default: '-10px',
  }
})
</script>

<template>
  <div class="wave-dots">
    <div v-for="dot in count" class="dot" :key="dot"></div>
  </div>

</template>

<style scoped>
.wave-dots {
  display: flex;
  gap: v-bind(gap); /* Расстояние между точками */
  align-items: center;
}

.dot {
  width: v-bind(size);
  height: v-bind(size);
  background-color: v-bind(color);
  border-radius: 50%;
  animation: wave 1.2s infinite ease-in-out;
}

/* Задержка для каждой точки, чтобы создать волну */
.dot:nth-child(1) {
  animation-delay: -0.4s;
}

.dot:nth-child(2) {
  animation-delay: -0.2s;
}

.dot:nth-child(3) {
  animation-delay: 0s;
}

/* Ключевые кадры: движение вверх и вниз */
@keyframes wave {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(v-bind(high)); /* Высота прыжка точки */
  }
}
</style>