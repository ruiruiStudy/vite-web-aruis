<template>
  <div class="pt-24">
    <section class="section-container">
      <div class="scroll-animate">
        <h1 class="section-title text-4xl md:text-5xl mb-2">作品展示</h1>
        <p class="section-subtitle">我参与和主导的项目合集</p>
      </div>

      <div class="flex flex-wrap gap-3 mb-10 scroll-animate" :style="{ transitionDelay: '0.2s' }">
        <button
          v-for="cat in categories"
          :key="cat"
          class="px-4 py-2 rounded text-sm font-body transition-all duration-300"
          :class="
            activeCategory === cat
              ? 'bg-accent/15 text-accent border border-accent/40'
              : 'text-navy-200 border border-navy-400/30 hover:text-accent hover:border-accent/30'
          "
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <transition-group
        name="portfolio-list"
        tag="div"
        class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="project in filteredProjects"
          :key="project.id"
          class="card-base card-hover group cursor-pointer"
          @click="openProject(project)"
        >
          <div class="relative overflow-hidden rounded-md mb-4">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div
              class="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                     flex items-center justify-center"
            >
              <span class="text-accent text-sm font-body">查看详情 →</span>
            </div>
          </div>

          <div class="flex items-center gap-2 mb-2">
            <span class="text-accent font-code text-xs px-2 py-0.5 bg-accent/5 rounded">
              {{ project.category }}
            </span>
          </div>

          <h3 class="text-navy-100 font-display font-semibold mb-2">{{ project.title }}</h3>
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
      </transition-group>
    </section>

    <el-dialog
      v-model="dialogVisible"
      :title="selectedProject?.title"
      width="680px"
      class="project-dialog"
      destroy-on-close
    >
      <template v-if="selectedProject">
        <img
          :src="selectedProject.image"
          :alt="selectedProject.title"
          class="w-full h-64 object-cover rounded-lg mb-6"
        />
        <div class="flex items-center gap-3 mb-4">
          <span class="text-accent font-code text-sm px-3 py-1 bg-accent/5 border border-accent/20 rounded">
            {{ selectedProject.category }}
          </span>
        </div>
        <p class="text-navy-200 leading-relaxed mb-6">{{ selectedProject.detail }}</p>
        <div class="flex flex-wrap gap-2 mb-6">
          <span
            v-for="tag in selectedProject.tags"
            :key="tag"
            class="text-xs font-code text-accent/80 px-3 py-1 bg-accent/5 border border-accent/20 rounded"
          >
            {{ tag }}
          </span>
        </div>
        <div class="flex gap-4">
          <a :href="selectedProject.link" class="btn-primary text-xs">
            在线预览
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          <a :href="selectedProject.github" class="btn-primary text-xs">
            源代码
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </a>
        </div>
      </template>
    </el-dialog>

    <FooterSection />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import { projects, categories, type Project } from '@/data/portfolio'
import FooterSection from '@/components/FooterSection.vue'

useScrollAnimation()

const activeCategory = ref('全部')
const dialogVisible = ref(false)
const selectedProject = ref<Project | null>(null)

const filteredProjects = computed(() => {
  if (activeCategory.value === '全部') return projects
  return projects.filter((p) => p.category === activeCategory.value)
})

function openProject(project: Project) {
  selectedProject.value = project
  dialogVisible.value = true
}
</script>

<style scoped>
.portfolio-list-enter-active,
.portfolio-list-leave-active {
  transition: all 0.4s ease;
}
.portfolio-list-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.portfolio-list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
.portfolio-list-move {
  transition: transform 0.4s ease;
}

.project-dialog :deep(.el-dialog) {
  background-color: #112240 !important;
  border: 1px solid #233554 !important;
  border-radius: 12px !important;
}
.project-dialog :deep(.el-dialog__header) {
  border-bottom: 1px solid #233554 !important;
  padding: 16px 24px !important;
}
.project-dialog :deep(.el-dialog__title) {
  color: #ccd6f6 !important;
  font-family: 'Playfair Display', serif !important;
  font-size: 1.25rem !important;
}
.project-dialog :deep(.el-dialog__body) {
  padding: 24px !important;
}
.project-dialog :deep(.el-dialog__headerbtn .el-dialog__close) {
  color: #8892b0 !important;
}
.project-dialog :deep(.el-dialog__headerbtn:hover .el-dialog__close) {
  color: #64ffda !important;
}
</style>
