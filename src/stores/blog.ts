import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Author {
    id: string
    name: string
    avatar: string
}

export type PostType = 'Games' | 'Sports' | 'Study'

export interface Post {
    id: string
    title: string
    body: string
    type: PostType
    authorId: string
}

export const useBlogStore = defineStore('blog', () => {
    const avatars = [
        '/avatars/avatar1.png',
        '/avatars/avatar2.png',
        '/avatars/avatar3.png',
        '/avatars/avatar4.png',
        '/avatars/avatar5.png',
        '/avatars/avatar6.png',
        '/avatars/avatar7.png'
    ]

    const postTypes = {
        Games: 'primary',
        Sports: 'secondary',
        Study: 'accent'
    } as const

    const authors = ref<Author[]>([
        { id: '1', name: 'Jinx', avatar: '/avatars/avatar1.png' }
    ])

    const posts = ref<Post[]>([
        { id: '1', title: 'Post title!', body: 'Some super cool post description', type: 'Games', authorId: '1' }
    ])

    const addAuthor = (name: string, avatar: string) => {
        const id = Date.now().toString()
        authors.value.push({ id, name, avatar })
        return id
    }

    const addPost = (post: Omit<Post, 'id'>) => {
        posts.value.push({ ...post, id: Date.now().toString() })
    }

    const getAuthorById = (id: string) => authors.value.find(a => a.id === id)

    return { authors, posts, avatars, postTypes, addAuthor, addPost, getAuthorById }
})