<template>
    <AdminLayout>
        <div class="space-y-6">
            <div class="space-y-6">
                <div class="flex items-center justify-between">
                    <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Manajemen User</h1>
                    <button @click="openModal"
                        class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500/10">
                        + Tambah User Baru
                    </button>
                </div>

                <div class="flex flex-col sm:flex-row gap-6 justify-between">
                    <div class="w-full sm:w-2/3 md:w-1/2">
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Cari User
                        </label>
                        <input v-model="searchQuery" type="text" placeholder="Cari nama atau username..."
                            @input="searchUsers"
                            class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500" />
                    </div>

                    <div class="w-full sm:w-1/3 md:w-1/4">
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Item Per Halaman
                        </label>
                        <select v-model.number="limit" @change="fetchUsers"
                            class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="20">20</option>
                            <option value="50">50</option>
                        </select>
                    </div>
                </div>
                <transition name="fade">
                </transition>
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
                                {{ editingId ? 'Edit User' : 'Tambah User Baru' }}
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
                                    Username
                                </label>
                                <input type="text" v-model="formData.username" placeholder="Masukkan username"
                                    :disabled="editingId !== null"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:disabled:bg-gray-700"
                                    required />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Email
                                </label>
                                <input type="email" v-model="formData.email" placeholder="Masukkan email"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                                    required />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Nama Lengkap
                                </label>
                                <input type="text" v-model="formData.full_name" placeholder="Masukkan nama lengkap"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500" />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Email Orang Tua
                                </label>
                                <input type="email" v-model="formData.parent_email"
                                    placeholder="Masukkan email orang tua (opsional)"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500" />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Kontak Orang Tua
                                </label>
                                <input type="text" v-model="formData.parent_contact"
                                    placeholder="Masukkan kontak orang tua (opsional)"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500" />
                            </div>
                            <div v-if="!editingId">
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Password
                                </label>
                                <input type="password" v-model="formData.password" placeholder="Masukkan password"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                                    required />
                            </div>
                            <div>
                                <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                    Role
                                </label>
                                <select v-model="formData.role_id"
                                    class="h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    required>
                                    <option value="">-- Pilih Role --</option>
                                    <option v-for="role in roles" :key="role.id" :value="role.id">
                                        {{ role.role_name }}
                                    </option>
                                </select>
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
                    <div v-else-if="users.length === 0" class="p-6 text-center">
                        <p class="text-gray-500 dark:text-gray-400">Tidak ada data user</p>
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
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Nama Lengkap</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Role</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Status</p>
                                </th>
                                <th class="px-5 py-3 text-left sm:px-6">
                                    <p class="font-medium text-gray-500 text-sm dark:text-gray-400">Aksi</p>
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr v-for="user in users" :key="user.id"
                                class="border-t border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50">
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ user.id }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span class="block font-medium text-gray-800 text-sm dark:text-white/90">
                                        @{{ user.username }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-500 text-sm dark:text-gray-400">{{ user.email }}</p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <p class="text-gray-800 text-sm dark:text-gray-300">
                                        {{ user.full_name || '-' }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span :class="[
                                        'inline-block rounded-full px-2.5 py-1 text-xs font-medium',
                                        user.role_name === 'Admin'
                                            ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'
                                            : user.role_name === 'Guru'
                                                ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400'
                                                : 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400'
                                    ]">
                                        {{ user.role_name }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <span :class="[
                                        'inline-block rounded-full px-2.5 py-1 text-xs font-medium',
                                        user.status === 'active'
                                            ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400'
                                            : 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400'
                                    ]">
                                        {{ user.status === 'active' ? 'Aktif' : 'Tidak Aktif' }}
                                    </span>
                                </td>
                                <td class="px-5 py-4 sm:px-6">
                                    <div class="flex gap-2">
                                        <button @click="openEditModal(user)"
                                            class="rounded px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/15">
                                            Edit
                                        </button>
                                        <button @click="deleteUser(user.id)"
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
                            <span class="font-medium">{{ pagination.total }}</span> user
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

const users = ref([])
const roles = ref([])
const loading = ref(false)
const currentPage = ref(1)
const limit = ref(10)
const searchQuery = ref('')
const selectedRoleId = ref('')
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
    username: '',
    email: '',
    full_name: '',
    password: '',
    role_id: '',
    parent_email: '',
    parent_contact: ''
})

const fetchRoles = async () => {
    try {
        const res = await api.get('/roles')
        if (res.data.success) {
            roles.value = res.data.data
        }
    } catch (err) {
        console.error('Error fetching roles:', err)
    }
}

const fetchUsers = async () => {
    loading.value = true
    errorMessage.value = ''

    try {
        const params = {
            page: currentPage.value,
            limit: limit.value,
            search: searchQuery.value
        }

        // Jika ada role yang dipilih, tambahkan role_name ke params
        if (selectedRoleId.value) {
            const selectedRole = roles.value.find(r => r.id == selectedRoleId.value)
            if (selectedRole) {
                params.role_name = selectedRole.role_name
            }
        }

        const res = await api.get('/user', { params })

        if (res.data.success) {
            users.value = res.data.data
            pagination.value = res.data.pagination
        } else {
            errorMessage.value = 'Gagal mengambil data user'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error fetching users:', err)
    } finally {
        loading.value = false
    }
}

const searchUsers = () => {
    currentPage.value = 1
    fetchUsers()
}

const openModal = () => {
    resetForm()
    showModal.value = true
}

const openEditModal = (user) => {
    editingId.value = user.id
    formData.username = user.username
    formData.email = user.email
    formData.full_name = user.full_name || ''
    formData.parent_email = user.parent_email || ''
    formData.parent_contact = user.parent_contact || ''
    formData.role_id = roles.value.find(r => r.role_name === user.role_name)?.id || ''
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    resetForm()
}

const createUser = async () => {
    try {
        const payload = {
            username: formData.username,
            email: formData.email,
            full_name: formData.full_name,
            password: formData.password,
            role_id: formData.role_id,
            parent_email: formData.parent_email,
            parent_contact: formData.parent_contact
        }

        const res = await api.post('/user', payload)

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'User berhasil ditambahkan'
            })
            closeModal()
            fetchUsers()
        } else {
            errorMessage.value = res.data.message || 'Gagal menambahkan user'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error creating user:', err)
    }
}

const updateUser = async (id) => {
    try {
        const payload = {
            email: formData.email,
            full_name: formData.full_name,
            role_id: formData.role_id,
            parent_email: formData.parent_email,
            parent_contact: formData.parent_contact
        }

        const res = await api.put(`/user/${id}`, payload)

        if (res.data.success) {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'User berhasil diperbarui'
            })
            closeModal()
            fetchUsers()
        } else {
            errorMessage.value = res.data.message || 'Gagal memperbarui user'
        }
    } catch (err) {
        errorMessage.value = err.response?.data?.message || 'Error: ' + err.message
        console.error('Error updating user:', err)
    }
}

const deleteUser = async (id) => {
    Swal.fire({
        title: 'Hapus User?',
        text: 'Apakah Anda yakin ingin menghapus user ini?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/user/${id}`)

                if (res.data.success) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Berhasil',
                        text: 'User berhasil dihapus'
                    })
                    fetchUsers()
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Gagal',
                        text: res.data.message || 'Gagal menghapus user'
                    })
                }
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || 'Gagal menghapus user'
                })
                console.error('Error deleting user:', err)
            }
        }
    })
}

const resetForm = () => {
    editingId.value = null
    formData.username = ''
    formData.email = ''
    formData.full_name = ''
    formData.password = ''
    formData.role_id = ''
    formData.parent_email = ''
    formData.parent_contact = ''
    errorMessage.value = ''
    successMessage.value = ''

}

const handleSubmit = async () => {
    if (!formData.username || !formData.email || !formData.role_id) {
        errorMessage.value = 'Username, email, dan role harus diisi!'
        return
    }

    if (editingId.value === null && !formData.password) {
        errorMessage.value = 'Password harus diisi!'
        return
    }

    errorMessage.value = ''
    successMessage.value = ''

    if (editingId.value) {
        await updateUser(editingId.value)
    } else {
        await createUser()
    }
}

const previousPage = () => {
    if (currentPage.value > 1) {
        currentPage.value--
        fetchUsers()
    }
}

const nextPage = () => {
    if (currentPage.value < pagination.value.total_pages) {
        currentPage.value++
        fetchUsers()
    }
}

const goToPage = (page) => {
    currentPage.value = page
    fetchUsers()
}

onMounted(() => {
    fetchRoles()
    fetchUsers()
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