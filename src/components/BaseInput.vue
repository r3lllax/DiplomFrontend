<template>
  <div class="form-field" :class="{ 'has-error': error }">
    <label v-if="label" :for="id">
      {{ label }}
      <span v-if="required" class="required-star">*</span>
    </label>

    <textarea
      v-if="multiline"
      :id="id"
      v-bind="$attrs"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :rows="rows"
      class="textarea"
      @input="onInput"
      @blur="onBlur"
    ></textarea>

    <input
      v-else
      :id="id"
      :type="type"
      v-bind="$attrs"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      class="input"
      @input="onInput"
      @blur="onBlur"
      :class="{ 'has-error': error }"
    />

    <div v-if="error" class="error-message">{{ error }}</div>
    <div v-if="hint" class="hint">{{ hint }}</div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: [String, Number],
  label: String,
  placeholder: String,
  error: String,
  hint: String,
  type: { type: String, default: 'text' },
  multiline: Boolean,
  rows: { type: Number, default: 3 },
  disabled: Boolean,
  readonly: Boolean,
  required: Boolean,
  id: { type: String, default: () => `field-${Math.random().toString(36).substr(2, 8)}` }
});

const emit = defineEmits(['update:modelValue', 'blur']);

const onInput = (e) => emit('update:modelValue', e.target.value);
const onBlur = (e) => emit('blur', e);
</script>
