export interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  category: string
  link: string
  github: string
  detail: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: '智能数据看板',
    description: '基于 Vue3 + ECharts 的实时数据可视化平台，支持多维度数据分析与自定义仪表盘',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20data%20dashboard%20interface%20with%20charts%20and%20graphs%20dark%20theme%20blue%20accent%20clean%20UI&image_size=landscape_16_9',
    tags: ['Vue3', 'ECharts', 'TypeScript', 'Pinia'],
    category: '前端',
    link: '#',
    github: '#',
    detail: '该项目是一个企业级数据可视化平台，支持实时数据流接入、多维度交叉分析、自定义仪表盘布局。采用 Vue3 Composition API 架构，使用 Pinia 进行状态管理，ECharts 实现丰富的图表类型。通过 WebSocket 实现数据实时推送，支持数据导出与报表生成。',
  },
  {
    id: 2,
    title: '协同文档编辑器',
    description: '支持多人实时协作的在线文档编辑系统，基于 CRDT 算法实现冲突解决',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=collaborative%20document%20editor%20interface%20with%20multiple%20cursors%20clean%20minimal%20design%20dark%20mode&image_size=landscape_16_9',
    tags: ['React', 'Yjs', 'WebSocket', 'Node.js'],
    category: '全栈',
    link: '#',
    github: '#',
    detail: '基于 CRDT（Yjs）算法实现的实时协同编辑器，支持富文本编辑、评论批注、版本历史回溯。后端采用 Node.js + WebSocket 处理实时通信，使用 Redis 进行会话管理。前端基于 React + Slate.js 构建编辑器内核，实现了光标同步、在线状态感知等协作功能。',
  },
  {
    id: 3,
    title: 'AI 图像生成工具',
    description: '集成 Stable Diffusion 的 AI 图像生成平台，支持文生图、图生图等多种模式',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20image%20generation%20tool%20interface%20with%20prompt%20input%20gallery%20view%20modern%20dark%20UI&image_size=landscape_16_9',
    tags: ['Python', 'FastAPI', 'Vue3', 'SDXL'],
    category: '全栈',
    link: '#',
    github: '#',
    detail: '一个基于 Stable Diffusion XL 的 AI 图像生成平台。后端使用 FastAPI + Celery 构建异步任务队列，支持模型热切换、LoRA 微调模型加载。前端使用 Vue3 构建，实现了提示词模板库、生成历史管理、批量生成等功能。支持 ControlNet、图生图等高级模式。',
  },
  {
    id: 4,
    title: '微服务监控平台',
    description: '基于 Spring Cloud 的微服务架构监控系统，实时追踪服务健康状态与性能指标',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=microservice%20monitoring%20dashboard%20with%20service%20topology%20map%20metrics%20graphs%20dark%20theme&image_size=landscape_16_9',
    tags: ['Java', 'Spring Cloud', 'Prometheus', 'Grafana'],
    category: '后端',
    link: '#',
    github: '#',
    detail: '企业级微服务监控平台，集成 Prometheus + Grafana 实现指标采集与可视化。基于 Spring Cloud Gateway 实现服务网关，使用 Nacos 进行服务发现与配置管理。支持链路追踪（SkyWalking）、日志聚合（ELK）、告警规则配置等功能。',
  },
  {
    id: 5,
    title: '移动端电商应用',
    description: '基于 Flutter 的跨平台电商应用，支持商品浏览、购物车、订单管理等核心功能',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20e-commerce%20app%20interface%20product%20listing%20cart%20clean%20modern%20design&image_size=landscape_16_9',
    tags: ['Flutter', 'Dart', 'Firebase', 'Stripe'],
    category: '移动端',
    link: '#',
    github: '#',
    detail: '跨平台电商应用，支持 iOS 和 Android。使用 Flutter + Dart 开发，集成 Firebase 实现实时数据同步和推送通知。支持商品搜索与筛选、购物车管理、Stripe 支付集成、订单追踪等完整电商流程。采用 BLoC 模式进行状态管理。',
  },
  {
    id: 6,
    title: '开源组件库',
    description: '面向 Vue3 的高质量 UI 组件库，包含 40+ 常用组件，支持主题定制与按需引入',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=UI%20component%20library%20showcase%20with%20various%20widgets%20buttons%20forms%20cards%20dark%20theme%20neat%20layout&image_size=landscape_16_9',
    tags: ['Vue3', 'TypeScript', 'Vite', 'Vitest'],
    category: '前端',
    link: '#',
    github: '#',
    detail: '一套面向 Vue3 生态的企业级 UI 组件库，包含 Button、Form、Table、Modal 等 40+ 组件。基于 TypeScript 开发，提供完整的类型定义。支持主题定制（CSS Variables）、按需引入（unplugin）、国际化（i18n）。使用 Vitest + @testing-library/vue 保证组件质量。',
  },
]

export const categories = ['全部', '前端', '后端', '全栈', '移动端']
