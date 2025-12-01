<template>
    <AdminLayout>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Materi Pembelajaran</h1>
                <button @click="openModal"
                    class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                    + Tambah Materi
                </button>
            </div>

            <div class="flex flex-col sm:flex-row gap-6">
                <div class="w-full sm:w-2/3">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Cari Materi
                    </label>
                    <input v-model="searchQuery" type="text" placeholder="Cari judul atau deskripsi..."
                        @input="searchMaterials"
                        class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500" />
                </div>

                <div class="w-full sm:w-1/3">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Item Per Halaman
                    </label>
                    <select v-model.number="limit" @change="fetchMaterials"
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
                                {{ editingId ? 'Edit Materi Pembelajaran' : 'Tambah Materi Pembelajaran Baru' }}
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
                                    Guru <span class="text-red-500">*</span>
                                </label>
                                <select v-model.number="formData.teacher_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Guru --</option>
                                    <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.id">
                                        {{ teacher.username }} ({{ teacher.subject_name }})
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Kelas <span class="text-red-500">*</span>
                                </label>
                                <select v-model.number="formData.class_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Kelas --</option>
                                    <option v-for="cls in getTeacherClasses()" :key="cls.id" :value="cls.id">
                                        {{ cls.class_name }}
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Judul Materi <span class="text-red-500">*</span>
                                </label>
                                <input type="text" v-model="formData.title" placeholder="Masukkan judul materi"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                                    required />
                            </div>

                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Deskripsi
                                </label>
                                <textarea v-model="formData.description" placeholder="Masukkan deskripsi materi"
                                    rows="3"
                                    class="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"></textarea>
                            </div>

                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    URL Materi <span class="text-red-500">*</span>
                                </label>
                                <input type="text" v-model="formData.url_material"
                                    placeholder="Masukkan URL atau link materi"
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
                <div class="max-w-full overflow-x-auto">
                    <div v-if="loading" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Memuat data...</p>
                    </div>

                    <div v-else-if="materials.length === 0" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Tidak ada data materi pembelajaran</p>
                    </div>

                    <table v-else class="min-w-full">
                        <thead>
                            <tr class="border-b border-gray-200 dark:border-gray-700">
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">ID</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Judul</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Guru</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Kelas</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Deskripsi</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Link Materi</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Aksi</p>
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr v-for="material in materials" :key="material.id"
                                class="border-t border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50">
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ material.id }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span class="block font-medium text-gray-800 text-sm dark:text-white/90">
                                        {{ material.title }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">
                                        {{ material.teacher?.user?.username || '-' }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">
                                        {{ getClassName(material.class_id) }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400 line-clamp-2">
                                        {{ material.description || '-' }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400 line-clamp-2">
                                        <a :href="material.url_material || '#'" class="text-blue-500 hover:underline"
                                            target="_blank" rel="noopener noreferrer">
                                            {{ material.url_material || '-' }}
                                        </a>
                                    </p>
                                </td>

                                <td class="px-5 py-4 sm:px-6">
                                    <div class="flex gap-2">
                                        <button @click="openEditModal(material)"
                                            class="rounded px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/15">
                                            Edit
                                        </button>
                                        <button @click="deleteMaterial(material.id)"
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
                            <span class="font-medium">{{ pagination.total }}</span> materi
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

const materials = ref([])
const teachers = ref([])
const classes = ref([])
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
    teacher_id: '',
    class_id: '',
    title: '',
    description: '',
    url_material: ''
})

const fetchTeachers = async () => {
    try {
        const res = await api.get('/teacher-class')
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

const getClassName = (classId) => {
    const classObj = classes.value.find(cls => cls.id === classId)
    return classObj ? classObj.class_name : 'Tidak Diketahui'
}

const fetchMaterials = async () => {
    loading.value = true
    errorMessage.value = ''

    try {
        const params = {
            page: currentPage.value,
            limit: limit.value,
            search: searchQuery.value
        }

        const res = await api.get('/learning-materials', { params })

        if (res.data.success) {
            materials.value = res.data.data
            pagination.value = {
                total: res.data.pagination.total,
                page: res.data.pagination.page,
                limit: res.data.pagination.limit,
                total_pages: res.data.pagination.totalPages
            }
        } else {
            errorMessage.value = 'Gagal mengambil data materi pembelajaran'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error fetching materials:', err)
    } finally {
        loading.value = false
    }
}

const getTeacherClasses = () => {
    if (!formData.teacher_id) return []
    const teacher = teachers.value.find(t => t.id === formData.teacher_id)
    return teacher?.classes || []
}

const searchMaterials = () => {
    currentPage.value = 1
    fetchMaterials()
}

const openModal = () => {
    resetForm()
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const openEditModal = (material) => {
    editingId.value = material.id
    formData.teacher_id = material.teacher_id
    formData.class_id = material.class_id
    formData.title = material.title
    formData.description = material.description || ''
    formData.url_material = material.url_material
    showModal.value = true
}

const resetForm = () => {
    editingId.value = null
    formData.teacher_id = ''
    formData.class_id = ''
    formData.title = ''
    formData.description = ''
    formData.url_material = ''
    errorMessage.value = ''
    successMessage.value = ''
}

const handleSubmit = async () => {
    if (!formData.teacher_id || !formData.class_id || !formData.title || !formData.url_material) {
        errorMessage.value = 'Guru, Kelas, Judul, dan URL Materi harus diisi!'
        return
    }

    errorMessage.value = ''
    successMessage.value = ''

    if (editingId.value) {
        await updateMaterial(editingId.value)
    } else {
        await createMaterial()
    }
}

const createMaterial = async () => {
    try {
        const payload = {
            teacher_id: formData.teacher_id,
            class_id: formData.class_id,
            title: formData.title,
            description: formData.description,
            url_material: formData.url_material
        }

        const res = await api.post('/learning-materials', payload)

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Materi pembelajaran berhasil ditambahkan'
            })
            closeModal()
            fetchMaterials()
        } else {
            errorMessage.value = res.data.message || 'Gagal menambahkan materi'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error creating material:', err)
    }
}

const updateMaterial = async (id) => {
    try {
        const payload = {
            teacher_id: formData.teacher_id,
            class_id: formData.class_id,
            title: formData.title,
            description: formData.description,
            url_material: formData.url_material
        }

        const res = await api.put(`/learning-materials/${id}`, payload)

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Materi pembelajaran berhasil diperbarui'
            })
            closeModal()
            fetchMaterials()
        } else {
            errorMessage.value = res.data.message || 'Gagal memperbarui materi'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error updating material:', err)
    }
}

const deleteMaterial = async (id) => {
    Swal.fire({
        title: 'Hapus Materi?',
        text: 'Apakah Anda yakin ingin menghapus materi pembelajaran ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/learning-materials/${id}`)

                if (res.data.success) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'Materi pembelajaran berhasil dihapus'
                    })
                    fetchMaterials()
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Gagal',
                        text: res.data.message || 'Gagal menghapus materi'
                    })
                }
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || 'Gagal menghapus materi'
                })
                console.error('Error deleting material:', err)
            }
        }
    })
}

const previousPage = () => {
    if (currentPage.value > 1) {
        currentPage.value--
        fetchMaterials()
    }
}

const nextPage = () => {
    if (currentPage.value < pagination.value.total_pages) {
        currentPage.value++
        fetchMaterials()
    }
}

const goToPage = (page) => {
    currentPage.value = page
    fetchMaterials()
}

onMounted(() => {
    fetchTeachers()
    fetchClasses()
    fetchMaterials()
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

.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>