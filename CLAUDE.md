# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 项目概述

这是外链提交指南平台的设计原型,采用 Next.js 14 (App Router) + Tailwind CSS 构建。这是一个静态原型,用于验证设计方向和用户体验,暂不包含后端逻辑和数据库。

**核心定位**: 数据驱动的专业 SEO 工具,帮助独立开发者快速找到高质量外链平台。

---

## 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器 (http://localhost:3000)
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

---

## 设计系统架构

### 1. 字体策略

项目使用**双字体系统**来营造独特的视觉风格:

- **JetBrains Mono** (等宽字体): 用于导航、按钮、标签、数据标注
  - 配置在 `app/layout.tsx` 中通过 `next/font/google` 加载
  - CSS 变量: `--font-mono`
  - 使用场景: `font-mono` class

- **Crimson Pro** (衬线字体): 用于大标题和重要文本
  - 配置在 `app/layout.tsx` 中通过 `next/font/google` 加载
  - CSS 变量: `--font-serif`
  - 使用场景: `font-serif` class

**重要**: 如果 Google Fonts 加载失败,系统会回退到 `tailwind.config.js` 中定义的系统字体。

### 2. 色彩系统

定义在 `tailwind.config.js` 中的自定义颜色:

```javascript
colors: {
  primary: {    // 琥珀色系 - 主色调
    400: '#fcd34d',
    500: '#f59e0b',  // 核心色
    600: '#d97706',
    // ... 其他色阶
  },
  accent: {     // 青色系 - 辅助色
    400: '#22d3ee',
    500: '#06b6d4',  // 核心色
    600: '#0891b2',
    // ... 其他色阶
  }
}
```

**色彩使用原则**:
- 背景: `#0a0e1a` (深蓝黑色)
- 卡片: `from-white/5 to-white/[0.02]` (半透明白色渐变)
- 边框: `border-primary-500/10` (琥珀色 10% 透明度)
- 强调: `text-primary-400` 或 `gradient-text` class

### 3. 动画系统

所有自定义动画定义在 `app/globals.css` 中:

**背景动画**:
- `.grid-pattern`: 移动的网格线背景
- `.dot-pattern`: 点阵图案背景

**交互动画**:
- `.card-hover`: 卡片悬停效果 (上移 + 缩放 + 阴影)
- `.tilt-card`: 3D 倾斜效果
- `.glow-hover`: 发光效果

**入场动画**:
- `.fade-in`: 淡入
- `.slide-up`: 从下方滑入
- `.delay-{100-600}`: 错落延迟

**使用示例**:
```tsx
<div className="card-hover slide-up delay-200">
  {/* 内容 */}
</div>
```

### 4. 组件样式模式

**Badge 组件** (标签系统):
```tsx
// 定义在 globals.css 中
.badge              // 基础样式
.badge-primary      // 琥珀色标签
.badge-accent       // 青色标签
.badge-success      // 绿色标签 (用于 DOFOLLOW)
```

**Progress Bar** (进度条):
```tsx
<div className="progress-bar">
  <div style={{ width: `${percentage}%` }}
       className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500" />
</div>
```

**Gradient Text** (渐变文字):
```tsx
<span className="gradient-text">
  {/* 自动应用琥珀色到青色的渐变 */}
</span>
```

---

## 页面架构

### 首页 (`app/page.tsx`)

**结构**:
1. Hero Section - 主标题 + 状态徽章 + CTA 按钮 + 统计数据
2. Platform Categories - 6 个分类卡片,显示平台数量和平均 DA
3. Featured Platforms - 4 个热门平台卡片
4. Footer - 版权信息和链接

**数据源**: 页面底部的常量数组 (`categories`, `featuredPlatforms`)

**动画时序**:
- Hero: 立即淡入
- Stats: 0.2s, 0.3s, 0.4s 延迟
- Categories: 0.3s + index * 0.1s
- Featured: 0.5s + index * 0.1s

### 平台列表页 (`app/platforms/page.tsx`)

**布局**: 左侧筛选器 + 右侧内容区

**筛选器组件**:
- 类型筛选 (6 个选项)
- 权重筛选 (3 个选项: 高/中/低)
- 费用筛选 (3 个选项: 免费/付费/免费增值)
- 自定义 checkbox 样式 (使用 SVG 图标)

**平台卡片信息**:
- Logo + 名称 + 类型
- 评分 (星星图标)
- 描述
- 标签 (DOFOLLOW, FREE/PAID, 难度)
- DA/DR 数值 + 进度条
- 审核时间

**数据源**: 页面底部的常量数组 (`platforms`, `typeFilters`, `daFilters`, `pricingFilters`)

**响应式断点**:
- `lg:` (1024px+): 3 列网格 + 侧边栏
- `md:` (768px+): 2 列网格
- 默认: 1 列网格 + 筛选器在顶部

---

## 关键设计决策

### 为什么使用这些字体?

- **避免 AI 审美**: 不使用 Inter、Roboto、Arial 等常见字体
- **技术感**: JetBrains Mono 营造专业开发者工具的氛围
- **优雅感**: Crimson Pro 增添精致感,避免过于冷硬

### 为什么使用琥珀色?

- **差异化**: 避免常见的蓝色/紫色渐变
- **象征意义**: 琥珀色象征"高价值"、"精选"、"珍贵"
- **视觉效果**: 在深色背景上非常醒目,对比度高

### 为什么使用深色主题?

- **专业感**: 深色主题更符合开发者工具的定位
- **数据突出**: 深色背景让数据和标签更突出
- **视觉舒适**: 减少眼睛疲劳,适合长时间浏览

---

## 数据结构

当前使用静态数据,未来需要迁移到数据库或 JSON 文件。

### Platform 对象结构

```typescript
{
  name: string          // 平台名称
  slug: string          // URL slug
  logo: string          // Logo 缩写 (2-3 个字母)
  type: string          // 平台类型
  description: string   // 简短描述
  da: number           // Domain Authority (0-100)
  dr: number           // Domain Rating (0-100)
  rating: number       // 评分 (1-5)
  dofollow: boolean    // 是否 Dofollow
  pricing: 'free' | 'paid' | 'freemium'
  difficulty: string   // 难度: 简单/中等/困难
  reviewTime: string   // 审核时间
}
```

### Category 对象结构

```typescript
{
  name: string         // 分类名称
  slug: string         // URL slug
  icon: string         // Emoji 图标
  description: string  // 描述
  count: number        // 平台数量
  avgDA: number        // 平均 DA (用于进度条)
}
```

---

## 样式约定

### Tailwind 使用模式

**玻璃态效果**:
```tsx
className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-primary-500/10"
```

**悬停效果**:
```tsx
className="hover:border-primary-500/30 hover:bg-white/10 transition-all"
```

**渐变背景**:
```tsx
className="bg-gradient-to-r from-primary-500 to-accent-500"
```

**文字透明度**:
- 主要文字: `text-white`
- 次要文字: `text-white/70` 或 `text-white/60`
- 辅助文字: `text-white/40` 或 `text-white/50`

### 间距系统

- 卡片内边距: `p-6` 或 `p-8`
- 区块间距: `space-y-4` 或 `gap-6`
- 页面边距: `px-6` (水平), `py-20` (垂直)
- 最大宽度: `max-w-7xl mx-auto`

### 圆角系统

- 小圆角: `rounded-lg` (0.5rem)
- 中圆角: `rounded-xl` (0.75rem)
- 大圆角: `rounded-2xl` (1rem)
- 完全圆角: `rounded-full`

---

## 扩展指南

### 添加新页面

1. 在 `app/` 目录创建新文件夹
2. 创建 `page.tsx` 文件
3. 复用导航栏组件 (从现有页面复制)
4. 使用相同的背景和布局模式
5. 保持字体和色彩系统一致

### 添加新组件

1. 如果是可复用组件,考虑创建 `app/components/` 目录
2. 使用 TypeScript 定义 props 接口
3. 遵循现有的样式模式 (玻璃态、渐变、动画)
4. 添加 hover 和 focus 状态

### 修改设计系统

**修改颜色**:
- 编辑 `tailwind.config.js` 中的 `colors` 配置
- 全局搜索替换现有颜色类名

**修改字体**:
- 编辑 `app/layout.tsx` 中的字体导入
- 更新 `tailwind.config.js` 中的 `fontFamily` 配置

**添加动画**:
- 在 `app/globals.css` 中定义新的 `@keyframes`
- 创建对应的 utility class

---

## 性能优化

### 字体优化

- 使用 `next/font/google` 自动优化字体加载
- `display: 'swap'` 避免字体加载阻塞渲染
- 只加载需要的字体子集 (`subsets: ['latin']`)

### 图片优化

- 当添加图片时,使用 `next/image` 组件
- 提供 `width` 和 `height` 属性
- 使用 `priority` 属性优化首屏图片

### CSS 优化

- Tailwind 自动移除未使用的样式
- 自定义动画使用 CSS 而非 JavaScript
- 使用 `backdrop-blur-sm` 而非 `backdrop-blur-xl` 提升性能

---

## 常见问题

### Q: 为什么字体没有加载?

A: 检查网络连接,Google Fonts 可能被墙。系统会自动回退到系统字体。

### Q: 如何修改主色调?

A: 编辑 `tailwind.config.js` 中的 `primary` 颜色配置,然后重启开发服务器。

### Q: 动画不流畅怎么办?

A: 检查是否使用了过多的 `backdrop-blur`,这是性能杀手。考虑减少模糊半径或移除部分模糊效果。

### Q: 如何添加真实数据?

A: 当前数据是硬编码在页面底部的常量。未来需要:
1. 创建 `data/` 目录存放 JSON 文件
2. 或者连接数据库 (Supabase, MongoDB 等)
3. 使用 Next.js 的 Server Components 获取数据

---

**版本**: 1.0
**最后更新**: 2026-02-10
**设计师**: Claude (frontend-design skill)
