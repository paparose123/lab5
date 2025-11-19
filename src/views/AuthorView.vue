<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore, type PostType } from '../stores/blog'

const route = useRoute()
const store = useBlogStore()

const author = computed(() => store.getAuthorById(route.params.id as string))
const allAuthorPosts = computed(() => store.posts.filter(p => p.authorId === author.value?.id))

const filterType = ref('All')

const filteredPosts = computed(() => {
  if (filterType.value === 'All') return allAuthorPosts.value
  return allAuthorPosts.value.filter(p => p.type === filterType.value)
})

type StatKeys = 'total' | PostType;

const stats = computed(() => {
  const s: Record<StatKeys, number> = { total: 0, Games: 0, Sports: 0, Study: 0 }
  if (!allAuthorPosts.value) return s

  s.total = allAuthorPosts.value.length
  allAuthorPosts.value.forEach(p => {
    if (p.type in s) {
      s[p.type as PostType]++
    }
  })
  return s
})

const displayCounts = ref({ total: 0, Games: 0, Sports: 0, Study: 0 } as Record<StatKeys, number>)

onMounted(() => {
  setTimeout(() => {
    displayCounts.value = stats.value
  }, 500)
})
</script>

<template>
  <div v-if="author">
    <h1 class="text-4xl font-extrabold mb-8 text-center md:text-left">{{ author.name }}</h1>

    <div class="flex flex-col md:flex-row gap-8 mb-8 items-center md:items-start">
      <div class="avatar">
        <div class="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
          <img :src="author.avatar" />
        </div>
      </div>

      <div class="stats stats-vertical lg:stats-horizontal shadow bg-base-200 w-full">
        <div class="stat">
          <div class="stat-title">Total Posts</div>
          <div class="stat-value text-primary">
            <span class="countdown">
              <span :style="`--value:${displayCounts.total};`"></span>
            </span>
          </div>
        </div>

        <div v-for="(_, key) in store.postTypes" :key="key" class="stat" v-show="stats[key as PostType] > 0">
          <div class="stat-title">{{ key }}</div>
          <div :class="`stat-value text-${store.postTypes[key as PostType]}`">
             <span class="countdown">
              <span :style="`--value:${displayCounts[key as PostType]};`"></span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-end mb-4">
      <select v-model="filterType" class="select select-bordered">
        <option value="All">All Types</option>
        <option v-for="(_, key) in store.postTypes" :key="key" :value="key">{{ key }}</option>
      </select>
    </div>

    <div class="grid grid-cols-1 gap-4">
      <div v-for="post in filteredPosts" :key="post.id" class="card bg-base-200 shadow-sm">
        <div class="card-body">
          <h3 class="card-title">
            {{ post.title }}
            <div :class="`badge badge-${store.postTypes[post.type]}`">{{ post.type }}</div>
          </h3>
          <p>{{ post.body }}</p>
        </div>
      </div>
      <div v-if="filteredPosts.length === 0" class="alert shadow-lg">
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-info flex-shrink-0 w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span>No posts found for this author matching the selected filter.</span>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="text-center p-10">
    <h1 class="text-3xl text-error">Author not found!</h1>
  </div>
</template>