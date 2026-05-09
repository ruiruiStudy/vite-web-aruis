<template>
  <section class="section-container">
    <div class="scroll-animate">
      <h2 class="section-title">
        <span class="text-accent font-code text-lg mr-2">03.</span>
        精选作品
      </h2>
      <p class="section-subtitle">部分代表性项目，更多作品请查看作品展示页</p>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="(project, index) in featuredProjects"
        :key="project.id"
        class="card-base card-hover group cursor-pointer scroll-animate"
        :style="{ transitionDelay: `${index * 0.1}s` }"
        @click="$emit('openProject', project)"
      >
        <div class="relative overflow-hidden rounded-md mb-4">
          <img
            :src="project.image"
            :alt="project.title"
            class="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div class="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <a
              :href="project.link"
              class="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center
                     text-accent hover:bg-accent/30 transition-all"
              @click.stop
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <a
              :href="project.github"
              class="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center
                     text-accent hover:bg-accent/30 transition-all"
              @click.stop
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </a>
          </div>
        </div>

        <div class="flex items-center gap-2 mb-2">
          <span class="text-accent font-code text-xs">{{ project.category }}</span>
          <span class="text-navy-300">·</span>
          <h3 class="text-navy-100 font-display font-semibold">{{ project.title }}</h3>
        </div>

        <p class="text-navy-200 text-sm leading-relaxed mb-4 line-clamp-2">
          {{ project.description }}
        </p>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in project.tags"
            :key="tag"
            class="text-xs font-code text-accent/70 px-2 py-0.5 bg-accent/5 rounded"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </div>

    <div class="text-center mt-12 scroll-animate">
      <router-link to="/portfolio" class="btn-primary">
        查看全部作品
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </router-link>
    </div>
  </section>
</template>

<script setup lang="ts">
import { projects, type Project } from '@/data/portfolio'

defineEmits<{
  openProject: [project: Project]
}>()

const featuredProjects = projects.slice(0, 3)
</script>
