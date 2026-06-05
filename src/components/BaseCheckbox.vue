<template>
  <div class="form-field">
    <label class="checkbox-label" :class="{ 'row-space-between': layout === 'row-space-between' }">
      <span v-if="labelLeft"  class="label-text">{{ labelLeft }}</span>
      <input
        style="margin: 0 20px"
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        v-bind="$attrs"
        @change="onChange"
      />
      <span v-if="labelRight" class="label-text">{{ labelRight }}</span>
    </label>
    <div v-if="hint" class="secondary">{{ hint }}</div>
    <div v-if="error" class="error-message">{{ error }}</div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: Boolean,
  labelLeft: String,
  labelRight: String,
  layout: { type: String, default: 'row' },
  disabled: Boolean,
  hint: String,
  error: String,
  id: { type: String, default: () => `check-${Math.random().toString(36).substr(2, 8)}` }
});

const emit = defineEmits(['update:modelValue']);
const onChange = (e) => emit('update:modelValue', e.target.checked);
</script>
