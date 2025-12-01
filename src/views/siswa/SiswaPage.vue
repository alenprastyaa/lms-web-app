<template>
    <AdminLayout>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Manajemen Siswa</h1>
                <button @click="openModal"
                    class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                    + Tambah Siswa Baru
                </button>
            </div>

            <div class="grid gap-4 grid-cols-1 md:grid-cols-3">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Cari Siswa
                    </label>
                    <input v-model="searchQuery" type="text" placeholder="Cari nama atau username..."
                        @input="searchStudents"
                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Filter Kelas
                    </label>
                    <select v-model="selectedClassId" @change="fetchStudents"
                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                        <option value="">-- Semua Kelas --</option>
                        <option v-for="cls in classes" :key="cls.id" :value="cls.id">
                            {{ cls.class_name }}
                        </option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Item Per Halaman
                    </label>
                    <select v-model.number="limit" @change="fetchStudents"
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
                                {{ editingId ? 'Edit Siswa' : 'Tambah Siswa Baru' }}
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
                                    Siswa
                                </label>
                                <select v-model.number="formData.user_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required :disabled="editingId !== null">
                                    <option value="">-- Pilih Siswa --</option>
                                    <option v-for="user in getAvailableUsers()" :key="user.id" :value="user.id">
                                        {{ user.full_name || user.username }} (@{{ user.username }})
                                    </option>
                                </select>
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Kelas
                                </label>
                                <select v-model.number="formData.class_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Kelas --</option>
                                    <option v-for="cls in classes" :key="cls.id" :value="cls.id">
                                        {{ cls.class_name }}
                                    </option>
                                </select>
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Email Orang Tua
                                </label>
                                <input type="email" v-model="formData.parent_email"
                                    placeholder="Masukkan email orang tua"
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
                    <div v-else-if="students.length === 0" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Tidak ada data siswa</p>
                    </div>
                    <table v-else class="min-w-full">
                        <thead>
                            <tr class="border-b border-gray-200 dark:border-gray-700">
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">ID</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Username</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Email</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Kelas</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Email Orang Tua</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Aksi</p>
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr v-for="student in students" :key="student.id"
                                class="border-t border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50">
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ student.id }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span class="block font-medium text-gray-800 text-sm dark:text-white/90">
                                        @{{ student.username }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ student.email }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span
                                        class="inline-block rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-400">
                                        {{ student.class_name }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ student.parent_email }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <div class="flex gap-2">
                                        <button @click="openEditModal(student)"
                                            class="rounded px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/15">
                                            Edit
                                        </button>
                                        <button @click="deleteStudent(student.id)"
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
                            <span class="font-medium">{{ pagination.total }}</span> siswa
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

const students = ref([])
const classes = ref([])
const users = ref([])
const loading = ref(false)
const currentPage = ref(1)
const limit = ref(5)
const searchQuery = ref('')
const selectedClassId = ref('')
const editingId = ref(null)
const editingUserId = ref(null)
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
    user_id: '',
    class_id: '',
    parent_email: ''
})

const fetchClasses = async () => {
    try {
        const res = await api.get('/class')
        if (res.data.success) {
            classes.value = res.data.data
        }
    } catch (err) {
        console.error('Error fetching classes:', err)
    }
}

const fetchUsers = async () => {
    try {
        const res = await api.get('/user')
        if (res.data.success) {
            // Filter hanya user dengan role 'Siswa'
            users.value = res.data.data.filter(user => user.role_name === 'Siswa')
        }
    } catch (err) {
        console.error('Error fetching users:', err)
    }
}
const getAvailableUsers = () => {
    const registeredUserIds = students.value.map(s => s.user_id)
    return users.value.filter(user => {
        if (editingId.value !== null) {
            return user.id === editingUserId.value
        }
        return !registeredUserIds.includes(user.id)
    })
}


const fetchStudents = async () => {
    loading.value = true
    errorMessage.value = ''

    try {
        const params = {
            page: currentPage.value,
            limit: limit.value,
            search: searchQuery.value,
            class_id: selectedClassId.value || ''
        }

        const res = await api.get('/student', { params })

        if (res.data.success) {
            students.value = res.data.data
            pagination.value = res.data.pagination
        } else {
            errorMessage.value = 'Gagal mengambil data siswa'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error fetching students:', err)
    } finally {
        loading.value = false
    }
}

const searchStudents = () => {
    currentPage.value = 1
    fetchStudents()
}

const openModal = () => {
    resetForm()
    showModal.value = true
}

const openEditModal = (student) => {
    editingId.value = student.id
    editingUserId.value = student.user_id
    formData.user_id = student.user_id
    formData.class_id = student.class_id
    formData.parent_email = student.parent_email
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const createStudent = async () => {
    try {
        const res = await api.post('/student', formData)

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Siswa berhasil ditambahkan'
            })
            closeModal()
            fetchStudents()
        } else {
            errorMessage.value = res.data.message || 'Gagal menambahkan siswa'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error creating student:', err)
    }
}

const updateStudent = async (id) => {
    try {
        const res = await api.put(`/student/${id}`, {
            class_id: formData.class_id,
            parent_email: formData.parent_email
        })

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Siswa berhasil diperbarui'
            })
            closeModal()
            fetchStudents()
        } else {
            errorMessage.value = res.data.message || 'Gagal memperbarui siswa'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error updating student:', err)
    }
}

const deleteStudent = async (id) => {
    Swal.fire({
        title: 'Hapus Siswa?',
        text: 'Apakah Anda yakin ingin menghapus siswa ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/student/${id}`)

                if (res.data.success) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'Siswa berhasil dihapus'
                    })
                    fetchStudents()
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Gagal',
                        text: res.data.message || 'Gagal menghapus siswa'
                    })
                }
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || 'Gagal menghapus siswa'
                })
                console.error('Error deleting student:', err)
            }
        }
    })
}

const resetForm = () => {
    editingId.value = null
    editingUserId.value = null
    formData.user_id = ''
    formData.class_id = ''
    formData.parent_email = ''
    errorMessage.value = ''
    successMessage.value = ''
}

const handleSubmit = async () => {

    if (!formData.user_id || !formData.class_id || !formData.parent_email) {
        errorMessage.value = 'Semua field harus diisi!'
        return
    }

    errorMessage.value = ''
    successMessage.value = ''


    if (editingId.value) {
        await updateStudent(editingId.value)
    } else {
        await createStudent()
    }
}

const previousPage = () => {
    if (currentPage.value > 1) {
        currentPage.value--
        fetchStudents()
    }
}

const nextPage = () => {
    if (currentPage.value < pagination.value.total_pages) {
        currentPage.value++
        fetchStudents()
    }
}

const goToPage = (page) => {
    currentPage.value = page
    fetchStudents()
}

onMounted(() => {
    fetchClasses()
    fetchUsers()
    fetchStudents()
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