<template>
  <Teleport to="body">
    <Transition name="fade" @after-leave="emit('afterClose')">
      <div v-if="modelValue" class="modal-overlay" @click.self="close">
        <div class="modal-container" :class="{ 'modal-sm': size === 'sm', 'modal-lg': size === 'lg' }">
          <div class="modal-header">
            <slot name="header">
              <h3>{{ title }}</h3>
            </slot>
            <button class="modal-close" @click="close" aria-label="Закрыть">&times;</button>
          </div>
          <div class="modal-body">
            <slot name="body">
              <p>{{ content }}</p>
            </slot>
          </div>
          <div v-if="$slots.footer" class="modal-footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  modelValue: Boolean,   // v-model видимости
  title: String,
  content: String,
  size: {
    type: String,
    default: 'md',      // 'sm', 'md', 'lg'
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  }
});

const emit = defineEmits(['update:modelValue', 'afterClose']);
defineOptions({
  inheritAttrs: false
});
const close = () => {
  emit('update:modelValue', false);
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-container {
  background: var(--bg-card, #fff);
  border-radius: 20px;
  max-width: 90vw;
  width: 500px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  animation: slideUp 0.2s ease;
}

.modal-sm { width: 400px; }
.modal-lg { width: 800px; }

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--border-color, #e5e7eb);
  font-weight: 600;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.8rem;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
  transition: color 0.2s;
}
.modal-close:hover {
  color: #111;
}

.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--border-color, #e5e7eb);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

/* Анимации */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.modal-container {
  transition: transform 0.2s ease;
}
.fade-enter-from .modal-container,
.fade-leave-to .modal-container {
  transform: scale(0.95);
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Тёмная тема (по желанию) */
@media (prefers-color-scheme: dark) {
  .modal-container {
    background: #1f2937;
    color: #f3f4f6;
  }
  .modal-header {
    border-bottom-color: #374151;
  }
  .modal-close:hover {
    color: #fff;
  }
}
.modal-container {
  background: #ffffff;
  border-radius: 28px;
  box-shadow: 0 20px 35px -8px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.02);
}

.modal-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #eff3f8;
  font-weight: 600;
  font-size: 1.25rem;
  color: #1e293b;
}

.modal-body {
  padding: 1rem 1.5rem 1.5rem;
}

.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #eff3f8;
  display: flex;
  justify-content: flex-end;
}

.modal-close {
  color: #94a3b8;
  transition: color 0.2s;
}
.modal-close:hover {
  color: #1e293b;
}
</style>