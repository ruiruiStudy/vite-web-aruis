<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <canvas ref="canvasRef" class="absolute inset-0 w-full h-full" />

    <div class="relative z-10 text-center px-6 max-w-4xl mx-auto">
      <p
        class="text-accent font-code text-sm md:text-base mb-4 tracking-wider"
        :class="mounted ? 'animate-fade-in' : 'opacity-0'"
      >
        你好，我是
      </p>
      <h1
        class="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-navy-100 mb-4"
        :class="mounted ? 'animate-fade-in-up' : 'opacity-0'"
        :style="{ animationDelay: '0.2s' }"
      >
        陈逸风
      </h1>
      <h2
        class="font-display text-2xl md:text-4xl lg:text-5xl font-semibold text-navy-200 mb-8"
        :class="mounted ? 'animate-fade-in-up' : 'opacity-0'"
        :style="{ animationDelay: '0.4s' }"
      >
        <span class="typewriter">{{ displayedText }}</span>
        <span class="typewriter-cursor text-accent">|</span>
      </h2>
      <p
        class="text-navy-200 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        :class="mounted ? 'animate-fade-in-up' : 'opacity-0'"
        :style="{ animationDelay: '0.6s' }"
      >
        热衷于构建优雅且高性能的 Web 应用，专注于前端工程化与用户体验设计。
        用代码将创意变为现实，让技术为产品赋能。
      </p>
      <div
        class="flex flex-wrap justify-center gap-4"
        :class="mounted ? 'animate-fade-in-up' : 'opacity-0'"
        :style="{ animationDelay: '0.8s' }"
      >
        <router-link to="/portfolio" class="btn-filled">
          查看作品
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </router-link>
        <router-link to="/about" class="btn-primary">
          了解更多
        </router-link>
      </div>
    </div>

    <div
      class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
      :class="mounted ? 'animate-fade-in' : 'opacity-0'"
      :style="{ animationDelay: '1.2s' }"
    >
      <a href="#about" class="text-navy-200 hover:text-accent transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const mounted = ref(false)
const displayedText = ref('')
let animationFrameId = 0

const phrases = ['全栈开发工程师', 'UI/UX 设计爱好者', '开源贡献者', '终身学习者']
let phraseIndex = 0
let charIndex = 0
let isDeleting = false
let typingTimer: ReturnType<typeof setTimeout> | null = null

function typeEffect() {
  const currentPhrase = phrases[phraseIndex]

  if (!isDeleting) {
    displayedText.value = currentPhrase.substring(0, charIndex + 1)
    charIndex++
    if (charIndex === currentPhrase.length) {
      isDeleting = true
      typingTimer = setTimeout(typeEffect, 2000)
      return
    }
    typingTimer = setTimeout(typeEffect, 120)
  } else {
    displayedText.value = currentPhrase.substring(0, charIndex - 1)
    charIndex--
    if (charIndex === 0) {
      isDeleting = false
      phraseIndex = (phraseIndex + 1) % phrases.length
      typingTimer = setTimeout(typeEffect, 500)
      return
    }
    typingTimer = setTimeout(typeEffect, 60)
  }
}

function initParticles() {
  const canvas = canvasRef.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = (canvas.width = window.innerWidth)
  let height = (canvas.height = window.innerHeight)

  const particleCount = 60
  const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
    })
  }

  function draw() {
    if (!ctx || !canvas) return
    ctx.clearRect(0, 0, width, height)

    particles.forEach((p, i) => {
      p.x += p.vx
      p.y += p.vy

      if (p.x < 0) p.x = width
      if (p.x > width) p.x = 0
      if (p.y < 0) p.y = height
      if (p.y > height) p.y = 0

      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(100, 255, 218, ${p.opacity})`
      ctx.fill()

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[j].x - p.x
        const dy = particles[j].y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = `rgba(100, 255, 218, ${0.1 * (1 - dist / 150)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    })

    animationFrameId = requestAnimationFrame(draw)
  }

  draw()

  const handleResize = () => {
    width = canvas.width = window.innerWidth
    height = canvas.height = window.innerHeight
  }
  window.addEventListener('resize', handleResize)
}

onMounted(() => {
  mounted.value = true
  typeEffect()
  initParticles()
})

onUnmounted(() => {
  if (typingTimer) clearTimeout(typingTimer)
  cancelAnimationFrame(animationFrameId)
})
</script>

<style scoped>
.typewriter-cursor {
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>
