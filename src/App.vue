<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowUpRight, BrainCircuit, Factory, MapPin, Menu, X } from 'lucide-vue-next'
import ClientesCarrusel from './ClientesCarrusel.vue'
import ProjectCatalog from './ProjectCatalog.vue'
import ProjectDetail from './ProjectDetail.vue'
import { asset, projectBySlug, projects } from './projects.js'

const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref(null)
const main = ref(null)
const year = new Date().getFullYear()
const linkedin = 'https://www.linkedin.com/company/dcs-contractorssac/'
const maps = 'https://www.google.com/maps/search/?api=1&query=Pisco%2C+Ica%2C+Per%C3%BA'
const home = { name: 'inicio' }
const ai = { name: 'proyectos' }
const currentProject = computed(() => projectBySlug.get(route.params.slug))
const team = { name: 'nosotros', hash: '#equipo' }
const contact = { name: 'contacto', params: { tab: '' } }
const location = { name: 'contacto', params: { tab: 'ubicacion' } }
const navigation = [
  { label: 'Inicio', to: home },
  { label: 'Proyectos con IA', to: ai, featured: true },
  { label: 'Clientes', to: { name: 'inicio', hash: '#clientes' } },
  { label: 'Nosotros', to: { name: 'nosotros' } },
]
const tabs = [
  { id: 'consultas', label: 'Consultas comerciales', to: contact },
  { id: 'canales', label: 'Canales de atención', to: { name: 'contacto', params: { tab: 'canales' } } },
  { id: 'ubicacion', label: 'Ubicación', to: location },
]
const activeTab = computed(() => route.params.tab || 'consultas')
const areas = [
  { title: 'Visión artificial', icon: BrainCircuit },
  { title: 'Integración industrial', icon: Factory },
]
// Asigna el nombre de una foto autorizada guardada en public/ cuando esté disponible.
const teamPhoto = ''

watch(() => route.fullPath, () => { menuOpen.value = false })
watch(() => [route.name, route.params.slug], async () => {
  await nextTick()
  if (!route.hash) main.value?.focus({ preventScroll: true })
})
function closeMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}
</script>

<template>
  <RouterLink class="skip" :to="{ hash: '#contenido' }">Ir al contenido</RouterLink>
  <header class="header" @keydown.esc="closeMenu">
    <div class="wrap header-row">
      <RouterLink :to="home" class="brand" @click="menuOpen = false">
        <img :src="asset('dcs-logo.webp')" width="94" height="79" alt="DCS Contractors, inicio" />
      </RouterLink>
      <button ref="menuButton" class="menu" type="button" aria-controls="nav" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
        <X v-if="menuOpen" :size="20" aria-hidden="true" /><Menu v-else :size="20" aria-hidden="true" />
        {{ menuOpen ? 'Cerrar' : 'Menú' }}
      </button>
      <nav id="nav" class="nav" :class="{ open: menuOpen }" aria-label="Navegación principal">
        <RouterLink v-for="item in navigation" :key="item.label" :to="item.to" :class="{ featured: item.featured }" @click="menuOpen = false">{{ item.label }}</RouterLink>
        <RouterLink class="button" :to="contact" @click="menuOpen = false">Contáctanos <ArrowUpRight :size="17" aria-hidden="true" /></RouterLink>
      </nav>
    </div>
  </header>

  <main id="contenido" ref="main" tabindex="-1">
    <Transition name="page" appear>
      <div :key="currentProject?.slug ?? route.name">
        <template v-if="route.name === 'inicio'">
          <section class="hero">
            <div class="wrap">
              <div class="hero-heading">
                <div>
                  <p class="place"><MapPin :size="16" aria-hidden="true" /> Pisco, Ica, Perú</p>
                  <h1>Inteligencia artificial <span>para la industria.</span></h1>
                  <p class="hero-intro">Desarrollamos sistemas de visión artificial para seguridad, trazabilidad y control de procesos en planta.</p>
                </div>
                <RouterLink class="button" :to="ai">Explorar proyectos</RouterLink>
              </div>
              <div class="hero-images">
                <RouterLink v-for="project in [projects[0], projects[3]]" :key="project.slug"
                  class="photo-link" :to="{ name: 'proyecto', params: { slug: project.slug } }">
                  <img :src="asset(project.gallery[0].file)" alt="" fetchpriority="high" />
                  <span>{{ project.title }}</span>
                </RouterLink>
              </div>
            </div>
          </section>
          <ProjectCatalog />
          <ClientesCarrusel />
          <section class="team-callout">
            <div class="wrap row"><h2>El equipo detrás de cada proyecto</h2><RouterLink class="button outline" :to="team">Conoce al equipo <ArrowUpRight :size="17" aria-hidden="true" /></RouterLink></div>
          </section>
        </template>

        <template v-else-if="route.name === 'proyectos'">
          <section class="hero">
            <div class="wrap">
              <h1>Proyectos de IA industrial</h1>
              <p class="hero-intro">Explora aplicaciones de visión artificial en procesos de planta.</p>
            </div>
          </section>
          <ProjectCatalog />
        </template>

        <ProjectDetail v-else-if="currentProject" :project="currentProject" />

        <template v-else-if="route.name === 'nosotros'">
          <section class="section warm">
            <div class="wrap split">
              <div><h1>Somos DCS Contractors</h1><p>Desde Pisco, desarrollamos soluciones de inteligencia artificial a medida para la industria minera, siderúrgica y cementera.</p><RouterLink class="text-link" :to="team">Conoce al equipo <ArrowUpRight :size="17" aria-hidden="true" /></RouterLink></div>
              <figure class="division"><img :src="asset('dcs-logistica.webp')" alt="DCS Contractors, Logística y Almacén" width="269" height="211" /></figure>
            </div>
          </section>
          <section class="section">
            <div class="wrap">
              <h2>Misión, visión y valores</h2>
              <div class="cards">
                <article><h3>Misión</h3><p>Mejorar la eficiencia de los procesos industriales e impulsar su transformación digital con inteligencia artificial.</p></article>
                <article><h3>Visión</h3><p>Ser un aliado de la industria en la toma de decisiones estratégicas mediante soluciones de IA que aporten valor a la operación.</p></article>
                <article><h3>Valores</h3><p>Honestidad, impacto, seguridad y privacidad.</p></article>
              </div>
            </div>
          </section>
          <section id="equipo" class="section">
            <div class="wrap">
              <h2>Nuestro equipo</h2>
              <img v-if="teamPhoto" class="feature-image team-image" :src="asset(teamPhoto)" alt="Equipo de DCS Contractors" loading="lazy" />
              <div class="cards"><article v-for="area in areas" :key="area.title"><component :is="area.icon" aria-hidden="true" /><h3>{{ area.title }}</h3></article></div>
            </div>
          </section>
        </template>

        <section v-else-if="route.name === 'contacto'" class="section warm">
          <div class="wrap">
            <h1>Hablemos de tu proyecto</h1>
            <nav class="contact-tabs" aria-label="Pestañas de contacto">
              <RouterLink v-for="tab in tabs" :key="tab.id" :to="tab.to" custom v-slot="{ href, navigate }">
                <a :href="href" :aria-current="activeTab === tab.id ? 'page' : undefined" @click="navigate">{{ tab.label }}</a>
              </RouterLink>
            </nav>
            <Transition name="tab" mode="out-in">
              <article :key="activeTab" class="contact-panel">
                <template v-if="activeTab === 'ubicacion'">
                  <h2>Pisco, Ica, Perú</h2><p>Nuestra oficina principal se encuentra en Pisco.</p>
                  <a class="button" :href="maps" target="_blank" rel="noopener noreferrer">Ver Pisco en el mapa <ArrowUpRight :size="17" aria-hidden="true" /></a>
                </template>
                <template v-else>
                  <h2>{{ activeTab === 'canales' ? 'Canales de atención' : 'Consultas comerciales' }}</h2>
                  <p v-if="activeTab === 'canales'">Encuéntranos en el perfil corporativo de DCS Contractors.</p>
                  <p v-else>Cuéntanos qué proceso quieres mejorar, en qué planta y qué necesitas detectar, medir o automatizar.</p>
                  <a class="button" :href="linkedin" target="_blank" rel="noopener noreferrer">Abrir LinkedIn <ArrowUpRight :size="17" aria-hidden="true" /></a>
                </template>
              </article>
            </Transition>
          </div>
        </section>

        <section v-else class="section"><div class="wrap"><h1>{{ route.name === 'proyecto' ? 'Proyecto no encontrado' : 'Página no encontrada' }}</h1><RouterLink class="text-link" :to="route.name === 'proyecto' ? ai : home">{{ route.name === 'proyecto' ? 'Volver a los proyectos' : 'Volver al inicio' }}</RouterLink></div></section>
      </div>
    </Transition>
  </main>

  <footer class="footer">
    <div class="wrap row footer-cta"><h2>¿Tienes un proyecto en mente?</h2><RouterLink class="button" :to="contact">Solicitar cotización <ArrowUpRight :size="18" aria-hidden="true" /></RouterLink></div>
    <div class="wrap footer-grid">
      <div><RouterLink class="footer-logo" :to="home"><img :src="asset('dcs-logo.webp')" width="94" height="79" alt="DCS Contractors, inicio" loading="lazy" /></RouterLink><p>Visión artificial e inteligencia artificial aplicada a procesos industriales.</p></div>
      <nav aria-label="Navegación del pie de página"><h3>Navegación</h3><RouterLink v-for="item in navigation" :key="item.label" :to="item.to">{{ item.label }}</RouterLink><RouterLink :to="team">Nuestro equipo</RouterLink></nav>
      <div class="footer-links"><h3>Contacto</h3><RouterLink :to="location"><MapPin :size="16" aria-hidden="true" /> Pisco, Ica, Perú</RouterLink><RouterLink :to="contact">Consultas comerciales</RouterLink><a :href="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight :size="16" aria-hidden="true" /></a></div>
    </div>
    <div class="wrap copyright"><small>© {{ year }} DCS Contractors S.A.C.</small></div>
  </footer>
</template>
