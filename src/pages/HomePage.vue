<template>
  <div>
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <PortfolioSection @open-project="handleOpenProject" />
    <TimelineSection />
    <ContactSection />
    <FooterSection />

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
        <p class="text-navy-200 leading-relaxed mb-4">{{ selectedProject.detail }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in selectedProject.tags"
            :key="tag"
            class="text-xs font-code text-accent/80 px-3 py-1 bg-accent/5 border border-accent/20 rounded"
          >
            {{ tag }}
          </span>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import PortfolioSection from '@/components/PortfolioSection.vue'
import TimelineSection from '@/components/TimelineSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import FooterSection from '@/components/FooterSection.vue'
import type { Project } from '@/data/portfolio'

useScrollAnimation()

const dialogVisible = ref(false)
const selectedProject = ref<Project | null>(null)

function handleOpenProject(project: Project) {
  selectedProject.value = project
  dialogVisible.value = true
}
</script>

<style>
.project-dialog .el-dialog {
  background-color: #112240 !important;
  border: 1px solid #233554 !important;
  border-radius: 12px !important;
}

.project-dialog .el-dialog__header {
  border-bottom: 1px solid #233554 !important;
  padding: 16px 24px !important;
}

.project-dialog .el-dialog__title {
  color: #ccd6f6 !important;
  font-family: 'Playfair Display', serif !important;
  font-size: 1.25rem !important;
}

.project-dialog .el-dialog__body {
  padding: 24px !important;
}

.project-dialog .el-dialog__headerbtn .el-dialog__close {
  color: #8892b0 !important;
}

.project-dialog .el-dialog__headerbtn:hover .el-dialog__close {
  color: #64ffda !important;
}
</style>
