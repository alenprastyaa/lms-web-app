import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'Ecommerce',
      component: () => import('../views/Ecommerce.vue'),
      meta: {
        title: 'eCommerce Dashboard',
      },
    },
    {
      path: '/calendar',
      name: 'Calendar',
      component: () => import('../views/Others/Calendar.vue'),
      meta: {
        title: 'Calendar',
      },
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('../views/Others/UserProfile.vue'),
      meta: {
        title: 'Profile',
      },
    },
    {
      path: '/form-elements',
      name: 'Form Elements',
      component: () => import('../views/Forms/FormElements.vue'),
      meta: {
        title: 'Form Elements',
      },
    },
    {
      path: '/basic-tables',
      name: 'Basic Tables',
      component: () => import('../views/Tables/BasicTables.vue'),
      meta: {
        title: 'Basic Tables',
      },
    },
    {
      path: '/line-chart',
      name: 'Line Chart',
      component: () => import('../views/Chart/LineChart/LineChart.vue'),
    },
    {
      path: '/bar-chart',
      name: 'Bar Chart',
      component: () => import('../views/Chart/BarChart/BarChart.vue'),
    },
    {
      path: '/alerts',
      name: 'Alerts',
      component: () => import('../views/UiElements/Alerts.vue'),
      meta: {
        title: 'Alerts',
      },
    },
    {
      path: '/avatars',
      name: 'Avatars',
      component: () => import('../views/UiElements/Avatars.vue'),
      meta: {
        title: 'Avatars',
      },
    },
    {
      path: '/badge',
      name: 'Badge',
      component: () => import('../views/UiElements/Badges.vue'),
      meta: {
        title: 'Badge',
      },
    },

    {
      path: '/buttons',
      name: 'Buttons',
      component: () => import('../views/UiElements/Buttons.vue'),
      meta: {
        title: 'Buttons',
      },
    },

    {
      path: '/images',
      name: 'Images',
      component: () => import('../views/UiElements/Images.vue'),
      meta: {
        title: 'Images',
      },
    },
    {
      path: '/videos',
      name: 'Videos',
      component: () => import('../views/UiElements/Videos.vue'),
      meta: {
        title: 'Videos',
      },
    },
    {
      path: '/role',
      name: 'Role',
      component: () => import('../views/role/RoleVue.vue'),
      meta: {
        title: 'Roles',
      },
    },
    {
      path: '/user',
      name: 'User',
      component: () => import('../views/user/UserPage.vue'),
      meta: {
        title: 'User',
      },
    },
    {
      path: '/mapel',
      name: 'Mapel',
      component: () => import('../views/mapel/MapelPage.vue'),
      meta: {
        title: 'Mapel',
      },
    },
    {
      path: '/kelas',
      name: 'Kelas',
      component: () => import('../views/kelas/kelasPage.vue'),
      meta: {
        title: 'Kelas',
      },
    },
    {
      path: '/siswa',
      name: 'Siswa',
      component: () => import('../views/siswa/SiswaPage.vue'),
      meta: {
        title: 'Siswa',
      },
    },
    {
      path: '/guru',
      name: 'Guru',
      component: () => import('../views/guru/guruPage.vue'),
      meta: {
        title: 'Guru',
      },
    },
    {
      path: '/penugasan',
      name: 'Pengugasan',
      component: () => import('../views/Penugasan/PengugasanPage.vue'),
      meta: {
        title: 'Penugasan',
      },
    },
    {
      path: '/forum-diskusi',
      name: 'Forum Diskusi',
      component: () => import('../views/forumDiskusi/ForumDiskusi.vue'),
      meta: {
        title: 'Forum Diskusi',
      },
    },
    {
      path: '/materi-pembelajaran',
      name: 'Materi Pembelajaran',
      component: () => import('../views/materiPembelajaran/materiPembelajara.vue'),
      meta: {
        title: 'Materi Pembelajaran',
      },
    },
    {
      path: '/guru-mapel',
      name: 'Guru Mapel',
      component: () => import('../views/guruMapel/guruMapel.vue'),
      meta: {
        title: 'Guru Mata Pelajaran',
      },
    },
    {
      path: '/guru-kelas',
      name: 'Guru Kelas',
      component: () => import('../views/guruKelas/guruKelas.vue'),
      meta: {
        title: 'Guru Kelas',
      },
    },
    {
      path: '/blank',
      name: 'Blank',
      component: () => import('../views/Pages/BlankPage.vue'),
      meta: {
        title: 'Blank',
      },
    },

    {
      path: '/error-404',
      name: '404 Error',
      component: () => import('../views/Errors/FourZeroFour.vue'),
      meta: {
        title: '404 Error',
      },
    },

    {
      path: '/signin',
      name: 'Signin',
      component: () => import('../views/Auth/Signin.vue'),
      meta: {
        title: 'Signin',
      },
    },
    {
      path: '/signup',
      name: 'Signup',
      component: () => import('../views/Auth/Signup.vue'),
      meta: {
        title: 'Signup',
      },
    },
  ],
})

export default router

router.beforeEach((to, from, next) => {
  document.title = `Vue.js ${to.meta.title} | TailAdmin - Vue.js Tailwind CSS Dashboard Template`
  next()
})
