# 个人网站改造方案

> 基于甲方反馈 + alxian.cn 参考 + Reference 静态图参考
> 方向：霓虹暗黑混合风格 | 大幅增强动效 | 保持6区块结构

---

## 一、色彩体系重构

| Token | 旧值 | 新值 | 用途 |
|-------|------|------|------|
| `background` | `#0a0a0a` | `#06060e` | 深空暗蓝底 |
| `surface` | `#111111` | `#0d0d1a` | 卡片/区块背景 |
| `surface-light` | `#1a1a1a` | `#151528` | 次级容器 |
| `primary` | `#d4a853` | 保留 `#d4a853` | 金色强调（温暖元素） |
| `accent` | — | `#00d4ff` | 青色霓虹（科技感） |
| `accent-purple` | — | `#a855f7` | 紫色霓虹（光晕） |
| `accent-pink` | — | `#ec4899` | 粉色点缀 |
| `text-primary` | `#f5f0e8` | 保持 | 正文白色 |
| `text-secondary` | `#a09888` | `#94a3b8` | 副文本蓝灰 |
| `text-muted` | `#6b6560` | `#64748b` | 弱化文本 |

### 霓虹发光系统
```css
--glow-cyan: 0 0 10px rgba(0, 212, 255, 0.5), 0 0 30px rgba(0, 212, 255, 0.2);
--glow-purple: 0 0 10px rgba(168, 85, 247, 0.5), 0 0 30px rgba(168, 85, 247, 0.2);
--glow-gold: 0 0 10px rgba(212, 168, 83, 0.5), 0 0 30px rgba(212, 168, 83, 0.2);
```

---

## 二、6 区块改造详案

### 1. Hero Section — 头像 + 标语 + 时钟

**布局**：三栏 / 居中混合
- **左侧/上方**：大号圆形头像 + 霓虹光环
- **中间**：姓名 + Typewriter（霓虹光标）
- **右侧/下方**：实时数字时钟 `HH:MM:SS` + 日期
- **底部**：向下滚动提示（霓虹脉冲箭头）

**动效**：
- 头像外围旋转渐变光环（CSS @property 动画）
- Typewriter 光标改为霓虹闪烁
- 时钟数字跳变微动画
- 背景：星空粒子 + 流星拖尾

**新增组件**：`LiveClock.tsx`

---

### 2. About Section — 关于我 + 数据统计

**布局**：保持左右分栏（头像 2 列 + 内容 3 列）
- 头像加霓虹描边 + 粒子环绕
- 统计数据卡片改为霓虹边框 hover 发光
- 兴趣标签云（新增）

**动效**：
- 头像周围粒子环绕动画
- 统计数字计数动画（进入视口后从 0 递增）
- 标签云 hover 时随机颜色变化

**新增数据**：`interests` 字段加入 `profile.json`

---

### 3. Experience Section — 教育 & 实习时间线

**布局**：保持左右两栏时间线
- 时间线节点改为霓虹发光圆点
- 连接线改为渐变（金色→青色→紫色）
- 卡片加玻璃态 + 霓虹边框

**动效**：
- 时间线节点 pulse-glow 动画
- 连接线渐变色流动
- 卡片入场：从左/右侧滑入

---

### 4. Skills Section — 技能矩阵/标签云

**布局**：改为标签云 + 分类矩阵混合
- 每个技能：图标 + 名称 + 进度光环
- hover 外围旋转光环 + 霓虹发光
- 分类标题用渐变色背景

**动效**：
- 进度光环旋转动画
- hover 霓虹光晕扩散
- 入场交错弹跳

---

### 5. Projects Section — 精选项目卡片

**布局**：保持 3 列网格
- 卡片：玻璃态 + 霓虹边框（hover 变亮）
- 图片 placeholder 加渐变叠加
- 标签用小霓虹色块

**动效**：
- 保持 3D 倾斜（Card3D）
- hover 边框霓虹发光增强
- 标签入场交错动画

---

### 6. Contact Section — 联系方式 + 兴趣标签

**布局**：居中 CTA
- 上方：联系信息（邮箱/电话）+ 霓虹图标
- 中间：CTA 按钮（渐变霓虹背景）
- 下方：个人兴趣标签云（动漫/电影/游戏等）

**动效**：
- 图标 hover 发光
- CTA 按钮脉冲动画
- 兴趣标签入场弹跳

---

## 三、全局动效系统

| 动效 | 实现方式 | 位置 |
|------|----------|------|
| 星空粒子背景 | Canvas + requestAnimationFrame | Hero 背景（全页可选） |
| 鼠标光晕跟随 | mousemove + CSS radial-gradient | 全局 body |
| 霓虹闪烁 | CSS @keyframes + box-shadow | 标题、光标、边框 |
| 数字计数 | framer-motion useSpring | About 统计 |
| 光环旋转 | CSS @property + animation | 头像、技能图标 |
| 渐变流动 | CSS background-position animation | 时间线、边框 |
| 流星拖尾 | Canvas 粒子系统 | Hero |

---

## 四、技术实施计划

### Phase 1：基础修复（构建可用）
- [ ] 删除 `.next` 缓存
- [ ] 修复 BOM 字符（utils.ts, next.config.ts）
- [ ] 添加缺失的 project 图片
- [ ] 验证 `npm run build` 通过

### Phase 2：色彩 & CSS 重构
- [ ] 更新 `tailwind.config.ts` 调色板
- [ ] 重构 `globals.css`（霓虹变量 + 新增动画）
- [ ] 移除未使用的 CSS（shimmer, grain）

### Phase 3：组件改造（按区块顺序）
- [ ] Hero Section（头像光环 + Typewriter 增强 + LiveClock）
- [ ] About Section（粒子头像 + 计数动画 + 兴趣标签）
- [ ] Experience Section（霓虹时间线 + 渐变连接线）
- [ ] Skills Section（标签云 + 进度光环）
- [ ] Projects Section（霓虹卡片 + 3D 增强）
- [ ] Contact Section（兴趣标签云）

### Phase 4：全局动效
- [ ] 星空粒子背景
- [ ] 鼠标光晕跟随
- [ ] 滚动氛围变化

### Phase 5：数据重构
- [ ] 硬编码文本迁移至 JSON
- [ ] 兴趣标签数据
- [ ] 技能等级迁移至 skills.json

### Phase 6：测试 & 优化
- [ ] `npm run build` 验证
- [ ] 移动端适配检查
- [ ] 性能优化（particles 降级、reduced-motion）

---

## 五、兴趣标签（待确认）

参考 alxian.cn 的风格，建议加入以下标签类别：

```json
{
  "interests": {
    "动漫": ["鬼灭之刃", "进击的巨人", "咒术回战"],
    "游戏": ["原神", "崩坏：星穹铁道", "LOL"],
    "电影": ["星际穿越", "盗梦空间", "肖申克的救赎"],
    "音乐": ["周杰伦", "林俊杰", "邓紫棋"],
    "运动": ["篮球", "游泳", "健身"]
  }
}
```

> ⚠️ 请填写你真实的兴趣爱好，我会替换占位内容。

---

## 六、构建验证标准

改造后需满足：
1. `npm run build` 零错误零警告
2. 桌面端 1920px / 移动端 375px 正常显示
3. 所有动效在 `prefers-reduced-motion` 时优雅降级
4. Lighthouse Performance > 80
