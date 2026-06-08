<template>
  <div class="form-field">
    <span v-if="label">{{ label }}</span>

    <input
      :id="id"
      type="file"
      :accept="accept"
      :multiple="multiple"
      style="display: none"
      @change="onFileSelect"
      ref="fileInput"
    />

    <label
      :for="id"
      class="dropzone"
      :class="{ 'is-dragover': isDragover, 'has-preview': previewUrl }"
      @dragover.prevent="isDragover = true"
      @dragleave.prevent="isDragover = false"
      @drop.prevent="onDrop"
    >
      <div v-if="previewUrl" class="preview">
        <img :src="previewUrl" alt="Preview" />
        <button type="button" class="remove-btn" @click.prevent="clearFile">✕</button>
      </div>
      <div v-else class="dropzone-content">
        <slot name="default">
          <span>Выбрать файл</span>
          <span>или</span>
          <span>перетащите {{ multiple ? 'файлы' : 'файл' }} сюда</span>
        </slot>
      </div>
    </label>

    <div v-if="error" class="error-message">{{ error }}</div>
    <div v-if="hint" class="hint">{{ hint }}</div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: [File, Array], default: null },
  label: String,
  accept: String,
  multiple: Boolean,
  error: String,
  hint: String,
  id: { type: String, default: () => `file-${Math.random().toString(36).substr(2, 8)}` },
})

const emit = defineEmits(['update:modelValue'])
const fileInput = ref(null)
const isDragover = ref(false)
const previewUrl = ref('')

watch(
  () => props.modelValue,
  (val) => {
    if (val instanceof File) {
      previewUrl.value = URL.createObjectURL(val)
    } else if (Array.isArray(val) && val.length) {
      previewUrl.value = URL.createObjectURL(val[0])
    } else {
      if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
      previewUrl.value = null
    }
  },
  { immediate: true },
)

const onFileSelect = (e) => {
  const files = Array.from(e.target.files)
  emitValue(files)
}

const onDrop = (e) => {
  isDragover.value = false
  const files = Array.from(e.dataTransfer.files)
  emitValue(files)
}

const emitValue = (files) => {
  if (props.multiple) {
    emit('update:modelValue', files)
  } else {
    emit('update:modelValue', files[0] || null)
  }
}

const clearFile = () => {
  emit('update:modelValue', props.multiple ? [] : null)
  emit('photo-deleted', 'true')
  if (fileInput.value) fileInput.value.value = ''
}
</script>
