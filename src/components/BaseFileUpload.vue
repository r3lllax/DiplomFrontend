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
      @dragover.prevent="onDragOver"
      @dragleave.prevent="onDragLeave"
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
import { ref, watch } from 'vue';

const props = defineProps({
  modelValue: { type: [File, Array], default: null },
  accept: { type: String, default: '' },
  multiple: { type: Boolean, default: false },
  error: { type: String, default: '' },
  hint: { type: String, default: '' }
});

const emit = defineEmits(['update:modelValue']);

const fileInput = ref(null);
const isDragover = ref(false);
const previewUrl = ref('');

watch(() => props.modelValue, (val) => {
  if (!val) {
    if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
    previewUrl.value = null;
  } else if (val instanceof File && !props.multiple) {
    if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
    previewUrl.value = URL.createObjectURL(val);
  } else if (Array.isArray(val) && val.length && !previewUrl.value) {
    // для множественного выбора показываем первый файл как превью (опционально)
    previewUrl.value = URL.createObjectURL(val[0]);
  }
}, { immediate: true });

function browse() {
  fileInput.value.click();
}

function onFileSelect(e) {
  const files = Array.from(e.target.files);
  handleFiles(files);
}

function onDrop(e) {
  isDragover.value = false;
  const files = Array.from(e.dataTransfer.files);
  handleFiles(files);
}

function onDragOver() {
  isDragover.value = true;
}

function onDragLeave() {
  isDragover.value = false;
}

function handleFiles(files) {
  if (!files.length) return;
  if (props.multiple) {
    const current = Array.isArray(props.modelValue) ? props.modelValue : [];
    emit('update:modelValue', [...current, ...files]);
  } else {
    emit('update:modelValue', files[0]);
  }
}

function clearFile() {
  emit('update:modelValue', null);
  if (fileInput.value) fileInput.value.value = '';
}

function removeFile(index) {
  if (Array.isArray(props.modelValue)) {
    const newFiles = [...props.modelValue];
    newFiles.splice(index, 1);
    emit('update:modelValue', newFiles);
    if (fileInput.value) fileInput.value.value = '';
  }
}
</script>
