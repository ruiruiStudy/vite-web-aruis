<template>
  <section class="section-container">
    <div class="scroll-animate">
      <h2 class="section-title">
        <span class="text-accent font-code text-lg mr-2">02.</span>
        技能专长
      </h2>
      <p class="section-subtitle">我所掌握和持续精进的技术领域</p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="(skill, index) in skills"
        :key="skill.name"
        class="card-base card-hover scroll-animate"
        :style="{ transitionDelay: `${index * 0.1}s` }"
      >
        <div class="flex items-center gap-3 mb-4">
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
            :class="skill.bgClass"
          >
            {{ skill.icon }}
          </div>
          <h3 class="text-navy-100 font-display font-semibold text-lg">{{ skill.name }}</h3>
        </div>
        <p class="text-navy-200 text-sm mb-4 leading-relaxed">{{ skill.description }}</p>
        <div class="space-y-3">
          <div v-for="item in skill.items" :key="item.name">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-navy-200">{{ item.name }}</span>
              <span class="text-accent font-code">{{ item.level }}%</span>
            </div>
            <div class="h-1.5 bg-navy-400 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-1000 ease-out"
                :class="skill.barClass"
                :style="{
                  width: isVisible ? `${item.level}%` : '0%',
                  transitionDelay: `${index * 0.1 + 0.3}s`,
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)

const skills = [
  {
    name: '前端开发',
    icon: '🎨',
    description: '精通现代前端技术栈，注重性能优化与用户体验',
    bgClass: 'bg-blue-500/10 text-blue-400',
    barClass: 'bg-gradient-to-r from-blue-500 to-cyan-400',
    items: [
      { name: 'Vue / React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'CSS / Tailwind', level: 88 },
    ],
  },
  {
    name: '后端开发',
    icon: '⚙️',
    description: '具备全栈能力，熟悉服务端架构设计与 API 开发',
    bgClass: 'bg-green-500/10 text-green-400',
    barClass: 'bg-gradient-to-r from-green-500 to-emerald-400',
    items: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'Python / FastAPI', level: 80 },
      { name: 'Go', level: 65 },
    ],
  },
  {
    name: 'DevOps & 工具',
    icon: '🚀',
    description: '熟悉 CI/CD 流程与云服务部署，提升团队交付效率',
    bgClass: 'bg-purple-500/10 text-purple-400',
    barClass: 'bg-gradient-to-r from-purple-500 to-pink-400',
    items: [
      { name: 'Docker / K8s', level: 78 },
      { name: 'CI/CD', level: 82 },
      { name: 'AWS / 阿里云', level: 75 },
    ],
  },
  {
    name: '数据库',
    icon: '💾',
    description: '掌握关系型与 NoSQL 数据库的设计与优化',
    bgClass: 'bg-orange-500/10 text-orange-400',
    barClass: 'bg-gradient-to-r from-orange-500 to-yellow-400',
    items: [
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 78 },
      { name: 'Redis', level: 80 },
    ],
  },
  {
    name: 'UI/UX 设计',
    icon: '✨',
    description: '具备设计思维，能独立完成产品原型与视觉设计',
    bgClass: 'bg-pink-500/10 text-pink-400',
    barClass: 'bg-gradient-to-r from-pink-500 to-rose-400',
    items: [
      { name: 'Figma', level: 80 },
      { name: '交互设计', level: 75 },
      { name: '设计系统', level: 78 },
    ],
  },
  {
    name: 'AI & 机器学习',
    icon: '🤖',
    description: '关注 AI 前沿技术，探索 AI 与产品的结合点',
    bgClass: 'bg-cyan-500/10 text-cyan-400',
    barClass: 'bg-gradient-to-r from-cyan-500 to-teal-400',
    items: [
      { name: 'Prompt Engineering', level: 85 },
      { name: 'LangChain / RAG', level: 70 },
      { name: 'PyTorch 基础', level: 55 },
    ],
  },
]

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
        }
      })
    },
    { threshold: 0.2 }
  )
  const section = document.querySelector('#skills-section')
  if (section) observer?.observe(section)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
