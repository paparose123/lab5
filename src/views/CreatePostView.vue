<script setup lang="ts">
import { ref } from 'vue'
import { useBlogStore } from '../stores/blog'
import { useRouter } from 'vue-router'

const store = useBlogStore()
const router = useRouter()

const title = ref('')
const body = ref('')
const authorId = ref('')
const type = ref<'Games' | 'Sports' | 'Study'>('Games')

const create = () => {
  if (!title.value || !authorId.value) return
  store.addPost({ title: title.value, body: body.value, type: type.value, authorId: authorId.value })
  router.push({ name: 'feed' })
}
</script>

<template>
  <div class="max-w-lg mx-auto card bg-base-200 p-6">
    <h2 class="text-2xl font-bold mb-4">Create New Post</h2>

    <div class="form-control w-full mb-2">
      <label class="label"><span class="label-text">Author</span></label>
      <select v-model="authorId" class="select select-bordered">
        <option disabled value="">Pick author</option>
        <option v-for="author in store.authors" :key="author.id" :value="author.id">
          {{ author.name }}
        </option>
      </select>
    </div>

    <div class="form-control w-full mb-2">
      <label class="label"><span class="label-text">Title</span></label>
      <input v-model="title" type="text" class="input input-bordered" />
    </div>

    <div class="form-control w-full mb-2">
      <label class="label"><span class="label-text">Type</span></label>
      <select v-model="type" class="select select-bordered">
        <option v-for="(_, key) in store.postTypes" :key="key" :value="key">
          {{ key }}
        </option>
      </select>
    </div>

    <div class="form-control w-full mb-4">
      <label class="label"><span class="label-text">Description</span></label>
      <textarea v-model="body" class="textarea textarea-bordered h-24"></textarea>
    </div>

    <button @click="create" class="btn btn-success w-full">Publish</button>
  </div>
</template>