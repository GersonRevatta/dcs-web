<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const clients = [
  { name: 'Aceros Arequipa', image: 'aceros-arequipa.webp' },
  { name: 'SMI', image: 'smi.webp' },
  { name: 'IDOM', image: 'idom.webp' },
  { name: 'Minera Luren · LACASA', image: 'minera-luren.webp' },
]

const intervalMs = 3000
const logoBase = `${import.meta.env.BASE_URL}clientes/`
const current = ref(0)
const paused = ref(false)

const visibleClients = computed(() => {
  return [-1, 0, 1].map((offset) => {
    const index = (current.value + offset + clients.length) % clients.length
    return clients[index]
  })
})

let timer
let motionPreference

function schedule() {
  window.clearInterval(timer)

  if (paused.value || document.hidden) return

  timer = window.setInterval(() => {
    current.value = (current.value + 1) % clients.length
  }, intervalMs)
}

function togglePlayback() {
  paused.value = !paused.value
  schedule()
}

function syncMotionPreference(event) {
  if (event.matches) {
    paused.value = true
    schedule()
  }
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  paused.value = motionPreference.matches
  motionPreference.addEventListener('change', syncMotionPreference)
  document.addEventListener('visibilitychange', schedule)
  schedule()
})

onUnmounted(() => {
  window.clearInterval(timer)
  motionPreference?.removeEventListener('change', syncMotionPreference)
  document.removeEventListener('visibilitychange', schedule)
})
</script>

<template>
  <section
    id="clientes"
    class="section client-showcase"
    aria-labelledby="clientes-title"
  >
    <div class="wrap">
      <div class="client-showcase__heading">
        <h2 id="clientes-title">Clientes que confiaron en nosotros</h2>
        <button
          class="client-showcase__toggle"
          type="button"
          @click="togglePlayback"
        >
          {{ paused ? 'Reanudar' : 'Pausar' }}
        </button>
      </div>

      <!-- La lista accesible conserva todos los clientes mientras rotan los logos. -->
      <ul class="sr-only" role="list" aria-label="Empresas a las que brindamos servicios">
        <li v-for="client in clients" :key="client.image">
          {{ client.name }}
        </li>
      </ul>

      <div class="client-showcase__window" aria-hidden="true">
        <TransitionGroup name="client-slide" tag="ul" class="client-showcase__track">
          <li
            v-for="(client, index) in visibleClients"
            :key="client.image"
            class="client-showcase__slot"
            :class="{ 'is-center': index === 1 }"
          >
            <div class="client-showcase__logo">
              <img :src="logoBase + client.image" alt="" />
            </div>
          </li>
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>

<style scoped>
.client-showcase {
  background: var(--white, #fff);
}

.client-showcase__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin-bottom: 22px;
}

.client-showcase__toggle {
  padding: 7px 12px;
  min-height: 36px;
  border: 1px solid var(--silver, #c5cdd8);
  border-radius: 8px;
  background: var(--white, #fff);
  color: var(--graphite, #30343b);
  font-size: 0.875rem;
}

.client-showcase__toggle:hover {
  border-color: var(--rust, #b83e0a);
  color: var(--rust, #b83e0a);
}

.client-showcase__window {
  overflow: hidden;
  border-block: 1px solid var(--line, #c5cdd8);
}

.client-showcase__track {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
}

.client-showcase__slot {
  display: grid;
  place-items: center;
  min-width: 0;
  min-height: clamp(100px, 16vw, 164px);
  padding: 12px;
}

.client-showcase__logo {
  width: 100%;
  max-width: 160px;
  opacity: 0.68;
  transition: transform 550ms ease, opacity 550ms ease;
}

.client-showcase__logo img {
  display: block;
  width: 100%;
  height: clamp(42px, 7vw, 76px);
  object-fit: contain;
}

.is-center .client-showcase__logo {
  opacity: 1;
  transform: scale(1.16);
}

.client-slide-move,
.client-slide-enter-active,
.client-slide-leave-active {
  transition: transform 550ms ease, opacity 550ms ease;
}

.client-slide-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.client-slide-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(100% / 3);
}

.client-slide-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}

@media (prefers-reduced-motion: reduce) {
  .client-showcase__logo,
  .client-slide-move,
  .client-slide-enter-active,
  .client-slide-leave-active {
    transition: none;
  }
}
</style>