<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <router-link to="/" class="text-3xl font-bold text-primary-600">
          Blog Platform
        </router-link>
      </div>

      <div class="bg-white rounded-lg shadow-md p-8">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
