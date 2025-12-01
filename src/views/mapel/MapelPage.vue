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

            <div class="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Cari Mata Pelajaran
                    </label>
                    <input v-model="searchQuery" type="text" placeholder="Cari nama mata pelajaran..."
                        @input="searchSubjects"
                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Item Per Halaman
                    </label>
                    <select v-model.number="limit" @change="fetchSubjects"
                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="50">50</option>
                    </select>
                </div>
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
                                    Nama Mata Pelajaran
                                </label>
                                <input type="text" v-model="formData.subject_name"
                                    placeholder="Masukkan nama mata pelajaran"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                                    required />
                            </div>
                            <div v-if="successMessage"
                                class="rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-500/15 dark:text-green-400">
                                {{ successMessage }}
                            </div>
                            <div v-if="errorMessage"
                                class="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/15 dark:text-red-400">
                                {{ errorMessage }}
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
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Nama Mata Pelajaran
                                    </p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Dibuat</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Diperbarui</p>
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
                                        {{ subject.subject_name }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">
                                        {{ formatDate(subject.createdAt) }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">
                                        {{ formatDate(subject.updatedAt) }}
                                    </p>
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

                <div class="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                    <div class="flex items-center justify-between">
                        <p class="text-sm text-gray-600 dark:text-gray-400">
                            Menampilkan <span class="font-medium">{{ (currentPage - 1) * limit + 1 }}</span> sampai
                            <span class="font-medium">{{ Math.min(currentPage * limit, pagination.total) }}</span> dari
                            <span class="font-medium">{{ pagination.total }}</span> mata pelajaran
                        </p>
                        <div class="flex gap-2">
                            <button @click="previousPage" :disabled="currentPage === 1"
                                class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                                Sebelumnya
                            </button>
                            <div class="flex items-center gap-1">
                                <button v-for="page in pagination.total_pages" :key="page" @click="goToPage(page)"
                                    :class="[
                                        'rounded-lg px-3 py-2 text-sm font-medium',
                                        currentPage === page
                                            ? 'bg-blue-600 text-white'
                                            : 'border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800'
                                    ]">
                                    {{ page }}
                                </button>
                            </div>
                            <button @click="nextPage" :disabled="currentPage === pagination.total_pages"
                                class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                                Selanjutnya
                            </button>
                        </div>
                    </div>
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

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
    }
})

const subjects = ref([])
const loading = ref(false)
const currentPage = ref(1)
const limit = ref(5)
const searchQuery = ref('')
const editingId = ref(null)
const successMessage = ref('')
const errorMessage = ref('')
const showModal = ref(false)

const pagination = ref({
    total: 0,
    page: 1,
    limit: 5,
    total_pages: 0
})

const formData = reactive({
    subject_name: ''
})

const fetchSubjects = async () => {
    loading.value = true
    errorMessage.value = ''

    try {
        const params = {
            page: currentPage.value,
            limit: limit.value,
            search: searchQuery.value
        }

        const res = await api.get('/subject', { params })

        if (res.data.status === 200 || res.data.success) {
            subjects.value = res.data.data
            pagination.value = res.data.pagination || {
                total: res.data.data.length,
                page: 1,
                limit: limit.value,
                total_pages: Math.ceil(res.data.data.length / limit.value)
            }
        } else {
            errorMessage.value = 'Gagal mengambil data mata pelajaran'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error fetching subjects:', err)
    } finally {
        loading.value = false
    }
}

const searchSubjects = () => {
    currentPage.value = 1
    fetchSubjects()
}

const formatDate = (dateString) => {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }
    return new Date(dateString).toLocaleDateString('id-ID', options)
}

const openModal = () => {
    resetForm()
    showModal.value = true
}

const openEditModal = (subject) => {
    editingId.value = subject.id
    formData.subject_name = subject.subject_name
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const createSubject = async () => {
    try {
        const res = await api.post('/subject', formData)

        if (res.data.status === 201 || res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Mata pelajaran berhasil ditambahkan'
            })
            closeModal()
            currentPage.value = 1
            fetchSubjects()
        } else {
            errorMessage.value = res.data.message || 'Gagal menambahkan mata pelajaran'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error creating subject:', err)
    }
}

const updateSubject = async (id) => {
    try {
        const res = await api.put(`/subject/${id}`, formData)

        if (res.data.status === 200 || res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Mata pelajaran berhasil diperbarui'
            })
            closeModal()
            fetchSubjects()
        } else {
            errorMessage.value = res.data.message || 'Gagal memperbarui mata pelajaran'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error updating subject:', err)
    }
}

const deleteSubject = async (id) => {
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
                const res = await api.delete(`/subject/${id}`)

                if (res.data.status === 200 || res.data.success) {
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
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || 'Gagal menghapus mata pelajaran'
                })
                console.error('Error deleting subject:', err)
            }
        }
    })
}

const resetForm = () => {
    editingId.value = null
    formData.subject_name = ''
    errorMessage.value = ''
    successMessage.value = ''
}

const handleSubmit = async () => {
    if (!formData.subject_name) {
        errorMessage.value = 'Nama mata pelajaran harus diisi!'
        return
    }

    errorMessage.value = ''
    successMessage.value = ''

    if (editingId.value) {
        await updateSubject(editingId.value)
    } else {
        await createSubject()
    }
}

const previousPage = () => {
    if (currentPage.value > 1) {
        currentPage.value--
        fetchSubjects()
    }
}

const nextPage = () => {
    if (currentPage.value < pagination.value.total_pages) {
        currentPage.value++
        fetchSubjects()
    }
}

const goToPage = (page) => {
    currentPage.value = page
    fetchSubjects()
}

onMounted(() => {
    fetchSubjects()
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