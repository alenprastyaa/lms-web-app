<template>
    <AdminLayout>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Daftar Kelas</h1>
                <button @click="openCreateModal"
                    class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
                    + Tambah Kelas
                </button>
            </div>

            <div v-if="loading"
                class="rounded-xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-white/[0.03]">
                <p class="text-gray-500 dark:text-gray-400">Memuat data kelas...</p>
            </div>
            <div v-else-if="error"
                class="rounded-lg bg-red-50 p-4 text-sm text-red-700 dark:bg-red-500/15 dark:text-red-400">
                {{ error }}
            </div>
            <div v-else-if="classes.length === 0"
                class="rounded-xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-white/[0.03]">
                <p class="text-gray-500 dark:text-gray-400">Tidak ada data kelas</p>
            </div>
            <div v-else class="grid gap-6 grid-cols-1 lg:grid-cols-2">
                <div v-for="kelas in classes" :key="kelas.id"
                    class="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-lg dark:border-gray-800 dark:bg-white/[0.03] dark:hover:bg-white/[0.05] flex flex-col h-full">

                    <div class="mb-4 flex items-start justify-between">
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 dark:text-white">
                                {{ kelas.class_name }}
                            </h3>
                            <!-- Menggunakan getTeacherName untuk menampilkan nama guru -->
                            <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Wali Kelas - <span class="font-medium text-gray-700 dark:text-gray-300">{{
                                    getTeacherName(kelas.homeroom_teacher) }}</span>
                            </p>
                        </div>

                        <div class="flex items-center gap-2 flex-shrink-0">
                            <div
                                class="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-400">
                                {{ kelas.students?.length || 0 }} siswa
                            </div>

                            <button @click="openEditModal(kelas)"
                                class="p-1.5 rounded-full text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-gray-800 transition-colors"
                                title="Edit Kelas">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-7-7l5-5m-5 5l-5 5" />
                                </svg>
                            </button>

                            <button @click="openDetailModal(kelas)"
                                class="p-1.5 rounded-full text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                                title="Lihat Detail">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </button>

                            <button @click="deleteClass(kelas.id)"
                                class="p-1.5 rounded-full text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-gray-800 transition-colors"
                                title="Hapus Kelas">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div
                        class="space-y-2 border-t border-gray-200 pt-4 dark:border-gray-700 flex-grow flex flex-col min-h-0">
                        <p class="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">Daftar Siswa:</p>
                        <div class="overflow-y-auto space-y-2 flex-grow max-h-48">
                            <div v-if="kelas.students && kelas.students.length > 0">
                                <div v-for="(student, idx) in kelas.students" :key="idx"
                                    class="flex items-center justify-between rounded-lg bg-gray-50 p-2.5 text-sm dark:bg-gray-900/50">
                                    <div class="flex-1 min-w-0">
                                        <!-- Menampilkan Nama Lengkap Siswa -->
                                        <p class="font-medium text-gray-800 dark:text-gray-300 truncate">
                                            {{ student.full_name }}
                                        </p>
                                        <!-- Menampilkan Username Siswa di bawahnya -->
                                        <p class="text-xs text-gray-500 dark:text-gray-400 truncate">
                                            @{{ student.student_username }}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div v-else class="text-center py-4">
                                <p class="text-xs text-gray-400 dark:text-gray-600">Belum ada siswa</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div v-if="showCreateModal || showEditModal || showDetailModal"
                class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"></div>

            <!-- Create/Edit Modal -->
            <transition name="slide">
                <div v-if="showCreateModal || showEditModal"
                    class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-2xl rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-xl font-semibold text-white">
                                {{ showEditModal ? 'Edit Kelas' : 'Tambah Kelas Baru' }}
                            </h2>
                            <button @click="closeModal"
                                class="rounded-lg text-white hover:bg-white/20 transition-colors p-2">
                                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div class="p-6">
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Nama Kelas
                                    </label>
                                    <input v-model="formData.class_name" type="text"
                                        placeholder="Contoh: 10 Akuntansi 1"
                                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500" />
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Guru Piket
                                    </label>
                                    <select v-model="formData.homeroom_teacher"
                                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                                        <option value="">-- Pilih Guru Piket --</option>
                                        <option v-for="teacher in filteredTeachers" :key="teacher.id"
                                            :value="teacher.id">
                                            {{ teacher.full_name }} ({{ teacher.username }})
                                        </option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div
                            class="border-t border-gray-200 bg-gray-50 px-6 py-4 dark:border-gray-800 dark:bg-gray-800/50 flex justify-end gap-3">
                            <button @click="closeModal"
                                class="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors">
                                Batal
                            </button>
                            <button @click="saveClass"
                                class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
                                {{ showEditModal ? 'Simpan Perubahan' : 'Tambah Kelas' }}
                            </button>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Detail Modal -->
            <transition name="slide">
                <div v-if="showDetailModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-2xl rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-xl font-semibold text-white">
                                {{ selectedClass?.class_name }}
                            </h2>
                            <button @click="showDetailModal = false"
                                class="rounded-lg text-white hover:bg-white/20 transition-colors p-2">
                                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div class="max-h-[600px] overflow-y-auto p-6">
                            <div class="mb-6 rounded-lg bg-blue-50 p-4 dark:bg-blue-500/10">
                                <div class="grid grid-cols-2 gap-4">
                                    <div>
                                        <p class="text-xs text-gray-500 dark:text-gray-400">Nama Kelas</p>
                                        <p class="mt-1 font-semibold text-gray-800 dark:text-white">
                                            {{ selectedClass?.class_name }}
                                        </p>
                                    </div>
                                    <div>
                                        <p class="text-xs text-gray-500 dark:text-gray-400">Guru Piket</p>
                                        <!-- Menggunakan getTeacherName di detail modal -->
                                        <p class="mt-1 font-semibold text-gray-800 dark:text-white">
                                            {{ getTeacherName(selectedClass?.homeroom_teacher) }}
                                        </p>
                                    </div>
                                    <div class="col-span-2">
                                        <p class="text-xs text-gray-500 dark:text-gray-400">Jumlah Siswa</p>
                                        <p class="mt-1 font-semibold text-gray-800 dark:text-white">
                                            {{ selectedClass?.students?.length || 0 }} Siswa
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 class="mb-4 text-lg font-semibold text-gray-800 dark:text-white">
                                    Daftar Siswa
                                </h3>
                                <div class="overflow-x-auto">
                                    <table class="w-full text-sm">
                                        <thead>
                                            <tr class="border-b border-gray-200 dark:border-gray-700">
                                                <th
                                                    class="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">
                                                    No</th>
                                                <th
                                                    class="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">
                                                    Nama Siswa</th>
                                                <th
                                                    class="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">
                                                    Username Siswa</th>
                                                <th
                                                    class="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">
                                                    Email Orang Tua</th>
                                            </tr>
                                        </thead>
                                        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                                            <tr v-for="(student, idx) in selectedClass?.students" :key="idx"
                                                class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                                <td class="px-4 py-3 text-gray-700 dark:text-gray-300">{{ idx + 1 }}
                                                </td>
                                                <!-- Menampilkan Nama Lengkap Siswa di Detail Modal -->
                                                <td class="px-4 py-3 font-medium text-gray-800 dark:text-white">
                                                    {{ student.full_name }}
                                                </td>
                                                <td class="px-4 py-3 text-gray-600 dark:text-gray-400">
                                                    @{{ student.student_username }}
                                                </td>
                                                <td class="px-4 py-3 text-gray-600 dark:text-gray-400">
                                                    {{ student.parent_email }}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    <div v-if="!selectedClass?.students || selectedClass.students.length === 0"
                                        class="text-center py-4">
                                        <p class="text-gray-500 dark:text-gray-400">Belum ada siswa</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            class="border-t border-gray-200 bg-gray-50 px-6 py-4 dark:border-gray-800 dark:bg-gray-800/50 flex justify-end gap-3">
                            <button @click="showDetailModal = false"
                                class="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors">
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            </transition>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import Swal from 'sweetalert2'
import AdminLayout from '@/components/layout/AdminLayout.vue'

const classes = ref([])
const users = ref([])
const loading = ref(false)
const error = ref('')
const showCreateModal = ref(false)
const showEditModal = ref(false)
const showDetailModal = ref(false)
const selectedClass = ref(null)
const editingClassId = ref(null)

const formData = ref({
    class_name: '',
    homeroom_teacher: ''
})

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3400'
const token = localStorage.getItem('authToken')

const api = axios.create({
    baseURL: `${apiUrl}/api`,
    headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
    }
})

// Filter hanya user dengan role_name = "Guru"
const filteredTeachers = computed(() => {
    return users.value.filter(user => user.role_name === 'Guru')
})

// Fungsi untuk mendapatkan Nama Lengkap Guru dari ID
const getTeacherName = (teacherId) => {
    const teacher = users.value.find(u => u.id === teacherId)
    return teacher ? teacher.full_name : 'Wali Kelas Tidak Ditemukan'
}

// Fungsi untuk menormalisasi data kelas dari API
const normalizeClassData = (classData) => {
    return classData.map(c => {
        // Map 'users' array (dari respons API) ke 'students' (digunakan di template)
        // Serta memetakan properti siswa agar sesuai dengan template (username -> student_username, email -> parent_email)
        const students = (c.users || []).map(user => ({
            id: user.id,
            // Asumsi field username dan email di respons API pengguna
            student_username: user.username,
            parent_email: user.email,
            full_name: user.full_name,
        }))

        return {
            ...c,
            // Mengganti properti users dengan students yang sudah dinormalisasi
            students: students,
        }
    })
}


const fetchClasses = async () => {
    loading.value = true
    error.value = ''

    try {
        const res = await api.get('/class')
        const responseData = res.data; // responseData is { data: [...] }

        // PERBAIKAN PENTING: Cek langsung apakah 'data' adalah array. 
        // Struktur API yang dilihat hanya memiliki properti 'data' tanpa 'success' di tingkat teratas.
        if (Array.isArray(responseData.data)) {
            // Normalisasi data yang diambil
            classes.value = normalizeClassData(responseData.data)
        } else {
            // Log respons lengkap untuk debugging
            console.error('API response error or unexpected format:', responseData)

            // Tampilkan pesan error jika data tidak sesuai
            error.value = 'Format data kelas tidak sesuai (Data bukan array). Detail di konsol.'
        }
    } catch (err) {
        // Penanganan error jaringan/server
        error.value = err.response?.data?.message || 'Gagal mengambil data kelas. Terjadi kesalahan jaringan/server.'
        console.error('Error fetching classes:', err)
    } finally {
        loading.value = false
    }
}

const fetchUsers = async () => {
    try {
        // Ambil data users sebanyak 1000 untuk memastikan semua guru terambil
        const res = await api.get('/user?page=1&limit=1000&search=')
        // Asumsi data user berada di bawah res.data.data
        if (res.data.success && Array.isArray(res.data.data)) {
            users.value = res.data.data
        } else if (Array.isArray(res.data)) {
            // Jika API user mengembalikan array langsung
            users.value = res.data
        }
    } catch (err) {
        console.error('Error fetching users:', err)
    }
}

const openCreateModal = () => {
    showCreateModal.value = true
    showEditModal.value = false
    editingClassId.value = null
    formData.value = {
        class_name: '',
        homeroom_teacher: ''
    }
}

const openEditModal = (kelas) => {
    showEditModal.value = true
    showCreateModal.value = false
    editingClassId.value = kelas.id
    // homeroom_teacher tetap diisi dengan ID karena itulah yang dibutuhkan untuk form update API
    formData.value = {
        class_name: kelas.class_name,
        homeroom_teacher: kelas.homeroom_teacher
    }
}

const openDetailModal = (kelas) => {
    selectedClass.value = kelas
    showDetailModal.value = true
}

const closeModal = () => {
    showCreateModal.value = false
    showEditModal.value = false
    formData.value = {
        class_name: '',
        homeroom_teacher: ''
    }
    editingClassId.value = null
}

const saveClass = async () => {
    if (!formData.value.class_name || !formData.value.homeroom_teacher) {
        Swal.fire({
            icon: 'warning',
            title: 'Peringatan',
            text: 'Mohon isi semua field'
        })
        return
    }

    try {
        if (showEditModal.value && editingClassId.value) {
            await api.put(`/class/${editingClassId.value}`, {
                class_name: formData.value.class_name,
                homeroom_teacher: formData.value.homeroom_teacher
            })
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Kelas berhasil diperbarui'
            })
        } else {
            await api.post('/class', {
                class_name: formData.value.class_name,
                homeroom_teacher: formData.value.homeroom_teacher
            })
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Kelas berhasil ditambahkan'
            })
        }
        closeModal()
        // Panggil fetchClasses lagi untuk mendapatkan data terbaru dan menormalkannya
        fetchClasses()
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Terjadi Kesalahan',
            text: err.response?.data?.message || 'Terjadi kesalahan'
        })
        console.error('Error saving class:', err)
    }
}

const deleteClass = async (id) => {
    Swal.fire({
        title: 'Hapus Kelas?',
        text: 'Apakah Anda yakin ingin menghapus kelas ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                await api.delete(`/class/${id}`)
                Swal.fire({
                    icon: 'success',
                    title: 'Berhasil',
                    text: 'Kelas berhasil dihapus'
                })
                fetchClasses()
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Terjadi Kesalahan',
                    text: err.response?.data?.message || 'Gagal menghapus kelas'
                })
                console.error('Error deleting class:', err)
            }
        }
    })
}

onMounted(async () => {
    // Pastikan data users (guru) diambil sebelum data kelas
    await fetchUsers()
    fetchClasses()
})
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
    transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
    transform: scale(0.95);
    opacity: 0;
}
</style>