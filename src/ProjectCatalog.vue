<script setup>
import { computed, ref } from 'vue'
import { asset, projects } from './projects.js'

const selected = ref('')
const categories = [...new Set(projects.map(project => project.category))]
const visibleProjects = computed(() => selected.value
  ? projects.filter(project => project.category === selected.value)
  : projects)
</script>

<template>
  <section id="catalogo" class="section">
    <div class="wrap">
      <h2>Proyectos de visión artificial</h2>
      <label class="catalog-filter">
        Filtrar por aplicación
        <select v-model="selected">
          <option value="">Todas las aplicaciones</option>
          <option v-for="category in categories" :key="category">{{ category }}</option>
        </select>
      </label>
      <div class="project-grid">
        <article v-for="project in visibleProjects" :key="project.slug" class="project-card">
          <RouterLink :to="{ name: 'proyecto', params: { slug: project.slug } }">
            <img :src="asset(project.gallery[0].file)" alt="" loading="lazy" />
            <div class="project-card-body">
              <p class="project-category">{{ project.category }}</p>
              <h3>{{ project.title }}</h3>
              <p v-if="project.status" class="project-status">{{ project.status }}</p>
              <p>{{ project.summary }}</p>
              <span class="text-link">Ver proyecto</span>
            </div>
          </RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>
