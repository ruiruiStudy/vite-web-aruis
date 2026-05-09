<template>
  <section class="section-container">
    <div class="scroll-animate">
      <h2 class="section-title">
        <span class="text-accent font-code text-lg mr-2">04.</span>
        工作经历
      </h2>
      <p class="section-subtitle">我的职业发展历程</p>
    </div>

    <div class="relative">
      <div class="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-navy-400/50 md:-translate-x-px"></div>

      <div
        v-for="(item, index) in timeline"
        :key="index"
        class="relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0"
        :class="index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
      >
        <div
          class="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-accent border-2 border-navy
                 -translate-x-[5px] md:-translate-x-[6px] top-1 shadow-lg shadow-accent/30"
          :class="['scroll-animate', isVisible ? 'visible' : '']"
          :style="{ transitionDelay: `${index * 0.15}s` }"
        ></div>

        <div
          class="md:w-1/2 pl-8 md:pl-0"
          :class="index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'"
        >
          <div
            class="card-base card-hover"
            :class="['scroll-animate', isVisible ? 'visible' : '']"
            :style="{ transitionDelay: `${index * 0.15 + 0.1}s` }"
          >
            <span class="text-accent font-code text-sm">{{ item.period }}</span>
            <h3 class="text-navy-100 font-display font-semibold text-lg mt-1">{{ item.title }}</h3>
            <p class="text-accent/80 text-sm mt-1">{{ item.company }}</p>
            <p class="text-navy-200 text-sm mt-3 leading-relaxed">{{ item.description }}</p>
            <div class="flex flex-wrap gap-2 mt-3" :class="index % 2 === 0 ? 'md:justify-end' : ''">
              <span
                v-for="tag in item.tags"
                :key="tag"
                class="text-xs font-code text-accent/70 px-2 py-0.5 bg-accent/5 rounded"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <div class="hidden md:block md:w-1/2"></div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)

const timeline = [
  {
    period: '2022 — 至今',
    title: '高级前端工程师',
    company: '星辰科技有限公司',
    description: '负责核心产品前端架构设计，主导从 Vue2 到 Vue3 的技术迁移，搭建前端工程化体系与组件库，指导团队技术成长。',
    tags: ['Vue3', 'TypeScript', '微前端', '组件库'],
  },
  {
    period: '2020 — 2022',
    title: '全栈开发工程师',
    company: '云帆数据科技',
    description: '独立负责多个 B 端产品从 0 到 1 的全栈开发，包括数据可视化平台、内部管理系统等，使用 React + Node.js 技术栈。',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    period: '2018 — 2020',
    title: '前端开发工程师',
    company: '极光互动网络',
    description: '参与社交产品的前端开发，负责 H5 活动页与小程序开发，优化页面性能与用户体验，推动团队采用 TypeScript。',
    tags: ['Vue2', '小程序', 'TypeScript', 'Webpack'],
  },
  {
    period: '2014 — 2018',
    title: '计算机科学与技术 学士',
    company: '浙江大学',
    description: '主修计算机科学与技术，GPA 3.8/4.0。在校期间参加多次编程竞赛获奖，大三开始接触前端开发并产生浓厚兴趣。',
    tags: ['算法', '数据结构', 'Web开发', 'ACM'],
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
    { threshold: 0.1 }
  )
  const section = document.querySelector('#timeline-section')
  if (section) observer?.observe(section)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
