<template>
  <section class="section-container">
    <div class="scroll-animate">
      <h2 class="section-title">
        <span class="text-accent font-code text-lg mr-2">05.</span>
        联系我
      </h2>
      <p class="section-subtitle">有合作意向或想法？欢迎随时与我联系</p>
    </div>

    <div class="max-w-2xl mx-auto">
      <p class="text-navy-200 text-center leading-relaxed mb-10 scroll-animate">
        无论是项目合作、技术交流，还是单纯的闲聊，我都很乐意与你沟通。
        你可以通过以下方式联系我，我会尽快回复。
      </p>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        class="scroll-animate"
        :style="{ transitionDelay: '0.2s' }"
      >
        <div class="grid md:grid-cols-2 gap-4">
          <el-form-item label="姓名" prop="name">
            <el-input
              v-model="form.name"
              placeholder="你的姓名"
              class="custom-input"
            />
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input
              v-model="form.email"
              placeholder="your@email.com"
              class="custom-input"
            />
          </el-form-item>
        </div>
        <el-form-item label="主题" prop="subject">
          <el-input
            v-model="form.subject"
            placeholder="消息主题"
            class="custom-input"
          />
        </el-form-item>
        <el-form-item label="内容" prop="message">
          <el-input
            v-model="form.message"
            type="textarea"
            :rows="5"
            placeholder="请输入你想说的内容..."
            class="custom-input"
          />
        </el-form-item>
        <div class="text-center">
          <button type="submit" class="btn-filled" @click.prevent="handleSubmit">
            发送消息
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </el-form>

      <div class="flex justify-center gap-6 mt-12 scroll-animate" :style="{ transitionDelay: '0.4s' }">
        <a
          v-for="social in socials"
          :key="social.name"
          :href="social.link"
          target="_blank"
          class="group flex flex-col items-center gap-2 text-navy-200 hover:text-accent transition-all duration-300"
        >
          <div
            class="w-12 h-12 rounded-full border border-navy-400/50 flex items-center justify-center
                   group-hover:border-accent/50 group-hover:bg-accent/5 group-hover:shadow-lg group-hover:shadow-accent/10
                   transition-all duration-300"
          >
            <span class="text-lg">{{ social.icon }}</span>
          </div>
          <span class="text-xs font-body">{{ social.name }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'

const formRef = ref<FormInstance>()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email' as const, message: '请输入有效的邮箱地址', trigger: 'blur' },
  ],
  subject: [{ required: true, message: '请输入主题', trigger: 'blur' }],
  message: [{ required: true, message: '请输入内容', trigger: 'blur' }],
}

const socials = [
  { name: 'GitHub', icon: '🐙', link: 'https://github.com' },
  { name: '掘金', icon: '📝', link: 'https://juejin.cn' },
  { name: '知乎', icon: '💡', link: 'https://zhihu.com' },
  { name: '微信', icon: '💬', link: '#' },
  { name: '邮箱', icon: '📧', link: 'mailto:yifeng@example.com' },
]

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success('消息已发送！感谢你的来信，我会尽快回复。')
      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
    }
  })
}
</script>

<style scoped>
:deep(.custom-input .el-input__wrapper),
:deep(.custom-input .el-textarea__inner) {
  background-color: #112240 !important;
  border: 1px solid #233554 !important;
  box-shadow: none !important;
  color: #ccd6f6 !important;
  border-radius: 6px !important;
}

:deep(.custom-input .el-input__wrapper:hover),
:deep(.custom-input .el-textarea__inner:hover) {
  border-color: #64ffda !important;
}

:deep(.custom-input .el-input__wrapper.is-focus),
:deep(.custom-input .el-textarea__inner:focus) {
  border-color: #64ffda !important;
  box-shadow: 0 0 0 1px rgba(100, 255, 218, 0.2) !important;
}

:deep(.el-form-item__label) {
  color: #8892b0 !important;
  font-family: 'Noto Sans SC', sans-serif !important;
}

:deep(.el-input__inner) {
  color: #ccd6f6 !important;
}

:deep(.el-input__inner::placeholder) {
  color: #495670 !important;
}
</style>
