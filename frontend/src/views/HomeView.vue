<template>
  <div>
    <div class="text-center py-12">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">
        Welcome to Blog Platform
      </h1>
      <p class="text-xl text-gray-600 mb-8">
        Share your thoughts with the world
      </p>

      <div v-if="!authStore.isAuthenticated" class="flex justify-center gap-4">
        <router-link to="/register">
          <BaseButton variant="primary" size="lg">
            Get Started
          </BaseButton>
        </router-link>
        <router-link to="/login">
          <BaseButton variant="secondary" size="lg">
            Sign In
          </BaseButton>
        </router-link>
      </div>

      <div v-else class="text-gray-600">
        <p>Hello, {{ authStore.user?.name }}! Start writing your first post.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import BaseButton from '@/components/base/BaseButton.vue'

const authStore = useAuthStore()
</script>
