export function showMessage(toast, message) {
  toast.add({ severity: 'contrast', summary: 'Уведомление', detail: message, life: 3000 })
}
