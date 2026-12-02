import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'
import { projectBySlug } from './projects.js'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', meta: { title: 'Inteligencia artificial para la industria' } },
    { path: '/proyectos', name: 'proyectos', meta: { title: 'Proyectos de IA industrial' } },
    { path: '/tecnologia', redirect: { name: 'proyectos', hash: '' } },
    { path: '/proyectos/:slug', name: 'proyecto', meta: { title: 'Proyecto no encontrado' } },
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
      if (target && to.hash === '#contenido') target.focus({ preventScroll: true })
      if (target) {
        const headerHeight = document.querySelector('.header')?.offsetHeight ?? 0
        return { el: target, top: headerHeight + 16 }
      }
    }
    if (to.name === 'contacto' && from.name === 'contacto') return false
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const project = projectBySlug.get(to.params.slug)
  document.title = `${project?.title ?? to.meta.title} | DCS Contractors`
})

const app = createApp(App)
app.use(router)
router.isReady().then(() => app.mount('#app'))
