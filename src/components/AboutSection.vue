<template>
  <section id="about" class="section-container">
    <div class="scroll-animate">
      <h2 class="section-title">
        <span class="text-accent font-code text-lg mr-2">01.</span>
        关于我
      </h2>
    </div>

    <div class="grid md:grid-cols-5 gap-12 items-center mt-8">
      <div class="md:col-span-3 scroll-animate-left">
        <p class="text-navy-200 leading-relaxed mb-4">
          你好！我是<strong class="text-navy-100">陈逸风</strong>，一名热爱技术与设计的全栈开发工程师。
          我享受从零到一构建产品的过程，对代码质量和用户体验有着近乎偏执的追求。
        </p>
        <p class="text-navy-200 leading-relaxed mb-4">
          我的主要技术栈是 <span class="accent-text">Vue/React</span> 生态和
          <span class="accent-text">Node.js/Python</span> 后端，同时也在持续探索
          AI、3D 可视化等前沿领域。我相信好的技术应该服务于产品，而不仅仅是炫技。
        </p>
        <p class="text-navy-200 leading-relaxed mb-6">
          工作之余，我喜欢参与开源项目、撰写技术博客，也热衷于在社区分享自己的经验与见解。
          目前在一家科技公司担任高级前端工程师，负责核心产品的前端架构设计与团队技术指导。
        </p>
        <div class="flex flex-wrap gap-3">
          <span
            v-for="tech in quickTechs"
            :key="tech"
            class="px-3 py-1 text-xs font-code text-accent bg-accent/5 border border-accent/20 rounded"
          >
            {{ tech }}
          </span>
        </div>
      </div>

      <div class="md:col-span-2 scroll-animate-right">
        <div class="relative group">
          <div class="absolute -inset-2 bg-accent/10 rounded-lg transition-all duration-500 group-hover:bg-accent/20 group-hover:-inset-3"></div>
          <div class="relative rounded-lg overflow-hidden border-2 border-accent/30 transition-all duration-500 group-hover:border-accent/60">
            <img
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20photo%20of%20a%20young%20asian%20male%20developer%20smiling%20casual%20office%20background&image_size=square"
              alt="陈逸风"
              class="w-full aspect-square object-cover transition-all duration-500 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-all duration-500"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const quickTechs = [
  'Vue3', 'React', 'TypeScript', 'Node.js', 'Python', 'Go',
]
</script>
