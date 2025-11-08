# Turbo Monorepo

一个基于 [Turbo](https://turbo.build/) 构建的现代化 Monorepo 项目模板，支持多应用和共享包管理。

## 🚀 特性

- ⚡ **Turbo** - 极速构建和任务编排
- 📦 **pnpm Workspace** - 高效的包管理
- 🔄 **Changesets** - 版本管理和发布
- 🎯 **TypeScript** - 完整的类型支持
- 🧪 **测试支持** - 内置测试配置
- 🔍 **代码检查** - ESLint 和 Prettier 集成
- 🚢 **CI/CD** - GitHub Actions 工作流

## 📁 项目结构

```
turbo-monorepo/
├── apps/              # 应用目录
│   ├── web/          # Web 应用
│   └── docs/         # 文档站点
├── packages/          # 共享包
│   ├── ui/           # UI 组件库
│   ├── utils/        # 工具函数
│   └── config/       # 共享配置
├── turbo.json        # Turbo 配置
├── pnpm-workspace.yaml  # pnpm workspace 配置
└── package.json      # 根 package.json
```

## 🛠️ 技术栈

- **构建工具**: Turbo 2.0+
- **包管理器**: pnpm 10.14.0
- **Node.js**: >= 20.10.0
- **TypeScript**: 5.3+

## 📦 安装

```bash
# 安装依赖
pnpm install
```

## 🎯 常用命令

### 开发

```bash
# 启动所有应用的开发服务器
pnpm dev

# 启动特定应用
pnpm dev --filter=web
```

### 构建

```bash
# 构建所有应用和包
pnpm build

# 构建特定应用
pnpm build --filter=web
```

### 代码质量

```bash
# 运行所有 lint 检查
pnpm lint

# 运行类型检查
pnpm typecheck

# 格式化代码
pnpm format
```

### 测试

```bash
# 运行所有测试
pnpm test

# 运行特定包的测试
pnpm test --filter=utils
```

### 清理

```bash
# 清理所有构建产物和依赖
pnpm clean
```

## 📝 添加新应用

1. 在 `apps/` 目录下创建新应用
2. 添加 `package.json` 和必要的配置文件
3. 在根目录运行 `pnpm install` 安装依赖

## 📦 添加新包

1. 在 `packages/` 目录下创建新包
2. 添加 `package.json` 和源代码
3. 在需要使用该包的应用中引用：`"@repo/package-name": "workspace:*"`

## 🔄 版本管理

使用 Changesets 管理版本和发布：

```bash
# 创建变更集
pnpm changeset

# 更新版本号
pnpm version-packages

# 发布包
pnpm release
```

## 🚢 CI/CD

项目包含 GitHub Actions 工作流，自动执行：

- ✅ 代码检查和类型检查
- ✅ 运行测试
- ✅ 构建验证
- ✅ 自动发布（基于 Changesets）

## 📚 文档

- [Turbo 文档](https://turbo.build/repo/docs)
- [pnpm Workspace 文档](https://pnpm.io/workspaces)
- [Changesets 文档](https://github.com/changesets/changesets)

## 📄 许可证

MIT

