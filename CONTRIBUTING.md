# 贡献指南

感谢您对项目的关注！我们欢迎所有形式的贡献。

## 开发流程

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 代码规范

- 使用 TypeScript 编写代码
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 编写有意义的提交信息
- 为新功能添加测试

## 提交信息规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具链相关

示例：
```
feat: add user authentication
fix: resolve memory leak in data processing
docs: update installation guide
```

## 测试

在提交 PR 之前，请确保：

- [ ] 所有测试通过 (`pnpm test`)
- [ ] 代码检查通过 (`pnpm lint`)
- [ ] 类型检查通过 (`pnpm typecheck`)
- [ ] 构建成功 (`pnpm build`)

## 问题反馈

如果您发现了 bug 或有功能建议，请：

1. 检查是否已有相关 issue
2. 如果没有，请创建新的 issue，详细描述问题或建议
3. 提供复现步骤（如果是 bug）

## 许可证

通过贡献代码，您同意您的贡献将在项目的许可证下发布。

