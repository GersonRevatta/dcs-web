<script setup>
import { asset } from './projects.js'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article>
    <section class="hero project-hero">
      <div class="wrap">
        <RouterLink class="back-link" :to="{ name: 'proyectos' }">Todos los proyectos</RouterLink>
        <div class="split">
          <div>
            <p class="project-category">{{ project.category }}</p>
            <h1>{{ project.title }}</h1>
            <p v-if="project.status" class="project-status">{{ project.status }}</p>
            <p>{{ project.summary }}</p>
            <a v-if="project.video" class="button" :href="project.video" target="_blank" rel="noopener noreferrer">Ver video demostrativo</a>
          </div>
          <img class="project-cover" :src="asset(project.gallery[0].file)" :alt="project.gallery[0].alt"
            :width="project.gallery[0].width" :height="project.gallery[0].height" fetchpriority="high" />
        </div>
      </div>
    </section>

    <section class="section warm">
      <div class="wrap">
        <div class="split project-overview">
          <div><h2>El reto</h2><p>{{ project.challenge }}</p></div>
          <div><h2>{{ project.status ? 'La solución en desarrollo' : 'La solución' }}</h2><p>{{ project.solution }}</p></div>
        </div>
        <h2 class="metric-heading">{{ project.status ? 'Objetivos y alcance' : 'Indicadores del proyecto' }}</h2>
        <dl class="metrics">
          <div v-for="metric in project.metrics" :key="metric.label">
            <dt>{{ metric.label }}</dt>
            <dd><strong>{{ metric.value }}</strong><span>{{ metric.description }}</span></dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>{{ project.status ? 'Flujo previsto' : 'Cómo funciona' }}</h2>
        <ol class="workflow">
          <li v-for="step in project.steps" :key="step.title"><h3>{{ step.title }}</h3><p>{{ step.description }}</p></li>
        </ol>
        <section v-if="project.architecture" class="project-architecture">
          <h2>Arquitectura de control</h2>
          <div class="cards">
            <article v-for="part in project.architecture" :key="part.title">
              <h3>{{ part.title }}</h3>
              <p>{{ part.description }}</p>
            </article>
          </div>
        </section>
        <h2>Evidencias visuales</h2>
        <p v-if="project.note">{{ project.note }}</p>
        <div class="project-gallery">
          <figure v-for="photo in project.gallery" :key="photo.file">
            <a :href="asset(photo.file)" target="_blank" rel="noopener noreferrer" :aria-label="'Ampliar: ' + photo.alt">
              <img :src="asset(photo.file)" :alt="photo.alt" :width="photo.width" :height="photo.height" loading="lazy" />
            </a>
            <figcaption>{{ photo.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  </article>
</template>
