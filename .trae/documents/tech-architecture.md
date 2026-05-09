## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        "Vue3 应用" --> "Vue Router"
        "Vue Router" --> "主页"
        "Vue Router" --> "关于作者页"
        "Vue Router" --> "作品展示页"
    end
    subgraph "UI 层"
        "Element Plus 组件库"
        "自定义动画组件"
        "CSS3 动画"
    end
    subgraph "数据层"
        "静态 JSON 数据"
        "图片资源(占位图)"
    end
    "前端层" --> "UI 层"
    "前端层" --> "数据层"
```

## 2. 技术说明

- 前端框架：Vue 3 + TypeScript
- 构建工具：Vite
- UI 组件库：Element Plus
- 路由：Vue Router 4
- CSS 方案：Tailwind CSS + 自定义 CSS 动画
- 初始化工具：vite-init (vue-ts 模板)
- 后端：无（纯静态数据）
- 数据库：无（静态 JSON 数据内嵌组件）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主页，包含 Hero、关于我、技能、作品、经历、联系等板块 |
| /about | 关于作者页，详细个人介绍、技术栈、兴趣爱好 |
| /portfolio | 作品展示页，项目分类筛选与详情展示 |

## 4. 项目结构

```
src/
├── assets/          # 静态资源（图片等）
├── components/      # 通用组件
│   ├── NavBar.vue        # 顶部导航栏
│   ├── HeroSection.vue   # Hero 横幅区
│   ├── AboutSection.vue  # 关于我板块
│   ├── SkillsSection.vue # 技能展示板块
│   ├── PortfolioSection.vue # 作品展示板块
│   ├── TimelineSection.vue  # 经历时间线板块
│   ├── ContactSection.vue   # 联系方式板块
│   └── FooterSection.vue    # 页脚组件
├── pages/           # 页面组件
│   ├── HomePage.vue     # 主页
│   ├── AboutPage.vue    # 关于作者页
│   └── PortfolioPage.vue # 作品展示页
├── composables/     # 组合式函数
│   └── useScrollAnimation.ts # 滚动动画钩子
├── data/            # 静态数据
│   └── portfolio.ts     # 作品数据
├── router/          # 路由配置
│   └── index.ts
├── App.vue          # 根组件
└── main.ts          # 入口文件
```

## 5. 动画方案

- **滚动触发动画**：使用 Intersection Observer API 实现元素进入视口时的淡入/滑入效果
- **打字机效果**：Hero 区域副标题逐字显示
- **进度条动画**：技能板块进度条滚动到视口时从0填充到目标值
- **悬浮微交互**：卡片悬浮缩放、按钮发光、图标旋转
- **页面切换过渡**：Vue Router 的 transition 实现页面切换淡入淡出
- **粒子背景**：Hero 区域使用 Canvas 绘制轻量粒子效果
