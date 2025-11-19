<script setup lang="ts">
import { onMounted, } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

onMounted(() => {
  const savedTheme = localStorage.getItem('theme') || 'dark'
  document.documentElement.setAttribute('data-theme', savedTheme)
})

const changeTheme = (e: Event) => {
  const theme = (e.target as HTMLInputElement).value
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('theme', theme)
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-base-100 text-base-content">
    <header class="navbar bg-base-200 shadow-md">
      <div class="flex-1">
        <RouterLink to="/" class="btn btn-ghost text-xl">Polytech BLOG</RouterLink>
      </div>
      <div class="flex-none gap-2">
        <select class="select select-bordered select-sm" @change="changeTheme">
          <option disabled selected>Theme</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="retro">Retro</option>
          <option value="cyberpunk">Cyberpunk</option>
        </select>
        <RouterLink to="/create-author" class="btn btn-sm btn-primary">Add Author</RouterLink>
        <RouterLink to="/create-post" class="btn btn-sm btn-secondary">Add Post</RouterLink>
      </div>
    </header>

    <main class="flex-grow container mx-auto p-4">
      <RouterView />
    </main>

    <footer class="footer footer-center p-4 bg-base-300 text-base-content">
      <aside>
        <p>Copyright © 2025 - All right reserved by Xarlamov Oleksandr</p>
      </aside>
    </footer>
  </div>
</template>