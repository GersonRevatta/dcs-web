import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', meta: { title: 'Estructuras metálicas e IA industrial' } },
    { path: '/tecnologia', name: 'tecnologia', meta: { title: 'Inteligencia artificial industrial' } },
    { path: '/nosotros', name: 'nosotros', meta: { title: 'Nosotros y nuestro equipo' } },
    {
      path: '/contacto/:tab(consultas|canales|ubicacion)?',
      name: 'contacto',
      meta: { title: 'Contacto' },
    },
    { path: '/:pathMatch(.*)*', name: '404', meta: { title: 'Página no encontrada' } },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      const target = document.getElementById(to.hash.slice(1))
      if (target) return { el: target, top: 92 }
    }
    if (to.name === 'contacto' && from.name === 'contacto') return false
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | DCS Contractors`
})

const app = createApp(App)
app.use(router)
router.isReady().then(() => app.mount('#app'))
