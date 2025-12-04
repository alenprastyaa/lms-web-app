<template>
    <AdminLayout>
        <div class="space-y-6">
            <!-- Header Section -->
            <div class="flex items-center justify-between">
                <div>
                    <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Manajemen Mata Pelajaran</h1>
                    <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">Kelola data mata pelajaran dan guru
                        pengajar</p>
                </div>
                <button @click="openModal"
                    class="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/30">
                    <svg class="inline-block w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Tambah Mata Pelajaran
                </button>
            </div>

            <!-- Modal Backdrop -->
            <transition name="fade">
                <div v-if="showModal" class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"></div>
            </transition>

            <!-- Modal Dialog -->
            <transition name="slide">
                <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
                        <!-- Modal Header -->
                        <div
                            class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
                                {{ editingId ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran Baru' }}
                            </h2>
                            <button @click="closeModal"
                                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <!-- Modal Body -->
                        <form @submit.prevent="handleSubmit" class="space-y-5 p-6">
                            <!-- Guru Selection -->
                            <div>
                                <label class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Pilih Guru
                                </label>
                                <select v-model="formData.user_id"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Guru --</option>
                                    <option v-for="user in users" :key="user.id" :value="user.id">
                                        {{ user.username }} ({{ user.email }})
                                    </option>
                                </select>
                            </div>

                            <!-- Subject Selection -->
                            <div>
                                <label class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Mata Pelajaran
                                </label>
                                <select v-model="formData.subject_type"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Mata Pelajaran --</option>
                                    <option v-for="subject in subjectOptions" :key="subject.id" :value="subject.id">
                                        {{ subject.subject_name }}
                                    </option>
                                </select>
                            </div>

                            <!-- Modal Actions -->
                            <div class="flex gap-3 pt-2">
                                <button type="submit"
                                    class="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-500/30">
                                    {{ editingId ? 'Update' : 'Tambah' }}
                                </button>
                                <button type="button" @click="closeModal"
                                    class="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </transition>

            <!-- Content Section -->
            <div>
                <!-- Loading State -->
                <div v-if="loading" class="p-12 text-center">
                    <div class="inline-block">
                        <svg class="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" fill="none"
                            stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                    </div>
                    <p class="mt-3 text-gray-500 dark:text-gray-400">Memuat data...</p>
                </div>

                <!-- Error State -->
                <div v-else-if="error"
                    class="rounded-xl border border-red-200 bg-red-50 p-12 text-center dark:border-red-900/50 dark:bg-red-950/20">
                    <svg class="mx-auto w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p class="mt-3 text-red-600 dark:text-red-400 font-medium">{{ error }}</p>
                </div>

                <!-- Empty State -->
                <div v-else-if="subjects.length === 0"
                    class="rounded-xl border border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-white/[0.03]">
                    <svg class="mx-auto w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p class="mt-3 text-gray-500 dark:text-gray-400 font-medium">Tidak ada data mata pelajaran</p>
                </div>

                <!-- Cards Grid by Guru -->
                <div v-else class="space-y-6">
                    <div v-for="guruGroup in groupedByGuru" :key="guruGroup.userId" class="space-y-4">
                        <div class="rounded-xl dark:bg-slate-800 p-6 text-black shadow-lg ">
                            <div class="flex items-start justify-between">
                                <div>
                                    <h3 class="text-xl dark:text-slate-200 font-bold">{{ guruGroup.guruName }}</h3>
                                    <p class="mt-1 text-blue-900 dark:text-slate-300">{{ guruGroup.guruEmail }}</p>
                                    <p
                                        class="mt-2 inline-block rounded-full bg-white/20 dark:bg-gray-300 px-3 py-1 text-sm font-medium">
                                        {{ guruGroup.subjects.length }} Mata Pelajaran
                                    </p>
                                </div>
                                <div class="text-4xl font-bold opacity-30">👨‍🏫</div>
                            </div>
                        </div>
                        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <div v-for="subject in guruGroup.subjects" :key="subject.id"
                                class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800/40">
                                <!-- Subject Header -->
                                <div class="mb-4 flex items-start justify-between">
                                    <div>
                                        <span
                                            class="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                                            {{ subject.subject_name }}
                                        </span>
                                        <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">ID: {{ subject.id }}
                                        </p>
                                    </div>
                                </div>
                                <div class="mb-5 space-y-2">
                                    <p
                                        class="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                                        Kelas Terkait</p>
                                    <div v-if="!subject.classes || subject.classes.length === 0"
                                        class="text-xs italic text-gray-400">
                                        Belum ada kelas
                                    </div>
                                    <div v-else class="flex flex-wrap gap-2">
                                        <span v-for="cls in subject.classes" :key="cls.id"
                                            class="inline-block rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                                            {{ cls.class_name }}
                                        </span>
                                    </div>
                                </div>

                                <!-- Actions -->
                                <div class="flex gap-2 border-t border-gray-200 pt-4 dark:border-gray-700">
                                    <button @click="openEditModal(subject)"
                                        class="flex-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors dark:text-slate-400 dark:hover:bg-slate-700/30"
                                        title="Edit">
                                        <svg class="mx-auto w-4 h-4" fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button @click="deleteSubject(subject.id)"
                                        class="flex-1 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors dark:text-red-400 dark:hover:bg-red-500/15"
                                        title="Hapus">
                                        <svg class="mx-auto w-4 h-4" fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { ref, reactive, onMounted, computed } from 'vue'
import axios from 'axios'
import Swal from 'sweetalert2'

// ============= CONSTANTS =============
const API_BASE_URL = 'http://localhost:3400/api'
const token = localStorage.getItem('authToken')

// ============= API SETUP =============
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
    }
})

// ============= REACTIVE STATE =============
const subjects = ref([])
const users = ref([])
const subjectOptions = ref([])
const loading = ref(false)
const error = ref(null)
const editingId = ref(null)
const showModal = ref(false)

const formData = reactive({
    user_id: '',
    subject_type: ''
})

// ============= COMPUTED PROPERTIES =============
const groupedByGuru = computed(() => {
    const grouped = {}

    subjects.value.forEach(subject => {
        const userId = subject.user_id

        if (!grouped[userId]) {
            grouped[userId] = {
                userId,
                guruName: subject.username,
                guruEmail: subject.email,
                subjects: []
            }
        }

        grouped[userId].subjects.push(subject)
    })

    // Convert to array and sort by guru name
    return Object.values(grouped).sort((a, b) =>
        a.guruName.localeCompare(b.guruName)
    )
})

// ============= MODAL FUNCTIONS =============
const openModal = () => {
    resetForm()
    showModal.value = true
}

const openEditModal = (subject) => {
    editingId.value = subject.id
    formData.user_id = subject.user_id
    formData.subject_type = subject.subject_type
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const resetForm = () => {
    editingId.value = null
    formData.user_id = ''
    formData.subject_type = ''
}

// ============= API FUNCTIONS =============
const fetchSubjects = async () => {
    loading.value = true
    error.value = null

    try {
        const res = await api.get('/teacher')
        if (res.data.success || res.data.status === 200) {
            subjects.value = res.data.data || []
        } else {
            error.value = 'Gagal mengambil data mata pelajaran'
        }
    } catch (err) {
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
    try {
        const res = await api.get('/user?page=1&limit=100')
        if (res.data.success || res.data.status === 200) {
            users.value = (res.data.data || []).filter(user => user.role_name === "Guru")
        }
    } catch (err) {
        console.error('Error fetching users:', err)
    }
}

const fetchSubjectOptions = async () => {
    try {
        const res = await api.get('/subject')
        if (res.data.status === 200) {
            subjectOptions.value = res.data.data || []
        }
    } catch (err) {
        console.error('Error fetching subject options:', err)
    }
}

// ============= CRUD FUNCTIONS =============
const createSubject = async () => {
    try {
        const res = await api.post('/teacher', {
            user_id: formData.user_id,
            subject_type: formData.subject_type
        })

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
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || err.message
        })
    }
}

const updateSubject = async () => {
    try {
        const res = await api.put(`/teacher/${editingId.value}`, {
            user_id: formData.user_id,
            subject_type: formData.subject_type
        })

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
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || err.message
        })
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
                const res = await api.delete(`/teacher/${id}`)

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
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || err.message
                })
            }
        }
    })
}

// ============= FORM HANDLER =============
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

// ============= LIFECYCLE =============
onMounted(() => {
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
</style>