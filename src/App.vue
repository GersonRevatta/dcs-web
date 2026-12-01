<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowUpRight, BrainCircuit, Building2, Factory, MapPin, Menu, Settings2, X } from 'lucide-vue-next'
import ClientesCarrusel from './ClientesCarrusel.vue'

const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref(null)
const main = ref(null)
const year = new Date().getFullYear()
const asset = (path) => import.meta.env.BASE_URL + path
const linkedin = 'https://www.linkedin.com/company/dcs-contractorssac/'
const maps = 'https://www.google.com/maps/search/?api=1&query=Pisco%2C+Ica%2C+Per%C3%BA'
const home = { name: 'inicio' }
const metal = { name: 'inicio', hash: '#estructuras' }
const ai = { name: 'tecnologia', hash: '#inteligencia-artificial' }
const team = { name: 'nosotros', hash: '#equipo' }
const contact = { name: 'contacto', params: { tab: '' } }
const location = { name: 'contacto', params: { tab: 'ubicacion' } }
const navigation = [
  { label: 'Inicio', to: home },
  { label: 'Estructuras metálicas', to: metal },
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
const examples = [
  { title: 'Visión artificial', text: 'Evaluar el uso de imágenes para apoyar inspecciones en planta.' },
  { title: 'Detección de anomalías', text: 'Identificar comportamientos fuera de lo habitual en datos operativos.' },
  { title: 'Análisis de registros', text: 'Encontrar patrones en datos históricos para apoyar decisiones.' },
]
const areas = [
  { title: 'Fabricación y montaje', icon: Building2 },
  { title: 'Inteligencia artificial', icon: BrainCircuit },
  { title: 'Operaciones industriales', icon: Factory },
]
// Asigna el nombre de una foto autorizada guardada en public/ cuando esté disponible.
const teamPhoto = ''

watch(() => route.fullPath, () => { menuOpen.value = false })
watch(() => route.name, async () => {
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
  <a class="skip" href="#contenido">Ir al contenido</a>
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
      <div :key="route.name">
        <template v-if="route.name === 'inicio'">
          <section class="hero">
            <div class="wrap">
              <div class="hero-heading">
                <div>
                  <p class="place"><MapPin :size="16" aria-hidden="true" /> Pisco, Ica, Perú</p>
                  <h1>Estructuras metálicas <span>e inteligencia artificial.</span></h1>
                </div>
                <RouterLink class="button" :to="contact">Solicitar cotización <ArrowUpRight :size="18" aria-hidden="true" /></RouterLink>
              </div>
              <div class="hero-images">
                <RouterLink class="photo-link" :to="metal">
                  <img :src="asset('taller-industrial.webp')" alt="" fetchpriority="high" />
                  <span>Fabricación y montaje <ArrowUpRight aria-hidden="true" /></span>
                </RouterLink>
                <RouterLink class="photo-link ai-photo" :to="ai">
                  <img :src="asset('ia-industrial.webp')" alt="" />
                  <span>Proyectos con IA <ArrowUpRight aria-hidden="true" /></span>
                </RouterLink>
              </div>
            </div>
          </section>
          <section id="estructuras" class="section">
            <div class="wrap split">
              <img class="feature-image" :src="asset('taller-industrial.webp')" alt="Escena ilustrativa de soldadura industrial" loading="lazy" />
              <div>
                <h2>Fabricación y montaje de estructuras metálicas</h2>
                <p>Fabricamos y montamos estructuras según los requerimientos técnicos de cada proyecto industrial.</p>
                <RouterLink class="text-link" :to="contact">Consultar por estructuras <ArrowUpRight :size="17" aria-hidden="true" /></RouterLink>
              </div>
            </div>
          </section>
          <section class="section warm">
            <div class="wrap">
              <h2>Servicios para tu operación</h2>
              <div class="cards two">
                <article><Settings2 aria-hidden="true" /><h3>Mantenimiento industrial</h3><p>Intervenciones preventivas y correctivas.</p></article>
                <article><Factory aria-hidden="true" /><h3>Automatización de procesos</h3><p>Integración de tecnología en tareas y flujos operativos.</p></article>
              </div>
            </div>
          </section>
          <ClientesCarrusel />
          <section class="team-callout">
            <div class="wrap row"><h2>El equipo detrás de cada proyecto</h2><RouterLink class="button outline" :to="team">Conoce al equipo <ArrowUpRight :size="17" aria-hidden="true" /></RouterLink></div>
          </section>
        </template>

        <template v-else-if="route.name === 'tecnologia'">
          <section id="inteligencia-artificial" class="section warm">
            <div class="wrap split">
              <div>
                <h1>Inteligencia artificial para la industria</h1>
                <p>Partimos de un problema de planta y de los datos disponibles para definir qué puede aportar la IA.</p>
                <RouterLink class="button" :to="contact">Conversemos sobre tu proyecto de IA <ArrowUpRight :size="17" aria-hidden="true" /></RouterLink>
              </div>
              <img class="feature-image" :src="asset('ia-industrial.webp')" alt="Escena ilustrativa de inspección visual y análisis de datos en planta" />
            </div>
          </section>
          <section class="section">
            <div class="wrap"><h2>Aplicaciones posibles</h2><div class="cards">
              <article v-for="example in examples" :key="example.title"><BrainCircuit aria-hidden="true" /><h3>{{ example.title }}</h3><p>{{ example.text }}</p></article>
            </div></div>
          </section>
        </template>

        <template v-else-if="route.name === 'nosotros'">
          <section class="section warm">
            <div class="wrap split">
              <div><h1>Somos DCS Contractors</h1><p>Desde Pisco, trabajamos en fabricación, montaje industrial y proyectos con inteligencia artificial.</p><RouterLink class="text-link" :to="team">Conoce al equipo <ArrowUpRight :size="17" aria-hidden="true" /></RouterLink></div>
              <figure class="division"><img :src="asset('dcs-logistica.webp')" alt="DCS Contractors, Logística y Almacén" width="269" height="211" /></figure>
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
                  <p v-else>Cuéntanos qué servicio necesitas, dónde se realizará el trabajo y cuándo quieres iniciarlo.</p>
                  <a class="button" :href="linkedin" target="_blank" rel="noopener noreferrer">Abrir LinkedIn <ArrowUpRight :size="17" aria-hidden="true" /></a>
                </template>
              </article>
            </Transition>
          </div>
        </section>

        <section v-else class="section"><div class="wrap"><h1>Página no encontrada</h1><RouterLink class="text-link" :to="home">Volver al inicio</RouterLink></div></section>
      </div>
    </Transition>
  </main>

  <footer class="footer">
    <div class="wrap row footer-cta"><h2>¿Tienes un proyecto en mente?</h2><RouterLink class="button" :to="contact">Solicitar cotización <ArrowUpRight :size="18" aria-hidden="true" /></RouterLink></div>
    <div class="wrap footer-grid">
      <div><RouterLink class="footer-logo" :to="home"><img :src="asset('dcs-logo.webp')" width="94" height="79" alt="DCS Contractors, inicio" loading="lazy" /></RouterLink><p>Estructuras metálicas e inteligencia artificial para la industria.</p></div>
      <nav aria-label="Navegación del pie de página"><h3>Navegación</h3><RouterLink v-for="item in navigation" :key="item.label" :to="item.to">{{ item.label }}</RouterLink><RouterLink :to="team">Nuestro equipo</RouterLink></nav>
      <div class="footer-links"><h3>Contacto</h3><RouterLink :to="location"><MapPin :size="16" aria-hidden="true" /> Pisco, Ica, Perú</RouterLink><RouterLink :to="contact">Consultas comerciales</RouterLink><a :href="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight :size="16" aria-hidden="true" /></a></div>
    </div>
    <div class="wrap copyright"><small>© {{ year }} DCS Contractors S.A.C.</small></div>
  </footer>
</template>
