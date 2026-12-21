# 安全策略

## 报告漏洞

Backframe 是一个完全离线运行的前端应用，不收集账号、照片或遥测数据。若你发现可能影响用户设备或隐私的安全问题，请**不要**公开提交 Issue。

请通过 GitHub 的私密漏洞报告功能提交（仓库页 **Security → Report a vulnerability**），或通过 [GitHub 私信 @zhoumengyang17](https://github.com/zhoumengyang17) 联系维护者。报告中请尽量包含：

- 受影响的版本（Release 标签或 commit）；
- 浏览器 / Windows 版本；
- 复现步骤与影响说明；
- 如有演示文件，请说明其内容，避免附带包含个人隐私的原始素材。

## 支持范围

- 仅支持最新 Release 与 `main` 分支最新提交。
- 第三方品牌素材、字体与组件的许可问题请参考 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)，不通过本安全渠道处理。

## 发布说明

Windows 可执行文件未做代码签名。请只从本仓库的 [Releases](https://github.com/zhoumengyang17/Backframe/releases) 下载，并核对 README 中的 SHA-256 校验值。