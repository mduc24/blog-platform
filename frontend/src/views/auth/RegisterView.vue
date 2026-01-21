<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Create Account</h2>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <FormField
        label="Name"
        name="name"
        :error="errors.name?.[0]"
        required
      >
        <BaseInput
          id="name"
          v-model="form.name"
          type="text"
          placeholder="Enter your name"
          :error="!!errors.name"
        />
      </FormField>

      <FormField
        label="Email"
        name="email"
        :error="errors.email?.[0]"
        required
      >
        <BaseInput
          id="email"
          v-model="form.email"
          type="email"
          placeholder="Enter your email"
          :error="!!errors.email"
        />
      </FormField>

      <FormField
        label="Password"
        name="password"
        :error="errors.password?.[0]"
        required
      >
        <BaseInput
          id="password"
          v-model="form.password"
          type="password"
          placeholder="Enter your password"
          :error="!!errors.password"
        />
      </FormField>

      <FormField
        label="Confirm Password"
        name="password_confirmation"
        required
      >
        <BaseInput
          id="password_confirmation"
          v-model="form.password_confirmation"
          type="password"
          placeholder="Confirm your password"
        />
      </FormField>

      <BaseButton
        type="submit"
        variant="primary"
        size="md"
        :loading="loading"
        class="w-full"
        @click="handleSubmit"
      >
        {{ loading ? 'Creating account...' : 'Create Account' }}
      </BaseButton>
    </form>

    <p class="mt-4 text-center text-sm text-gray-600">
      Already have an account?
      <router-link to="/login" class="text-primary-600 hover:underline">
        Sign In
      </router-link>
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import FormField from '@/components/form/FormField.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
})
const loading = ref(false)
const errors = ref<Record<string, string[]>>({})

async function handleSubmit() {
  loading.value = true
  errors.value = {}

  try {
    await authStore.register(form.value)
    router.push({ name: 'home' })
  } catch (e: unknown) {
    const err = e as { response?: { data?: { errors?: Record<string, string[]>; message?: string } } }
    errors.value = err.response?.data?.errors || {}
  } finally {
    loading.value = false
  }
}
</script>
