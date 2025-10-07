# 世界中心银行 (CBIBC) 网站

这是一个使用 Next.js 15 构建的现代化金融知识科普与链上央行展示网站。

## 功能特点

- 📚 **金融知识科普** - 深入浅出地讲解货币政策、央行职能、金融市场等核心概念
- ⛓️ **链上央行展示** - 展示区块链技术在央行数字货币（CBDC）中的应用
- 🎨 **现代化设计** - 采用 Tailwind CSS 构建美观的响应式界面
- 🚀 **性能优化** - 使用 Next.js 15 App Router 实现快速加载
- 📱 **移动端适配** - 完美支持各种设备尺寸

## 技术栈

- **框架**: Next.js 15.1.3
- **语言**: TypeScript 5
- **样式**: Tailwind CSS 3.4
- **图标**: Lucide React
- **运行时**: React 19

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
cbibcSite/
├── app/                    # Next.js App Router 页面
│   ├── page.tsx           # 首页
│   ├── education/         # 金融科普页面
│   ├── blockchain/        # 链上央行页面
│   ├── layout.tsx         # 全局布局
│   └── globals.css        # 全局样式
├── components/            # React 组件
│   ├── Navbar.tsx        # 导航栏
│   └── Footer.tsx        # 页脚（含友情链接）
├── public/               # 静态资源
└── package.json          # 项目配置
```

## 页面说明

### 首页 (/)
- 展示网站核心功能
- 提供快速导航入口
- 展示统计数据

### 金融科普 (/education)
- 货币政策详解
- 央行职能介绍
- 金融市场知识
- 央行数字货币科普
- 金融创新与监管

### 链上央行 (/blockchain)
- 区块链技术优势
- CBDC 应用场景
- 技术架构展示
- 链上交易演示

## 友情链接

页面底部包含以下友情链接：
- 国际货币基金组织 (IMF)
- 世界银行
- 国际清算银行 (BIS)
- 以太坊基金会
- 区块链技术研究
- 数字货币研究所

## 开发说明

本项目使用 Next.js 15 的最新特性：
- App Router
- Server Components
- TypeScript 支持
- Tailwind CSS 集成

## License

MIT License

---

© 2024 世界中心银行. 保留所有权利.

