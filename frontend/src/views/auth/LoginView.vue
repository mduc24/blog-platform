<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Sign In</h2>

    <BaseAlert
      v-if="error"
      type="error"
      :message="error"
      dismissible
      class="mb-4"
      @close="error = ''"
    />

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <FormField label="Email" name="email" required>
        <BaseInput
          id="email"
          v-model="form.email"
          type="email"
          placeholder="Enter your email"
        />
      </FormField>

      <FormField label="Password" name="password" required>
        <BaseInput
          id="password"
          v-model="form.password"
          type="password"
          placeholder="Enter your password"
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
        {{ loading ? 'Signing in...' : 'Sign In' }}
      </BaseButton>
    </form>

    <p class="mt-4 text-center text-sm text-gray-600">
      Don't have an account?
      <router-link to="/register" class="text-primary-600 hover:underline">
        Register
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
import BaseAlert from '@/components/base/BaseAlert.vue'
import FormField from '@/components/form/FormField.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  email: '',
  password: '',
})
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  loading.value = true
  error.value = ''

  try {
    await authStore.login(form.value)
    router.push({ name: 'home' })
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } } }
    error.value = err.response?.data?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>
