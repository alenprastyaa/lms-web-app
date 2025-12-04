<template>
    <AdminLayout>
        <div class="space-y-4">
            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Penugasan Materi</h1>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Kelola dan pantau semua penugasan
                        pembelajaran</p>
                </div>
                <button @click="openModal"
                    class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
                    <span>+</span> Assign Materi
                </button>
            </div>

            <!-- Filters -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div class="sm:col-span-2">
                    <input v-model="searchQuery" type="text" placeholder="Cari materi atau deskripsi..."
                        @input="searchAssignments"
                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 transition-colors" />
                </div>

                <select v-model.number="limit" @change="fetchAssignments"
                    class="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white transition-colors">
                    <option value="5">5 per halaman</option>
                    <option value="10">10 per halaman</option>
                    <option value="20">20 per halaman</option>
                    <option value="50">50 per halaman</option>
                </select>
            </div>

            <!-- Modal Assign -->
            <transition name="fade">
                <div v-if="showModal" class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"></div>
            </transition>

            <transition name="slide">
                <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                            <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
                                {{ editingId ? 'Edit Penugasan' : 'Tambah Penugasan Baru' }}
                            </h2>
                            <button @click="closeModal"
                                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form @submit.prevent="handleSubmit" class="space-y-4 p-6">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Materi Pembelajaran <span class="text-red-500">*</span>
                                </label>
                                <select v-model="formData.material_id"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white transition-colors"
                                    required>
                                    <option value="">-- Pilih Materi --</option>
                                    <option v-for="material in materials" :key="material.id" :value="material.id">
                                        {{ material.title }} — {{ material.teacher.user.username }} ({{
                                            material.teacher.subject.subject_name }})
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Deskripsi Tugas <span class="text-red-500">*</span>
                                </label>
                                <textarea v-model="formData.description" placeholder="Masukkan deskripsi tugas" rows="3"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 transition-colors resize-none"
                                    required></textarea>
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    URL Assignment <span class="text-red-500">*</span>
                                </label>
                                <input type="text" v-model="formData.url_assign" placeholder="https://..."
                                    class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 transition-colors"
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

                            <div class="flex gap-3 pt-2">
                                <button type="submit"
                                    class="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
                                    {{ editingId ? 'Update' : 'Assign' }}
                                </button>
                                <button type="button" @click="closeModal"
                                    class="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors">
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </transition>

            <!-- Modal Detail (List Siswa yang di-assign) -->
            <transition name="fade">
                <div v-if="showDetailModal" class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                    @click="closeDetailModal"></div>
            </transition>

            <transition name="slide">
                <div v-if="showDetailModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        class="w-full max-w-4xl rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900 max-h-[90vh] overflow-hidden flex flex-col">
                        <div
                            class="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
                            <div>
                                <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
                                    {{ selectedMaterial?.materialTitle }}
                                </h2>
                                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    {{ selectedMaterial?.teacherName }} • {{ selectedMaterial?.subjectName }}
                                </p>
                            </div>
                            <button @click="closeDetailModal"
                                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div class="overflow-y-auto p-6">
                            <div class="mb-4">
                                <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                    Siswa yang sudah di-assign ({{ selectedMaterial?.assignments.length || 0 }})
                                </h3>
                            </div>

                            <!-- List Assignments -->
                            <div class="space-y-3">
                                <div v-for="assignment in selectedMaterial?.assignments" :key="assignment.id"
                                    class="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">

                                    <div class="flex items-start justify-between mb-3">
                                        <div class="flex-1">
                                            <p class="text-xs text-gray-500 dark:text-gray-400">Ditugaskan oleh</p>
                                            <p class="text-sm font-semibold text-blue-600 dark:text-blue-400">{{
                                                getUserName(assignment.user_id) }}</p>
                                        </div>
                                        <span class="text-xs text-gray-500 dark:text-gray-400">
                                            {{ formatDate(assignment.createdAt) }}
                                        </span>
                                    </div>

                                    <div class="space-y-2 mb-3">
                                        <div>
                                            <p class="text-xs font-medium text-gray-600 dark:text-gray-400">Deskripsi:
                                            </p>
                                            <p class="text-sm text-gray-700 dark:text-gray-300">{{
                                                assignment.description || '-' }}</p>
                                        </div>
                                        <div>
                                            <p class="text-xs font-medium text-gray-600 dark:text-gray-400">URL
                                                Assignment:</p>
                                            <a :href="assignment.url_assign || '#'" target="_blank"
                                                rel="noopener noreferrer"
                                                class="text-sm text-blue-600 hover:underline dark:text-blue-400 break-all">
                                                {{ assignment.url_assign }}
                                            </a>
                                        </div>
                                    </div>

                                    <div class="flex gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                                        <button @click="openEditModal(assignment)"
                                            class="flex-1 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20 transition-colors">
                                            Edit
                                        </button>
                                        <button @click="deleteAssignment(assignment.id)"
                                            class="flex-1 px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 transition-colors">
                                            Hapus
                                        </button>
                                    </div>
                                </div>

                                <div v-if="!selectedMaterial?.assignments || selectedMaterial.assignments.length === 0"
                                    class="text-center py-8 text-gray-500 dark:text-gray-400">
                                    Belum ada siswa yang di-assign untuk materi ini
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </transition>

            <!-- Content Area -->
            <div v-if="loading"
                class="rounded-lg border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-white/[0.03]">
                <div class="flex justify-center">
                    <div class="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
                </div>
                <p class="mt-3 text-sm text-gray-500 dark:text-gray-400">Memuat data...</p>
            </div>

            <div v-else-if="groupedAssignments.length === 0"
                class="rounded-lg border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-white/[0.03]">
                <p class="text-gray-500 dark:text-gray-400">Tidak ada data penugasan materi</p>
            </div>

            <!-- Material Cards -->
            <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div v-for="group in groupedAssignments" :key="group.materialId" @click="openMaterialDetail(group)"
                    class="rounded-lg border border-gray-200 bg-white p-5 hover:shadow-lg hover:border-blue-300 cursor-pointer transition-all dark:border-gray-800 dark:bg-white/[0.03] dark:hover:border-blue-700">

                    <!-- Material Header -->
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex-1">
                            <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-2">
                                {{ group.materialTitle }}
                            </h3>
                            <div class="flex flex-wrap items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                                <span class="font-medium">{{ group.teacherName }}</span>
                                <span>•</span>
                                <span class="font-medium">{{ group.subjectName }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Stats -->
                    <div class="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div class="flex items-center gap-2">
                            <svg class="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            <span class="text-sm font-semibold text-gray-900 dark:text-white">
                                {{ group.assignments.length }} Siswa
                            </span>
                        </div>
                        <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </div>

            <!-- Pagination -->
            <div v-if="!loading && groupedAssignments.length > 0"
                class="rounded-lg border border-gray-200 bg-white px-5 py-4 dark:border-gray-800 dark:bg-white/[0.03]">
                <div class="flex items-center justify-between gap-4 flex-wrap">
                    <p class="text-xs text-gray-600 dark:text-gray-400">
                        Total <span class="font-semibold">{{ pagination.total }}</span> penugasan
                    </p>
                    <div class="flex items-center gap-1.5 flex-wrap">
                        <button @click="previousPage" :disabled="currentPage === 1"
                            class="rounded px-3 py-1.5 text-xs font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors">
                            ← Sebelum
                        </button>
                        <div class="flex gap-1">
                            <button v-for="page in pagination.total_pages" :key="page" @click="goToPage(page)"
                                :class="['rounded px-2.5 py-1.5 text-xs font-medium transition-colors', currentPage === page ? 'bg-blue-600 text-white' : 'border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800']">
                                {{ page }}
                            </button>
                        </div>
                        <button @click="nextPage" :disabled="currentPage === pagination.total_pages"
                            class="rounded px-3 py-1.5 text-xs font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors">
                            Sesudah →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { ref, reactive, computed, onMounted } from 'vue'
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

const assignments = ref([])
const materials = ref([])
const teachers = ref([])
const users = ref([])
const loading = ref(false)
const currentPage = ref(1)
const limit = ref(10)
const searchQuery = ref('')
const editingId = ref(null)
const successMessage = ref('')
const errorMessage = ref('')
const showModal = ref(false)
const showDetailModal = ref(false)
const selectedMaterial = ref(null)

const pagination = ref({
    total: 0,
    page: 1,
    limit: 10,
    total_pages: 0
})

const formData = reactive({
    material_id: '',
    description: '',
    url_assign: ''
})

const groupedAssignments = computed(() => {
    const groups = {}
    assignments.value.forEach(assignment => {
        const material = assignment.learning_material
        if (!material) return
        const materialId = material.id
        if (!groups[materialId]) {
            groups[materialId] = {
                materialId: materialId,
                materialTitle: material.title,
                teacherName: material.teacher?.user?.username || '-',
                subjectName: material.teacher?.subject?.subject_name || '-',
                assignments: []
            }
        }
        groups[materialId].assignments.push(assignment)
    })
    return Object.values(groups)
})

const fetchMaterials = async () => {
    try {
        const res = await api.get('/learning-materials')
        if (res.data.success) materials.value = res.data.data
    } catch (err) {
        console.error('Error fetching materials:', err)
    }
}

const fetchTeachers = async () => {
    try {
        const res = await api.get('/teacher-class')
        if (res.data.success) teachers.value = res.data.data
    } catch (err) {
        console.error('Error fetching teachers:', err)
    }
}

const fetchUsers = async () => {
    try {
        const res = await api.get('/user')
        if (res.data.success) users.value = res.data.data
    } catch (err) {
        console.error('Error fetching users:', err)
    }
}

const fetchAssignments = async () => {
    loading.value = true
    errorMessage.value = ''
    try {
        const params = { page: currentPage.value, limit: limit.value, search: searchQuery.value }
        const res = await api.get('/assign-materials', { params })
        if (res.data.success) {
            assignments.value = res.data.data
            pagination.value = {
                total: res.data.pagination.total,
                page: res.data.pagination.page,
                limit: res.data.pagination.limit,
                total_pages: res.data.pagination.totalPages
            }
        } else {
            errorMessage.value = 'Gagal mengambil data penugasan'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error fetching assignments:', err)
    } finally {
        loading.value = false
    }
}

const getUserName = (userId) => {
    const user = users.value.find(u => u.id === userId)
    return user?.username || '-'
}

const searchAssignments = () => {
    currentPage.value = 1
    fetchAssignments()
}

const openModal = () => {
    resetForm()
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const openMaterialDetail = (material) => {
    selectedMaterial.value = material
    showDetailModal.value = true
}

const closeDetailModal = () => {
    showDetailModal.value = false
    selectedMaterial.value = null
}

const openEditModal = (assignment) => {
    closeDetailModal()
    editingId.value = assignment.id
    formData.material_id = assignment.material_id
    formData.description = assignment.description
    formData.url_assign = assignment.url_assign
    showModal.value = true
}

const resetForm = () => {
    editingId.value = null
    formData.material_id = ''
    formData.description = ''
    formData.url_assign = ''
    errorMessage.value = ''
    successMessage.value = ''
}

const handleSubmit = async () => {
    if (!formData.material_id || !formData.description || !formData.url_assign) {
        errorMessage.value = 'Semua field harus diisi!'
        return
    }
    errorMessage.value = ''
    successMessage.value = ''
    if (editingId.value) {
        await updateAssignment(editingId.value)
    } else {
        await createAssignment()
    }
}

const createAssignment = async () => {
    try {
        const payload = { material_id: formData.material_id, description: formData.description, url_assign: formData.url_assign }
        const res = await api.post('/assign-materials', payload)
        if (res.data.success) {
            Swal.fire({ icon: 'success', title: 'Berhasil', text: 'Penugasan materi berhasil ditambahkan' })
            closeModal()
            fetchAssignments()
        } else {
            errorMessage.value = res.data.message || 'Gagal menambahkan penugasan'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error creating assignment:', err)
    }
}

const updateAssignment = async (id) => {
    try {
        const payload = { material_id: formData.material_id, description: formData.description, url_assign: formData.url_assign }
        const res = await api.put(`/assign-materials/${id}`, payload)
        if (res.data.success) {
            Swal.fire({ icon: 'success', title: 'Berhasil', text: 'Penugasan materi berhasil diperbarui' })
            closeModal()
            fetchAssignments()
        } else {
            errorMessage.value = res.data.message || 'Gagal memperbarui penugasan'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error updating assignment:', err)
    }
}

const deleteAssignment = async (id) => {
    Swal.fire({
        title: 'Hapus Penugasan?',
        text: 'Apakah Anda yakin ingin menghapus penugasan ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/assign-materials/${id}`)
                if (res.data.success) {
                    Swal.fire({ icon: 'success', title: 'Berhasil', text: 'Penugasan berhasil dihapus' })
                    fetchAssignments()
                    if (selectedMaterial.value) {
                        const updatedMaterial = groupedAssignments.value.find(g => g.materialId === selectedMaterial.value.materialId)
                        if (updatedMaterial) {
                            selectedMaterial.value = updatedMaterial
                        } else {
                            closeDetailModal()
                        }
                    }
                } else {
                    Swal.fire({ icon: 'error', title: 'Gagal', text: res.data.message || 'Gagal menghapus penugasan' })
                }
            } catch (err) {
                Swal.fire({ icon: 'error', title: 'Gagal', text: err.response?.data?.message || 'Gagal menghapus penugasan' })
                console.error('Error deleting assignment:', err)
            }
        }
    })
}

const formatDate = (dateString) => {
    if (!dateString) return '-'
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

const previousPage = () => {
    if (currentPage.value > 1) {
        currentPage.value--
        fetchAssignments()
    }
}

const nextPage = () => {
    if (currentPage.value < pagination.value.total_pages) {
        currentPage.value++
        fetchAssignments()
    }
}

const goToPage = (page) => {
    currentPage.value = page
    fetchAssignments()
}

onMounted(() => {
    fetchMaterials()
    fetchTeachers()
    fetchUsers()
    fetchAssignments()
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