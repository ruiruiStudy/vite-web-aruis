<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-navy/90 backdrop-blur-md shadow-lg shadow-navy/50' : 'bg-transparent'"
  >
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 group">
        <div
          class="w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center
                 group-hover:bg-accent/20 group-hover:border-accent/60 transition-all duration-300"
        >
          <span class="text-accent font-display font-bold text-lg">Y</span>
        </div>
        <span class="text-navy-100 font-display font-semibold text-lg tracking-wide">
          陈逸风
        </span>
      </router-link>

      <nav class="hidden md:flex items-center gap-1">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="px-4 py-2 rounded text-sm font-body transition-all duration-300"
          :class="
            isActive(item.path)
              ? 'text-accent bg-accent/10'
              : 'text-navy-200 hover:text-accent hover:bg-accent/5'
          "
        >
          {{ item.label }}
        </router-link>
        <a
          href="/resume.pdf"
          target="_blank"
          class="ml-2 px-4 py-2 border border-accent/50 text-accent text-sm rounded
                 font-body transition-all duration-300 hover:bg-accent/10 hover:border-accent"
        >
          简历
        </a>
      </nav>

      <button
        class="md:hidden text-navy-200 hover:text-accent transition-colors p-2"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <svg
          v-if="!mobileMenuOpen"
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <transition name="mobile-menu">
      <div
        v-if="mobileMenuOpen"
        class="md:hidden bg-navy-500/95 backdrop-blur-md border-t border-navy-400/30"
      >
        <div class="px-6 py-4 flex flex-col gap-2">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="px-4 py-3 rounded text-sm font-body transition-all duration-300"
            :class="
              isActive(item.path)
                ? 'text-accent bg-accent/10'
                : 'text-navy-200 hover:text-accent hover:bg-accent/5'
            "
            @click="mobileMenuOpen = false"
          >
            {{ item.label }}
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const scrolled = ref(false)
const mobileMenuOpen = ref(false)

const menuItems = [
  { label: '主页', path: '/' },
  { label: '关于作者', path: '/about' },
  { label: '作品展示', path: '/portfolio' },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function handleScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
