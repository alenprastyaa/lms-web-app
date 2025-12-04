<template>
    <AdminLayout>
        <div class="space-y-6">
            <!-- Header -->
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <button @click="goBack" class="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800">
                        <svg class="h-6 w-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800 dark:text-white">{{ currentDiscussion?.title ||
                            'Forum Diskusi' }}</h1>
                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            {{ currentDiscussion?.teacher_class?.teacher?.user?.username }} -
                            {{ currentDiscussion?.teacher_class?.class?.class_name }}
                        </p>
                    </div>
                </div>
                <button @click="openModal"
                    class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                    + Tambah Diskusi
                </button>
            </div>

            <!-- Discussion List / Chat List -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Sidebar: List Diskusi -->
                <div class="lg:col-span-1">
                    <div
                        class="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
                        <div class="border-b border-gray-200 dark:border-gray-700 p-4">
                            <h2 class="font-semibold text-gray-800 dark:text-white">Daftar Diskusi</h2>
                        </div>

                        <!-- Search -->
                        <div class="p-4 border-b border-gray-200 dark:border-gray-700">
                            <input v-model="searchQuery" type="text" placeholder="Cari diskusi..."
                                @input="searchDiscussions"
                                class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
                        </div>

                        <!-- Discussion List -->
                        <div class="overflow-y-auto max-h-[600px]">
                            <div v-if="loading" class="p-6 text-center">
                                <p class="text-gray-500 dark:text-gray-400">Memuat...</p>
                            </div>
                            <div v-else-if="filteredDiscussions.length === 0" class="p-6 text-center">
                                <p class="text-gray-500 dark:text-gray-400">Tidak ada diskusi</p>
                            </div>
                            <div v-else>
                                <button v-for="discussion in filteredDiscussions" :key="discussion.id"
                                    @click="selectDiscussion(discussion)" :class="[
                                        'w-full text-left p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
                                        selectedDiscussionId === discussion.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                                    ]">
                                    <div class="flex items-start justify-between gap-2">
                                        <div class="flex-1 min-w-0">
                                            <h3 class="font-medium text-gray-800 dark:text-white truncate">
                                                {{ discussion.title }}
                                            </h3>
                                            <p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-1">
                                                {{ discussion.description }}
                                            </p>
                                        </div>
                                        <span class="text-xs text-gray-400 whitespace-nowrap">
                                            {{ formatDateShort(discussion.created_at) }}
                                        </span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Chat Area -->
                <div class="lg:col-span-2">
                    <div v-if="!selectedDiscussionId"
                        class="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] p-12 text-center">
                        <svg class="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <h3 class="mt-4 text-lg font-medium text-gray-800 dark:text-white">Pilih Diskusi</h3>
                        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Pilih diskusi dari daftar untuk melihat
                            dan membalas pesan</p>
                    </div>

                    <div v-else
                        class="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] flex flex-col"
                        style="height: 700px;">
                        <!-- Chat Header -->
                        <div
                            class="border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
                            <div>
                                <h3 class="font-semibold text-gray-800 dark:text-white">{{ currentDiscussion?.title }}
                                </h3>
                                <p class="text-sm text-gray-500 dark:text-gray-400">{{ currentDiscussion?.description }}
                                </p>
                            </div>
                            <div class="flex gap-2">
                                <button @click="openEditModal(currentDiscussion)"
                                    class="rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/15">
                                    Edit
                                </button>
                                <button @click="deleteDiscussion(currentDiscussion.id)"
                                    class="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15">
                                    Hapus
                                </button>
                            </div>
                        </div>

                        <!-- Chat Messages -->
                        <div ref="chatContainer"
                            class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50">
                            <div v-if="loadingPosts" class="text-center py-8">
                                <p class="text-gray-500 dark:text-gray-400">Memuat pesan...</p>
                            </div>
                            <div v-else-if="posts.length === 0" class="text-center py-8">
                                <p class="text-gray-500 dark:text-gray-400">Belum ada pesan. Mulai diskusi!</p>
                            </div>
                            <div v-else v-for="post in posts" :key="post.id" :class="[
                                'flex',
                                isOwnPost(post) ? 'justify-end' : 'justify-start'
                            ]">
                                <div :class="[
                                    'max-w-[70%] rounded-lg p-3',
                                    isOwnPost(post)
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                                ]">
                                    <div class="flex items-center gap-2 mb-1">
                                        <span :class="[
                                            'text-xs font-medium',
                                            isOwnPost(post) ? 'text-blue-100' : 'text-gray-600 dark:text-gray-400'
                                        ]">
                                            {{ post.user?.username || 'Unknown' }}
                                        </span>
                                    </div>
                                    <p :class="[
                                        'text-sm break-words',
                                        isOwnPost(post) ? 'text-white' : 'text-gray-800 dark:text-gray-200'
                                    ]">
                                        {{ post.content }}
                                    </p>
                                    <div class="flex items-center justify-between gap-2 mt-2">
                                        <span :class="[
                                            'text-xs',
                                            isOwnPost(post) ? 'text-blue-100' : 'text-gray-400'
                                        ]">
                                            {{ formatDateTime(post.created_at) }}
                                        </span>
                                        <button v-if="isOwnPost(post)" @click="deletePost(post.id)" :class="[
                                            'text-xs hover:underline',
                                            isOwnPost(post) ? 'text-blue-100' : 'text-red-500'
                                        ]">
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Chat Input -->
                        <div class="border-t border-gray-200 dark:border-gray-700 p-4">
                            <form @submit.prevent="sendMessage" class="flex gap-2">
                                <input v-model="newMessage" type="text" placeholder="Ketik pesan..."
                                    class="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    :disabled="sendingMessage" />
                                <button type="submit" :disabled="!newMessage.trim() || sendingMessage"
                                    class="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10 disabled:opacity-50 disabled:cursor-not-allowed">
                                    <svg v-if="sendingMessage" class="animate-spin h-5 w-5" fill="none"
                                        viewBox="0 0 24 24">
                                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                            stroke-width="4"></circle>
                                        <path class="opacity-75" fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                                        </path>
                                    </svg>
                                    <span v-else>Kirim</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Modal Add/Edit Discussion -->
            <transition name="fade">
                <div v-if="showModal" class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" @click="closeModal"></div>
            </transition>

            <transition name="slide">
                <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-lg font-semibold text-gray-800 dark:text-white">
                                {{ editingId ? 'Edit Diskusi' : 'Tambah Diskusi Baru' }}
                            </h2>
                            <button @click="closeModal"
                                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form @submit.prevent="handleSubmit" class="space-y-4 p-6">
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Guru & Mata Pelajaran <span class="text-red-500">*</span>
                                </label>
                                <select v-model="formData.teacher_class_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih --</option>
                                    <option v-for="tc in teacherClasses" :key="tc.id" :value="tc.id">
                                        {{ tc.username }} - {{ tc.subject_name }}
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Kelas <span class="text-red-500">*</span>
                                </label>
                                <select v-model="formData.class_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Kelas --</option>
                                    <option v-for="cls in classes" :key="cls.id" :value="cls.id">
                                        {{ cls.class_name }}
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Judul Diskusi <span class="text-red-500">*</span>
                                </label>
                                <input type="text" v-model="formData.title" placeholder="Masukkan judul diskusi"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required />
                            </div>

                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Deskripsi <span class="text-red-500">*</span>
                                </label>
                                <textarea v-model="formData.description" placeholder="Masukkan deskripsi diskusi"
                                    rows="4"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required></textarea>
                            </div>

                            <div v-if="errorMessage"
                                class="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/15 dark:text-red-400">
                                {{ errorMessage }}
                            </div>

                            <div class="flex gap-3 pt-4">
                                <button type="submit"
                                    class="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none">
                                    {{ editingId ? 'Update' : 'Tambah' }}
                                </button>
                                <button type="button" @click="closeModal"
                                    class="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </transition>
        </div>
    </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { ref, reactive, computed, onMounted, nextTick, watch } from 'vue'
import axios from 'axios'
import Swal from 'sweetalert2'

const API_BASE_URL = 'http://localhost:3400/api'
const token = localStorage.getItem('authToken')
const currentUser = JSON.parse(localStorage.getItem('user') || '{}')

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
    }
})

const discussions = ref([])
const posts = ref([])
const teacherClasses = ref([])
const classes = ref([])
const loading = ref(false)
const loadingPosts = ref(false)
const sendingMessage = ref(false)
const searchQuery = ref('')
const selectedDiscussionId = ref(null)
const editingId = ref(null)
const errorMessage = ref('')
const showModal = ref(false)
const newMessage = ref('')
const chatContainer = ref(null)

const formData = reactive({
    teacher_class_id: '',
    class_id: '',
    title: '',
    description: ''
})
const currentDiscussion = computed(() => {
    return discussions.value.find(d => d.id === selectedDiscussionId.value)
})

const filteredDiscussions = computed(() => {
    return discussions.value.filter(discussion =>
        discussion.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        discussion.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
})

const isOwnPost = (post) => {
    return post.user?.username === currentUser.username
}

const fetchTeacherClasses = async () => {
    try {
        const res = await api.get('/teacher-class')
        if (res.data.success) {
            teacherClasses.value = res.data.data
        }
    } catch (err) {
        console.error('Error fetching teacher classes:', err)
    }
}

const fetchClasses = async () => {
    try {
        const res = await api.get('/class')
        if (res.data.data) {
            classes.value = res.data.data
        }
    } catch (err) {
        console.error('Error fetching classes:', err)
    }
}
const fetchDiscussions = async () => {
    loading.value = true
    try {
        const res = await api.get('/discusion')
        if (res.data.success) {
            discussions.value = res.data.data
        }
    } catch (err) {
        console.error('Error fetching discussions:', err)
    } finally {
        loading.value = false
    }
}

const fetchPosts = async (discussionId) => {
    if (!discussionId) return

    loadingPosts.value = true
    try {
        const discussion = discussions.value.find(d => d.id === discussionId)
        if (discussion && discussion.discussion_posts) {
            posts.value = discussion.discussion_posts
        } else {
            // Fallback ke API jika discussion_posts tidak ada
            const res = await api.get(`/discussions/${discussionId}/posts`)
            if (res.data.success) {
                posts.value = res.data.data
            }
        }
        await nextTick()
        scrollToBottom()
    } catch (err) {
        console.error('Error fetching posts:', err)
        posts.value = []
    } finally {
        loadingPosts.value = false
    }
}

const selectDiscussion = (discussion) => {
    selectedDiscussionId.value = discussion.id
    // Langsung gunakan discussion_posts dari data diskusi
    if (discussion.discussion_posts) {
        posts.value = discussion.discussion_posts
        nextTick(() => scrollToBottom())
    } else {
        fetchPosts(discussion.id)
    }
}
const sendMessage = async () => {
    if (!newMessage.value.trim() || !selectedDiscussionId.value) return

    sendingMessage.value = true
    try {
        const res = await api.post(`/discussions/${selectedDiscussionId.value}/posts`, {
            content: newMessage.value.trim()
        })

        if (res.data.success) {
            newMessage.value = ''
            // Refresh data diskusi untuk mendapatkan posts terbaru
            await fetchDiscussions()
            // Update posts untuk diskusi yang sedang aktif
            const discussion = discussions.value.find(d => d.id === selectedDiscussionId.value)
            if (discussion && discussion.discussion_posts) {
                posts.value = discussion.discussion_posts
                await nextTick()
                scrollToBottom()
            }
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: res.data.message || 'Gagal mengirim pesan'
            })
        }
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || 'Gagal mengirim pesan'
        })
    } finally {
        sendingMessage.value = false
    }
}
const deletePost = async (postId) => {
    Swal.fire({
        title: 'Hapus Pesan?',
        text: 'Apakah Anda yakin ingin menghapus pesan ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/posts/${postId}`)
                if (res.data.success) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'Pesan berhasil dihapus',
                        timer: 1500,
                        showConfirmButton: false
                    })
                    // Refresh data
                    await fetchDiscussions()
                    const discussion = discussions.value.find(d => d.id === selectedDiscussionId.value)
                    if (discussion && discussion.discussion_posts) {
                        posts.value = discussion.discussion_posts
                    }
                }
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || 'Gagal menghapus pesan'
                })
            }
        }
    })
}

const searchDiscussions = () => {
    // Filter sudah otomatis dengan computed property
}

const scrollToBottom = () => {
    if (chatContainer.value) {
        chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
}

const openModal = () => {
    resetForm()
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const openEditModal = (discussion) => {
    editingId.value = discussion.id
    formData.teacher_class_id = discussion.teacher_class_id
    formData.class_id = discussion.class_id
    formData.title = discussion.title
    formData.description = discussion.description || ''
    showModal.value = true
}

const resetForm = () => {
    editingId.value = null
    formData.teacher_class_id = ''
    formData.class_id = ''
    formData.title = ''
    formData.description = ''
    errorMessage.value = ''
}

const handleSubmit = async () => {
    if (!formData.teacher_class_id || !formData.class_id || !formData.title || !formData.description) {
        errorMessage.value = 'Semua field harus diisi!'
        return
    }

    errorMessage.value = ''

    if (editingId.value) {
        await updateDiscussion(editingId.value)
    } else {
        await createDiscussion()
    }
}

const createDiscussion = async () => {
    try {
        const res = await api.post('/classes/discussions', {
            teacher_class_id: formData.teacher_class_id,
            class_id: formData.class_id,
            title: formData.title,
            description: formData.description
        })

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Diskusi berhasil ditambahkan',
                timer: 1500,
                showConfirmButton: false
            })
            closeModal()
            fetchDiscussions()
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Gagal menambahkan diskusi'
    }
}

const updateDiscussion = async (id) => {
    try {
        const res = await api.put(`/classes/discussions/${id}`, {
            teacher_class_id: formData.teacher_class_id,
            class_id: formData.class_id,
            title: formData.title,
            description: formData.description
        })

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Diskusi berhasil diperbarui',
                timer: 1500,
                showConfirmButton: false
            })
            closeModal()
            fetchDiscussions()
            if (selectedDiscussionId.value === id) {
                fetchPosts(id)
            }
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Gagal memperbarui diskusi'
    }
}

const deleteDiscussion = async (id) => {
    Swal.fire({
        title: 'Hapus Diskusi?',
        text: 'Apakah Anda yakin ingin menghapus diskusi ini? Semua pesan akan ikut terhapus.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/classes/discussions/${id}`)
                if (res.data.success) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'Diskusi berhasil dihapus',
                        timer: 1500,
                        showConfirmButton: false
                    })
                    if (selectedDiscussionId.value === id) {
                        selectedDiscussionId.value = null
                        posts.value = []
                    }
                    fetchDiscussions()
                }
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || 'Gagal menghapus diskusi'
                })
            }
        }
    })
}

const formatDateShort = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) return 'Hari ini'
    if (days === 1) return 'Kemarin'
    if (days < 7) return `${days} hari`

    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
}

const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

const goBack = () => {
    // Implement navigation back
    window.history.back()
}

// Watch for new posts and scroll to bottom
watch(posts, () => {
    nextTick(() => {
        scrollToBottom()
    })
})

onMounted(() => {
    fetchTeacherClasses()
    fetchClasses()
    fetchDiscussions()
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
    transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
    transform: scale(0.95);
    opacity: 0;
}

/* Custom scrollbar */
.overflow-y-auto::-webkit-scrollbar {
    width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
    background: transparent;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
    background: #9ca3af;
}

.dark .overflow-y-auto::-webkit-scrollbar-thumb {
    background: #4b5563;
}

.dark .overflow-y-auto::-webkit-scrollbar-thumb:hover {
    background: #6b7280;
}
</style>
// Watch for new posts and s