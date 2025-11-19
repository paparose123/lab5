<script setup lang="ts">
import { useBlogStore } from '../stores/blog'
import { useRouter } from 'vue-router'

const store = useBlogStore()
const router = useRouter()

const goToAuthor = (id: string) => {
  router.push({ name: 'author', params: { id } })
}

const getAuthor = (id: string) => store.getAuthorById(id)
</script>

<template>
  <div class="flex flex-col gap-6 items-center">
    <div v-for="post in store.posts" :key="post.id" class="card w-full max-w-2xl bg-base-200 shadow-xl">
      <div class="card-body">
        <div class="flex justify-between items-start">
          <h2 class="card-title text-2xl font-bold">{{ post.title }}</h2>

          <div
              class="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
              @click="goToAuthor(post.authorId)"
          >
            <div class="flex flex-col items-end">
              <span class="font-bold text-lg">{{ getAuthor(post.authorId)?.name }}</span>
              <div :class="`badge badge-${store.postTypes[post.type]}`">{{ post.type }}</div>
            </div>
            <div class="avatar">
              <div class="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img :src="getAuthor(post.authorId)?.avatar" />
              </div>
            </div>
          </div>
        </div>

        <div class="divider my-1"></div>
        <p class="text-lg">{{ post.body }}</p>
      </div>
    </div>
  </div>
</template>