# 个人网站

一个现代化、带动画效果的个人作品集网站，基于 Next.js 16、React 19 和 Tailwind CSS 构建。

## ✨ 特性

- **现代设计**：简洁专业的布局，流畅的动画效果
- **响应式**：完全适配所有设备
- **性能优化**：静态导出，加载速度快
- **交互元素**：
  - 3D 卡片效果
  - 粒子背景
  - 打字机效果
  - 平滑滚动动画
- **页面板块**：
  - 英雄区域（带动画头像）
  - 关于我
  - 技能专长
  - 项目展示
  - 工作经历
  - 联系方式

## 🚀 技术栈

- **框架**：[Next.js 16](https://nextjs.org/)
- **UI 库**：[React 19](https://react.dev/)
- **样式**：[Tailwind CSS 3](https://tailwindcss.com/)
- **动画**：[Framer Motion](https://www.framer.com/motion/)
- **部署**：[Cloudflare Pages](https://pages.cloudflare.com/)

## 📦 安装

`ash
# 克隆仓库
git clone https://github.com/Acciy/personal-website.git
cd personal-website

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
`

## 🏗️ 项目结构

`
src/
├── app/              # Next.js 应用目录
├── components/       # React 组件
├── context/          # React 上下文
├── data/             # JSON 数据文件
├── hooks/            # 自定义 Hooks
├── lib/              # 工具函数
└── styles/           # 全局样式
`

## 📝 自定义

### 个人数据
编辑 src/data/ 目录下的 JSON 文件：
- profile.json - 个人信息
- skills.json - 技能专长
- projects.json - 项目展示
- experience.json - 工作经历

### 样式
- 颜色：编辑 	ailwind.config.ts
- 动画：修改 src/components/ 中的组件
- 全局样式：src/app/globals.css

## 🚀 部署

本项目配置为静态导出，部署在 Cloudflare Pages 上。

### 构建命令
`ash
npm run build
`

### 输出目录
`
out/
`

## 📄 许可证

本项目基于 [MIT 许可证](LICENSE) 开源。

## 👤 作者

**Acciy**
- GitHub: [@Acciy](https://github.com/Acciy)

---

⭐ 如果喜欢，请给个 Star！
