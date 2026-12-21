# 贡献指南

感谢关注 Backframe！欢迎提交 Issue 和 PR。

## 提交 Issue

- Bug：请使用 Bug Report 模板，说明 Windows 版本、浏览器版本、复现步骤、期望结果与实际结果；如涉及界面问题请附截图。
- 功能建议：请使用 Feature Request 模板，说明使用场景和预期效果。
- 安全问题：请不要公开提交 Issue，按 [SECURITY.md](SECURITY.md) 私下报告。

## 提交 PR

1. 从 `main` 创建分支，保持改动聚焦。
2. 修改 `local/` 下的源码后，在 Windows 上执行：

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\local\build.ps1
   ```

   或在任意平台验证单文件构建：

   ```bash
   node local/build-inline.mjs
   python -m unittest discover -s tests -v
   ```

3. 不要在 PR 中提交 `Backframe.exe`、`Backframe.html`、`backup_*/`、`dist/`、`*.zip` 等构建或备份产物；发布二进制由维护者在 Release 中统一上传。
4. 更新 [`CHANGELOG.md`](CHANGELOG.md) 对应版本段落。
5. 确认没有引入新的外部网络请求、统计埋点或未声明的第三方素材。

## 许可

提交贡献即表示同意按本仓库的 [PolyForm Noncommercial License 1.0.0](LICENSE) 授权你的原创代码与文档；第三方品牌素材、字体与开源组件仍归各自权利人所有（见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)）。