import { ref } from 'vue';

const toasts = ref([]);
let nextId = 1;

export const toastTypes = {
  success: { icon: '✓', class: 'toast-success' },
  error: { icon: '✕', class: 'toast-error' },
  warning: { icon: '⚠', class: 'toast-warning' },
  info: { icon: 'ℹ', class: 'toast-info' },
};

function add(message, type = 'info', duration = 3000) {
  const id = nextId++;
  const toast = {
    id,
    message,
    type,
    duration,
    icon: toastTypes[type]?.icon || 'ℹ',
    class: toastTypes[type]?.class || 'toast-info',
  };
  toasts.value.push(toast);

  if (duration > 0) {
    setTimeout(() => {
      remove(id);
    }, duration);
  }

  return id;
}

function remove(id) {
  const index = toasts.value.findIndex(t => t.id === id);
  if (index !== -1) {
    toasts.value.splice(index, 1);
  }
}

function clearAll() {
  toasts.value = [];
}

function success(message, duration) {
  return add(message, 'success', duration);
}
function error(message, duration) {
  return add(message, 'error', duration);
}
function warning(message, duration) {
  return add(message, 'warning', duration);
}
function info(message, duration) {
  return add(message, 'info', duration);
}

export function useToast() {
  return {
    toasts,
    add,
    remove,
    clearAll,
    success,
    error,
    warning,
    info,
  };
}