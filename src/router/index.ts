import { createRouter, createWebHistory } from 'vue-router'
import FeedView from '../views/FeedView.vue'
import CreateAuthorView from '../views/CreateAuthorView.vue'
import CreatePostView from '../views/CreatePostView.vue'
import AuthorView from '../views/AuthorView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'feed',
            component: FeedView
        },
        {
            path: '/create-author',
            name: 'create-author',
            component: CreateAuthorView
        },
        {
            path: '/create-post',
            name: 'create-post',
            component: CreatePostView
        },
        {
            path: '/author/:id',
            name: 'author',
            component: AuthorView
        }
    ]
})

export default router