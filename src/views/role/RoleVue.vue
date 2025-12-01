<template>
    <AdminLayout>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Manajemen Role</h1>
                <button @click="openModal"
                    class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                    + Tambah Role Baru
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
                                {{ editingId ? 'Edit Role' : 'Tambah Role Baru' }}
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
                                    Nama Role
                                </label>
                                <input type="text" v-model="formData.role_name" placeholder="Masukkan nama role"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                                    required />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Jam Masuk
                                </label>
                                <input type="time" v-model="formData.clock_in"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Jam Keluar
                                </label>
                                <input type="time" v-model="formData.clock_out"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required />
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
                    <div v-else-if="roles.length === 0" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Tidak ada data role</p>
                    </div>
                    <table v-else class="min-w-full">
                        <thead>
                            <tr class="border-b border-gray-200 dark:border-gray-700">
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">ID</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Nama Role</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Jam Masuk</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Jam Keluar</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Dibuat</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Aksi</p>
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr v-for="role in roles" :key="role.id"
                                class="border-t border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50">
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ role.id }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span class="block font-medium text-gray-800 text-sm dark:text-white/90">
                                        {{ role.role_name }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span
                                        class="inline-block rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-500/20 dark:text-green-400">
                                        {{ role.clock_in }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span
                                        class="inline-block rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700 dark:bg-red-500/20 dark:text-red-400">
                                        {{ role.clock_out }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">
                                        {{ formatDate(role.created_at) }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <div class="flex gap-2">
                                        <button @click="openEditModal(role)"
                                            class="rounded px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/15">
                                            Edit
                                        </button>
                                        <button @click="deleteRole(role.id)"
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

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
    }
})

const roles = ref([])
const loading = ref(false)
const editingId = ref(null)
const showModal = ref(false)

const formData = reactive({
    role_name: '',
    clock_in: '',
    clock_out: ''
})

const openModal = () => {
    resetForm()
    showModal.value = true
}

const openEditModal = (role) => {
    editingId.value = role.id
    formData.role_name = role.role_name
    formData.clock_in = role.clock_in
    formData.clock_out = role.clock_out
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const fetchRoles = async () => {
    loading.value = true

    try {
        const res = await api.get('/roles')
        if (res.data.success || res.data.status === 200) {
            roles.value = res.data.data
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: 'Gagal mengambil data roles'
            })
        }
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: err.message
        })
        console.error('Error fetching roles:', err)
    } finally {
        loading.value = false
    }
}

const createRole = async () => {
    try {
        const res = await api.post('/roles', formData)

        if (res.data.success || res.data.status === 201) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Role berhasil ditambahkan'
            })
            closeModal()
            fetchRoles()
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: res.data.message || 'Gagal menambahkan role'
            })
        }
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || err.message
        })
        console.error('Error creating role:', err)
    }
}

const updateRole = async () => {
    try {
        const res = await api.put(`/roles/${editingId.value}`, formData)

        if (res.data.success || res.data.status === 200) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Role berhasil diperbarui'
            })
            closeModal()
            fetchRoles()
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: res.data.message || 'Gagal memperbarui role'
            })
        }
    } catch (err) {
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: err.response?.data?.message || err.message
        })
        console.error('Error updating role:', err)
    }
}

const deleteRole = async (id) => {
    Swal.fire({
        title: 'Hapus Role?',
        text: 'Apakah Anda yakin ingin menghapus role ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/roles/${id}`)

                if (res.data.success || res.data.status === 200) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'Role berhasil dihapus'
                    })
                    fetchRoles()
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Gagal',
                        text: res.data.message || 'Gagal menghapus role'
                    })
                }
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || err.message
                })
                console.error('Error deleting role:', err)
            }
        }
    })
}

const resetForm = () => {
    editingId.value = null
    formData.role_name = ''
    formData.clock_in = ''
    formData.clock_out = ''
}

const formatDate = (dateString) => {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }
    return new Date(dateString).toLocaleDateString('id-ID', options)
}

const handleSubmit = async () => {
    if (!formData.role_name || !formData.clock_in || !formData.clock_out) {
        Swal.fire({
            icon: 'warning',
            title: 'Perhatian',
            text: 'Semua field harus diisi!'
        })
        return
    }

    if (editingId.value) {
        await updateRole()
    } else {
        await createRole()
    }
}

onMounted(() => {
    fetchRoles()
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