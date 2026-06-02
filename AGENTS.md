# AGENTS.md — Personal Website 项目纠错手册

> 本文件仅记录模型在该项目工作流中反复出错的点。每次修改前先通读一遍。

---

## 1. [高危] JSX 中变量渲染必须用 `{}` 包裹

**错误示例（当前代码中已存在）：**

```tsx
sections.map(function(s) {
  return <button>{s}</button>;  // ❌ 如果是 s 而不是 {s}，渲染的是字符串 "s"
});
```

**正确写法：**

```tsx
sections.map((s) => <button key={s}>{s}</button>);
```

**原因：** JSX 中 `s` 被当作纯文本字符串，只有 `{s}` 才会解析为 JavaScript 变量。
当前 `Header.tsx` 的导航菜单按钮就存在此 bug（渲染出字母 "s" 而非 section 名称）。

---

## 2. [约束] 禁止使用 `var`，必须用 `const` / `let`

**错误示例：**

```tsx
var sections = ["home","about","experience"];  // ❌
var ref = useRef(null);                         // ❌
```

**正确写法：**

```tsx
const sections = ["home","about","experience"];
const ref = useRef(null);
```

**原因：** `var` 存在作用域提升问题，不符合现代 TypeScript 规范。
当前项目所有组件文件都大量使用 `var`，需要修正。

---

## 3. [约束] 禁止使用 `// @ts-nocheck`

**错误示例：**

```tsx
// @ts-nocheck  // ❌ 禁止使用

// @ts-ignore  // ❌ 同样禁止
```

**正确做法：** 正确定义类型，修复 TypeScript 错误。

**原因：** `@ts-nocheck` 会关闭整个文件的类型检查，掩盖真实问题。
当前 `Header.tsx`、`AboutSection.tsx` 等文件都添加了此标记。
如果遇到复杂类型问题，优先使用 `// eslint-disable-next-line @typescript-eslint/ban-ts-comment`
或干脆定义正确的接口来修复。

---

## 4. [纠错] 优先使用 framer-motion 的 `whileInView` 替代手动 `useInView`

**当前代码问题（AboutSection.tsx）：**

```tsx
var ref = useRef(null);
var isInView = useInView(ref, { once: true, margin: "-100px" });
<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
>
```

**更简洁的方式：**

```tsx
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
>
```

**原因：** framer-motion 内置了 `whileInView` 和 `viewport` prop，不需要额外 `useRef` + `useInView`。

---

## 5. [注意] JSON 数据文件需在组件中引用，不要硬编码

**当前问题：** `src/data/profile.json` 定义了姓名、职位、简介等信息，
但所有组件（HeroSection、AboutSection 等）都在硬编码文本内容。

**正确做法：** 从 JSON 文件导入数据渲染：

```tsx
import profile from "@/data/profile.json";
// 然后使用 {profile.name}、{profile.title} 等
```

**原因：** 硬编码会导致数据和展示耦合，难以维护。

---

## 6. [注意] `cn()` 工具函数的使用

`src/lib/utils.ts` 中定义了 `cn()` 函数（基于 clsx），项目应统一使用它
来拼接 className，避免手写模板字符串：

```tsx
// ✅ 推荐
className={cn("px-4 py-2", isActive && "bg-primary")}

// ❌ 避免
className={`px-4 py-2 ${isActive ? "bg-primary" : ""}`}
```

---

## 7. [构建] 本地运行和构建命令

```bash
npm run dev    # 启动开发服务器
npm run build  # 构建生产版本
npm run lint   # 代码检查
```

- 每次修改完需要验证时，先 `npm run build` 确保没有编译错误
- Tailwind CSS 4 使用 `@tailwindcss/postcss` 插件（已配置在 postcss.config.mjs 中）
- Next.js 16 已配置 `images.unoptimized: true`（静态导出模式）
