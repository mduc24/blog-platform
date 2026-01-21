<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <router-link to="/" class="text-xl font-bold text-primary-600">
          Blog Platform
        </router-link>

        <div class="flex items-center gap-4">
          <template v-if="authStore.isAuthenticated">
            <span class="text-gray-600">{{ authStore.user?.name }}</span>
            <BaseButton
              variant="secondary"
              size="sm"
              @click="handleLogout"
            >
              Logout
            </BaseButton>
          </template>
          <template v-else>
            <router-link to="/login" class="text-gray-600 hover:text-gray-900">
              Login
            </router-link>
            <router-link to="/register">
              <BaseButton variant="primary" size="sm">
                Register
              </BaseButton>
            </router-link>
          </template>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'

const authStore = useAuthStore()
const router = useRouter()

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'login' })
}
</script>
