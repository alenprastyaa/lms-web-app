<template>
    <AdminLayout>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Manajemen Mata Pelajaran</h1>
                <button @click="openModal"
                    class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                    + Tambah Mata Pelajaran
                </button>
            </div>
            <transition name="fade">
                <div v-if="showModal" class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"></div>
            </transition>
            <transition name="slide">
                <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-lg font-semibold text-gray-800 dark:text-white">
                                {{ editingId ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran Baru' }}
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
                                    Pilih Guru
                                </label>
                                <select v-model="formData.user_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Guru --</option>
                                    <option v-for="user in users" :key="user.id" :value="user.id">
                                        {{ user.username }} ({{ user.email }})
                                    </option>
                                </select>
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Mata Pelajaran
                                </label>
                                <select v-model="formData.subject_type"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Mata Pelajaran --</option>
                                    <option v-for="subject in subjectOptions" :key="subject.id" :value="subject.id">
                                        {{ subject.subject_name }}
                                    </option>

                                </select>
                            </div>
                            <div class="flex gap-3 pt-4">
                                <button type="submit"
                                    class="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                                    {{ editingId ? 'Update' : 'Tambah' }}
                                </button>
                                <button type="button" @click="closeModal"
                                    class="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </transition>

            <div class="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                <div class="max-w-full overflow-x-auto custom-scrollbar">
                    <div v-if="loading" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Memuat data...</p>
                    </div>
                    <div v-else-if="error" class="p-6 text-center">
                        <p class="text-red-500 dark:text-red-400">Error: {{ error }}</p>
                    </div>
                    <div v-else-if="subjects.length === 0" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Tidak ada data mata pelajaran</p>
                    </div>
                    <table v-else class="min-w-full">
                        <thead>
                            <tr class="border-b border-gray-200 dark:border-gray-700">
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">ID</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Guru</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Email</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Mata Pelajaran</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Kelas</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Aksi</p>
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr v-for="subject in subjects" :key="subject.id"
                                class="border-t border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50">
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ subject.id }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span class="block font-medium text-gray-800 text-sm dark:text-white/90">
                                        {{ subject.username }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ subject.email }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span
                                        class="inline-block rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-400">
                                        {{ subject.subject_name }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <div class="space-y-1">
                                        <span v-if="!subject.classes || subject.classes.length === 0"
                                            class="block text-xs text-gray-400 dark:text-gray-500">-</span>
                                        <span v-for="cls in subject.classes || []" :key="cls.id"
                                            class="block text-xs text-gray-600 dark:text-gray-300">
                                            {{ cls.class_name }}
                                        </span>
                                    </div>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <div class="flex gap-2">
                                        <button @click="openEditModal(subject)"
                                            class="rounded px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/15">
                                            Edit
                                        </button>
                                        <button @click="deleteSubject(subject.id)"
                                            class="rounded px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15">
                                            Hapus
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { ref, reactive, onMounted } from 'vue'
import axios from 'axios'
import Swal from 'sweetalert2'

const API_BASE_URL = 'http://localhost:3400/api'
const token = localStorage.getItem('authToken')

console.log('🔑 Token:', token ? 'Ada' : 'Tidak ada')
console.log('🌐 API Base URL:', API_BASE_URL)

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
    }
})

const subjects = ref([])
const users = ref([])
const loading = ref(false)
const error = ref(null)
const editingId = ref(null)
const showModal = ref(false)

const subjectOptions = ref([])
const formData = reactive({
    user_id: '',
    subject_type: ''
})

const openModal = () => {
    resetForm()
    showModal.value = true
}

const openEditModal = (subject) => {
    console.log('📝 Edit subject:', subject)
    editingId.value = subject.id
    formData.user_id = subject.user_id
    formData.subject_type = subject.subject_type
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}
const fetchSubjectOptions = async () => {
    try {
        const res = await api.get('/subject')
        console.log('📘 Subjects response:', res.data)

        if (res.data.status === 200) {
            subjectOptions.value = res.data.data || []
            console.log('📚 Mata pelajaran dimuat:', subjectOptions.value.length)
        }
    } catch (err) {
        console.error('❌ Error fetching subject list:', err)
    }
}


const fetchSubjects = async () => {
    loading.value = true
    error.value = null

    console.log('📥 Fetching subjects from /teacher...')

    try {
        const res = await api.get('/teacher')
        console.log('✅ Response:', res.data)

        if (res.data.success || res.data.status === 200) {
            subjects.value = res.data.data || []
            console.log('📊 Subjects loaded:', subjects.value.length)
        } else {
            error.value = 'Gagal mengambil data mata pelajaran'
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: error.value
            })
        }
    } catch (err) {
        console.error('❌ Error fetching subjects:', err)
        error.value = err.response?.data?.message || err.message
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error.value
        })
    } finally {
        loading.value = false
    }
}

const fetchUsers = async () => {
    console.log('📥 Fetching users...')
    try {
        const res = await api.get('/user?page=1&limit=100')
        console.log('Users response:', res.data)

        if (res.data.success || res.data.status === 200) {
            users.value = (res.data.data || []).filter(user => user.role_name === "Guru")
            console.log('👥 Guru loaded:', users.value.length)
        }
    } catch (err) {
        console.error('Error fetching users:', err)
    }
}


const createSubject = async () => {
    console.log('➕ Creating subject:', formData)
    try {
        const res = await api.post('/teacher', {
            user_id: parseInt(formData.user_id),
            subject_type: parseInt(formData.subject_type)
        })

        console.log('✅ Create response:', res.data)

        if (res.data.success || res.data.status === 201 || res.data.status === 200) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Mata pelajaran berhasil ditambahkan'
            })
            closeModal()
            fetchSubjects()
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: res.data.message || 'Gagal menambahkan mata pelajaran'
            })
        }
    } catch (err) {
        console.error(' Error creating subject:', err)
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || err.message
        })
    }
}

const updateSubject = async () => {
    console.log('✏️ Updating subject:', editingId.value, formData)
    try {
        const res = await api.put(`/teacher/${editingId.value}`, {
            user_id: parseInt(formData.user_id),
            subject_type: parseInt(formData.subject_type)
        })

        console.log('✅ Update response:', res.data)

        if (res.data.success || res.data.status === 200) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Mata pelajaran berhasil diperbarui'
            })
            closeModal()
            fetchSubjects()
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: res.data.message || 'Gagal memperbarui mata pelajaran'
            })
        }
    } catch (err) {
        console.error('Error updating subject:', err)
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || err.message
        })
    }
}

const deleteSubject = async (id) => {
    console.log('🗑️ Delete subject:', id)
    Swal.fire({
        title: 'Hapus Mata Pelajaran?',
        text: 'Apakah Anda yakin ingin menghapus mata pelajaran ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/teacher/${id}`)
                console.log('✅ Delete response:', res.data)

                if (res.data.success || res.data.status === 200) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'Mata pelajaran berhasil dihapus'
                    })
                    fetchSubjects()
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Gagal',
                        text: res.data.message || 'Gagal menghapus mata pelajaran'
                    })
                }
            } catch (err) {
                console.error('❌ Error deleting subject:', err)
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || err.message
                })
            }
        }
    })
}

const resetForm = () => {
    editingId.value = null
    formData.user_id = ''
    formData.subject_type = ''
}

const handleSubmit = async () => {
    if (!formData.user_id || !formData.subject_type) {
        Swal.fire({
            icon: 'warning',
            title: 'Perhatian',
            text: 'Semua field harus diisi!'
        })
        return
    }

    if (editingId.value) {
        await updateSubject()
    } else {
        await createSubject()
    }
}

onMounted(() => {
    console.log('🚀 Component mounted, fetching data...')
    fetchSubjects()
    fetchUsers()
    fetchSubjectOptions()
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

.custom-scrollbar::-webkit-scrollbar {
    height: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}
</style>