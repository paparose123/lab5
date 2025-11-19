<script setup lang="ts">
import { ref } from 'vue'
import { useBlogStore } from '../stores/blog'
import { useRouter } from 'vue-router'

const store = useBlogStore()
const router = useRouter()

const name = ref('')
const selectedAvatar = ref(store.avatars[0])

const create = () => {
  if (!name.value) return
  const id = store.addAuthor(name.value, selectedAvatar.value || '')
  router.push({ name: 'author', params: { id } })
}
</script>

<template>
  <div class="max-w-md mx-auto card bg-base-200 p-6">
    <h2 class="text-2xl font-bold mb-4">Create New Author</h2>
    <div class="form-control w-full mb-4">
      <label class="label"><span class="label-text">Name</span></label>
      <input v-model="name" type="text" placeholder="Type name here" class="input input-bordered w-full" />
    </div>

    <div class="form-control w-full mb-6">
      <label class="label"><span class="label-text">Avatar</span></label>
      <select v-model="selectedAvatar" class="select select-bordered">
        <option v-for="avatar in store.avatars" :key="avatar" :value="avatar">
          {{ avatar }}
        </option>
      </select>
      <div class="mt-2 avatar justify-center">
        <div class="w-16 rounded-full">
          <img :src="selectedAvatar" />
        </div>
      </div>
    </div>

    <button @click="create" class="btn btn-primary w-full">Create Author</button>
  </div>
</template>