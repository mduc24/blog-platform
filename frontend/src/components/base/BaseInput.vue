<template>
  <input
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="classes"
    @input="handleInput"
  >
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type?: string
  modelValue?: string | number
  placeholder?: string
  disabled?: boolean
  error?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  modelValue: '',
  placeholder: '',
  disabled: false,
  error: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const classes = computed(() => {
  const base = 'w-full px-3 py-2 border rounded-lg transition focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed'
  const normal = 'border-gray-300 focus:ring-primary-500 focus:border-primary-500'
  const errorClass = 'border-red-500 focus:ring-red-500 focus:border-red-500'

  return `${base} ${props.error ? errorClass : normal}`
})

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>
