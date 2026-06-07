<template>
  <Modal v-model="visible" :title="title" size="sm">
    <template #body>
      <p class="confirm-message">{{ message }}</p>
    </template>
    <template #footer>
      <button class="btn-cancel" @click="cancel">{{ cancelText }}</button>
      <button class="btn-confirm" :class="confirmVariant" @click="confirm">
        {{ confirmText }}
      </button>
    </template>
  </Modal>
</template>

<script setup>
import { ref, watch } from 'vue';
import Modal from './Modal.vue';

const props = defineProps({
  modelValue: Boolean,
  title: { type: String, default: 'Подтверждение' },
  message: { type: String, required: true },
  confirmText: { type: String, default: 'Да' },
  cancelText: { type: String, default: 'Отмена' },
  confirmVariant: { type: String, default: 'primary' } // 'primary', 'danger'
});

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel']);

const visible = ref(props.modelValue);

watch(visible, (val) => emit('update:modelValue', val));
watch(() => props.modelValue, (val) => (visible.value = val));

const confirm = () => {
  visible.value = false;
  emit('confirm');
};

const cancel = () => {
  visible.value = false;
  emit('cancel');
};
</script>

<style scoped>
.confirm-message {
  font-size: 1rem;
  color: #374151;
  margin: 0;
  text-align: center;
  line-height: 1.5;
}

.btn-cancel,
.btn-confirm {
  padding: 8px 20px;
  border-radius: 40px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  font-size: 0.9rem;
}

.btn-cancel {
  background: #f1f5f9;
  color: #1e293b;
}
.btn-cancel:hover {
  background: #e2e8f0;
}

.btn-confirm {
  background: #1db954;
  color: white;
}
.btn-confirm:hover {
  background: #1aa34a;
  transform: scale(1.02);
}

.btn-confirm.danger {
  background: #ef4444;
}
.btn-confirm.danger:hover {
  background: #dc2626;
}
</style>