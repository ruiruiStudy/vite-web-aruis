<template>
  <div class="pt-24">
    <section class="section-container">
      <div class="scroll-animate">
        <h1 class="section-title text-4xl md:text-5xl mb-2">关于作者</h1>
        <p class="section-subtitle">了解更多关于我的故事</p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-start">
        <div class="scroll-animate-left">
          <div class="relative group mb-8">
            <div class="absolute -inset-2 bg-accent/5 rounded-xl transition-all duration-500 group-hover:bg-accent/10 group-hover:-inset-3"></div>
            <img
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20male%20developer%20working%20at%20desk%20with%20monitors%20modern%20office%20warm%20lighting&image_size=landscape_16_9"
              alt="工作场景"
              class="relative w-full rounded-xl border border-navy-400/30 transition-all duration-500 group-hover:border-accent/30"
            />
          </div>
        </div>

        <div class="scroll-animate-right">
          <h2 class="text-navy-100 font-display text-2xl font-semibold mb-4">
            你好，我是<span class="accent-text">陈逸风</span>
          </h2>
          <div class="space-y-4 text-navy-200 leading-relaxed">
            <p>
              一名拥有 6 年经验的全栈开发工程师，目前居住在杭州。我对 Web 技术充满热情，
              尤其痴迷于前端工程化与用户体验的每一个细节。
            </p>
            <p>
              我相信优秀的软件不仅仅是功能的堆砌，更是设计思维与工程能力的融合。
              每一行代码都应该有其存在的意义，每一个交互都应该让用户感到愉悦。
            </p>
            <p>
              在工作之外，我是一个终身学习者。我热衷于阅读技术书籍、参加技术会议、
              参与开源社区。我相信分享知识是最好的学习方式。
            </p>
          </div>

          <div class="mt-8 grid grid-cols-2 gap-4">
            <div class="card-base text-center">
              <div class="text-3xl font-display font-bold text-accent mb-1">6+</div>
              <div class="text-navy-200 text-sm">年开发经验</div>
            </div>
            <div class="card-base text-center">
              <div class="text-3xl font-display font-bold text-accent mb-1">30+</div>
              <div class="text-navy-200 text-sm">完成项目</div>
            </div>
            <div class="card-base text-center">
              <div class="text-3xl font-display font-bold text-accent mb-1">1.2k</div>
              <div class="text-navy-200 text-sm">GitHub Stars</div>
            </div>
            <div class="card-base text-center">
              <div class="text-3xl font-display font-bold text-accent mb-1">50+</div>
              <div class="text-navy-200 text-sm">技术文章</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-container">
      <div class="scroll-animate">
        <h2 class="section-title">
          <span class="text-accent font-code text-lg mr-2">技术栈</span>
        </h2>
        <p class="section-subtitle">我日常使用和持续学习的技术</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(stack, index) in techStacks"
          :key="stack.category"
          class="card-base card-hover scroll-animate"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <div class="text-2xl mb-3">{{ stack.icon }}</div>
          <h3 class="text-navy-100 font-display font-semibold mb-3">{{ stack.category }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tech in stack.items"
              :key="tech"
              class="text-xs font-code text-accent/70 px-2 py-1 bg-accent/5 border border-accent/10 rounded
                     hover:text-accent hover:border-accent/30 transition-all cursor-default"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="section-container">
      <div class="scroll-animate">
        <h2 class="section-title">
          <span class="text-accent font-code text-lg mr-2">兴趣爱好</span>
        </h2>
        <p class="section-subtitle">代码之外的世界</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(hobby, index) in hobbies"
          :key="hobby.title"
          class="card-base card-hover group scroll-animate"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <img
            :src="hobby.image"
            :alt="hobby.title"
            class="w-full h-40 object-cover rounded-lg mb-4 transition-transform duration-500 group-hover:scale-105"
          />
          <h3 class="text-navy-100 font-display font-semibold mb-2">{{ hobby.title }}</h3>
          <p class="text-navy-200 text-sm leading-relaxed">{{ hobby.description }}</p>
        </div>
      </div>
    </section>

    <FooterSection />
  </div>
</template>

<script setup lang="ts">
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import FooterSection from '@/components/FooterSection.vue'

useScrollAnimation()

const techStacks = [
  {
    category: '前端',
    icon: '🎨',
    items: ['Vue3', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Pinia', 'Vue Router', 'Element Plus'],
  },
  {
    category: '后端',
    icon: '⚙️',
    items: ['Node.js', 'Express', 'Fastify', 'Python', 'FastAPI', 'Go', 'GraphQL', 'REST API'],
  },
  {
    category: '数据库 & 中间件',
    icon: '💾',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'Elasticsearch', 'Nginx'],
  },
  {
    category: '工具 & DevOps',
    icon: '🛠',
    items: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS', 'Figma', 'Git', 'Vitest'],
  },
]

const hobbies = [
  {
    title: '摄影',
    description: '喜欢用镜头记录城市与自然的光影变幻，尤其热爱街头摄影和风光摄影。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20photography%20city%20night%20lights%20bokeh%20artistic%20moody&image_size=landscape_16_9',
  },
  {
    title: '阅读',
    description: '广泛涉猎技术、哲学、心理学等领域，相信阅读是认知升级最有效的方式。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20reading%20nook%20with%20books%20warm%20lighting%20aesthetic%20minimal&image_size=landscape_16_9',
  },
  {
    title: '户外运动',
    description: '热爱徒步和骑行，在自然中寻找灵感与内心的平静，每年至少完成一次长距离徒步。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hiking%20mountain%20trail%20scenic%20view%20nature%20adventure%20golden%20hour&image_size=landscape_16_9',
  },
]
</script>
