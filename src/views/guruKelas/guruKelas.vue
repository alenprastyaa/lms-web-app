<template>
    <AdminLayout>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Manajemen Guru - Kelas</h1>
                <button @click="openAssignModal"
                    class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                    + Assign Guru ke Kelas
                </button>
            </div>

            <!-- Assign Modal -->
            <transition name="fade">
                <div v-if="showAssignModal" class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"></div>
            </transition>
            <transition name="slide">
                <div v-if="showAssignModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-lg font-semibold text-gray-800 dark:text-white">
                                Assign Guru ke Kelas
                            </h2>
                            <button @click="closeAssignModal"
                                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <form @submit.prevent="handleAssign" class="space-y-4 p-6">
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Guru
                                </label>
                                <select v-model="assignForm.teacher_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">Pilih Guru</option>
                                    <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.id">
                                        {{ teacher.username }} - {{ teacher.subject_name }}
                                    </option>
                                </select>
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Kelas
                                </label>
                                <select v-model="assignForm.class_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">Pilih Kelas</option>
                                    <option v-for="cls in classes" :key="cls.id" :value="cls.id">
                                        {{ cls.class_name }}
                                    </option>
                                </select>
                            </div>
                            <div class="flex gap-3 pt-4">
                                <button type="submit"
                                    class="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                                    Assign
                                </button>
                                <button type="button" @click="closeAssignModal"
                                    class="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </transition>

            <!-- Remove Modal -->
            <transition name="fade">
                <div v-if="showRemoveModal" class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"></div>
            </transition>
            <transition name="slide">
                <div v-if="showRemoveModal && selectedTeacherClass"
                    class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-lg font-semibold text-gray-800 dark:text-white">
                                Hapus Assign Guru
                            </h2>
                            <button @click="closeRemoveModal"
                                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <form @submit.prevent="handleRemove" class="space-y-4 p-6">
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Guru
                                </label>
                                <input type="text" :value="selectedTeacherClass.username" disabled
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-gray-100 px-3.5 py-2 text-sm text-gray-600 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400" />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Pilih Kelas yang Ingin Dihapus
                                </label>
                                <select v-model="removeForm.class_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">Pilih Kelas</option>
                                    <option v-for="cls in selectedTeacherClass.classes" :key="cls.id" :value="cls.id">
                                        {{ cls.class_name }}
                                    </option>
                                </select>
                            </div>
                            <div class="flex gap-3 pt-4">
                                <button type="submit"
                                    class="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-3 focus:ring-red-500/10">
                                    Hapus
                                </button>
                                <button type="button" @click="closeRemoveModal"
                                    class="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </transition>

            <!-- Table -->
            <div class="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                <div class="max-w-full overflow-x-auto custom-scrollbar">
                    <div v-if="loading" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Memuat data...</p>
                    </div>
                    <div v-else-if="teacherClasses.length === 0" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Tidak ada data teacher-class</p>
                    </div>
                    <table v-else class="min-w-full">
                        <thead>
                            <tr class="border-b border-gray-200 dark:border-gray-700">
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">No</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Nama Guru</p>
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
                            <tr v-for="(tc, index) in teacherClasses" :key="tc.id"
                                class="border-t border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50">
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ index + 1 }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span class="block font-medium text-gray-800 text-sm dark:text-white/90">
                                        {{ tc.username }}
                                    </span>
                                    <p class="text-xs text-gray-500 dark:text-gray-400">{{ tc.email }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span
                                        class="inline-block rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-400">
                                        {{ tc.subject_name }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <div v-if="tc.classes && tc.classes.length > 0" class="space-y-1">
                                        <span v-for="cls in tc.classes" :key="cls.id"
                                            class="inline-block rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-500/20 dark:text-green-400 mr-1">
                                            {{ cls.class_name }}
                                        </span>
                                    </div>
                                    <p v-else class="text-gray-400 text-sm dark:text-gray-600">-</p>
                                </td>

                                <td class="px-5 py-4 sm:px-6">
                                    <button @click="openRemoveModal(tc)"
                                        class="rounded px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15">
                                        Hapus
                                    </button>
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

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
    }
})

// State
const teacherClasses = ref([])
const teachers = ref([])
const classes = ref([])
const loading = ref(false)
const showAssignModal = ref(false)
const showRemoveModal = ref(false)
const selectedTeacherClass = ref(null)

const assignForm = reactive({
    teacher_id: '',
    class_id: ''
})

const removeForm = reactive({
    class_id: ''
})

// Modal Functions
const openAssignModal = () => {
    assignForm.teacher_id = ''
    assignForm.class_id = ''
    showAssignModal.value = true
}

const closeAssignModal = () => {
    showAssignModal.value = false
    assignForm.teacher_id = ''
    assignForm.class_id = ''
}

const openRemoveModal = (tc) => {
    selectedTeacherClass.value = tc
    removeForm.class_id = ''
    showRemoveModal.value = true
}

const closeRemoveModal = () => {
    showRemoveModal.value = false
    selectedTeacherClass.value = null
    removeForm.class_id = ''
}

// API Functions
const fetchTeacherClasses = async () => {
    loading.value = true
    try {
        const res = await api.get('/teacher-class')
        if (res.data.success) {
            teacherClasses.value = res.data.data
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: 'Gagal mengambil data teacher-class'
            })
        }
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: err.message
        })
        console.error('Error fetching teacher-class:', err)
    } finally {
        loading.value = false
    }
}

const fetchTeachers = async () => {
    try {
        const res = await api.get('/teacher')
        if (res.data.success) {
            teachers.value = res.data.data
        }
    } catch (err) {
        console.error('Error fetching teachers:', err)
    }
}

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

const handleAssign = async () => {
    if (!assignForm.teacher_id || !assignForm.class_id) {
        Swal.fire({
            icon: 'warning',
            title: 'Perhatian',
            text: 'Pilih guru dan kelas terlebih dahulu!'
        })
        return
    }

    try {
        const res = await api.post('/teacher-class/assign', {
            teacher_id: parseInt(assignForm.teacher_id),
            class_id: parseInt(assignForm.class_id)
        })

        if (res.data.success || res.data.status === 201) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Guru berhasil ditugaskan ke kelas'
            })
            closeAssignModal()
            fetchTeacherClasses()
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: res.data.message || 'Gagal assign teacher-class'
            })
        }
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || err.message
        })
        console.error('Error assigning teacher-class:', err)
    }
}

const handleRemove = async () => {
    if (!removeForm.class_id) {
        Swal.fire({
            icon: 'warning',
            title: 'Perhatian',
            text: 'Pilih kelas yang ingin dihapus!'
        })
        return
    }

    Swal.fire({
        title: 'Hapus Assign?',
        text: `Apakah Anda yakin ingin menghapus guru ${selectedTeacherClass.value.username} dari kelas ini?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.post('/teacher-class/remove', {
                    teacher_id: selectedTeacherClass.value.id,
                    class_id: parseInt(removeForm.class_id)
                })

                if (res.data.success || res.data.status === 200) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'Assign berhasil dihapus'
                    })
                    closeRemoveModal()
                    fetchTeacherClasses()
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Gagal',
                        text: res.data.message || 'Gagal menghapus assign'
                    })
                }
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || err.message
                })
                console.error('Error removing teacher-class:', err)
            }
        }
    })
}

const formatDate = (dateString) => {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }
    return new Date(dateString).toLocaleDateString('id-ID', options)
}

onMounted(() => {
    fetchTeacherClasses()
    fetchTeachers()
    fetchClasses()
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