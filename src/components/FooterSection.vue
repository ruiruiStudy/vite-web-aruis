<template>
  <footer class="border-t border-navy-400/30">
    <div class="max-w-6xl mx-auto px-6 py-12">
      <div class="grid md:grid-cols-3 gap-8 mb-10">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
              <span class="text-accent font-display font-bold">Y</span>
            </div>
            <span class="text-navy-100 font-display font-semibold">陈逸风</span>
          </div>
          <p class="text-navy-200 text-sm leading-relaxed">
            全栈开发工程师，热爱技术与设计。<br />
            用代码构建美好产品。
          </p>
        </div>

        <div>
          <h4 class="text-navy-100 font-display font-semibold mb-4">快速链接</h4>
          <div class="flex flex-col gap-2">
            <router-link
              v-for="link in quickLinks"
              :key="link.path"
              :to="link.path"
              class="text-navy-200 text-sm hover:text-accent transition-colors"
            >
              {{ link.label }}
            </router-link>
          </div>
        </div>

        <div>
          <h4 class="text-navy-100 font-display font-semibold mb-4">联系方式</h4>
          <div class="flex flex-col gap-2 text-sm text-navy-200">
            <span>📧 yifeng@example.com</span>
            <span>📍 杭州，中国</span>
            <span>🐙 github.com/yifengchen</span>
          </div>
        </div>
      </div>

      <div class="border-t border-navy-400/30 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-navy-300 text-xs">
          &copy; {{ new Date().getFullYear() }} 陈逸风. 使用 Vue3 + Element Plus 构建
        </p>
        <p class="text-navy-300 text-xs flex items-center gap-1">
          用
          <span class="text-accent">❤</span>
          和代码打造
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const quickLinks = [
  { label: '主页', path: '/' },
  { label: '关于作者', path: '/about' },
  { label: '作品展示', path: '/portfolio' },
]
</script>
