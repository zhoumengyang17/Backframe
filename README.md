# Backframe · 把照片放回相机

**把照片 / 视频放进相机或手机的屏幕里，全部合成与导出都在本地完成。**

简体中文 · [English](#english)

[![CI](https://github.com/zhoumengyang17/Backframe/actions/workflows/ci.yml/badge.svg)](https://github.com/zhoumengyang17/Backframe/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/zhoumengyang17/Backframe?display_name=tag)](https://github.com/zhoumengyang17/Backframe/releases) [![License](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-orange)](LICENSE) [![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11%20%7C%20Web-blue)](#下载与安装) [![Offline](https://img.shields.io/badge/100%25-offline-2f855a)](#隐私与数据)

**项目主页 / 在线展示**：<https://zhoumengyang17.github.io/Backframe/>

![Backframe 编辑器（深色主题）](docs/assets/editor-dark.jpg)

<p align="center"><sub>Backframe 编辑器 · 深色主题（示例照片与 Ricoh GR IV）</sub></p>

> [!IMPORTANT]
> **Backframe 是免费分享的本地离线工具，仅供个人非商业使用**（许可详见 [LICENSE](LICENSE)）。Windows 可执行文件未做代码签名，请只从本仓库的 Releases 下载；首次运行如出现 SmartScreen 提示，选择「更多信息 → 仍要运行」。本工具与任何相机 / 手机品牌无关联。

## 下载与安装

从 GitHub Releases 下载最新版本：

| 文件 | 平台 | 说明 |
|---|---|---|
| **[Backframe-1.0.0.3-windows-x64.zip](https://github.com/zhoumengyang17/Backframe/releases/download/v1.0.0.3/Backframe-1.0.0.3-windows-x64.zip)** | Windows 10 / 11 x64 | 便携包：解压到任意目录，双击 `Backframe.exe` 即可 |
| **[Backframe.exe](https://github.com/zhoumengyang17/Backframe/releases/download/v1.0.0.3/Backframe.exe)** | Windows 10 / 11 x64 | 单文件可执行程序，约 34 MB；页面已内嵌，运行时调用系统 Edge 打开本地页面 |
| **[Backframe.html](https://github.com/zhoumengyang17/Backframe/releases/download/v1.0.0.3/Backframe.html)** | 现代浏览器 | 单文件离线网页版，约 34 MB；下载后用浏览器直接打开即可（推荐 Edge / Chrome） |

- Windows 便携包内含 `Backframe.exe`、`Backframe.html`、`Backframe.ico`、`说明.txt`、`LICENSE` 与第三方说明，不需要安装、不需要联网。
- 也可以直接在本仓库下载源码，打开 `local/index.html`（需与 `local/` 目录一起），或按[从源码构建](#从源码构建)自行打包。
- 当前版本：`v1.0.0.3`（2026-12-23：多帧 HEIC 转 GIF、Live Photo 支持、单机抠图纯色底 MP4、软件 H.264 解除 1920 限制并提速）。

### 校验（SHA-256）

```text
2055dabc9ee44bfee35af1ede40e54b2de6b54c63c44b9447f070b634a28e5f4  Backframe-1.0.0.3-windows-x64.zip
c70d4f06584cbe933d08fcbe4dfcbec3c9f4c73700efdc925fc97545a0bed822  Backframe.exe
5a9b04e47488985fe1073a34536ce258b9575c0562d4b5235cafcc8210e9ad9e  Backframe.html
```

发布页同时提供 [`SHA256SUMS.txt`](https://github.com/zhoumengyang17/Backframe/releases/download/v1.0.0.3/SHA256SUMS.txt)，下载后可用 `sha256sum -c SHA256SUMS.txt` 一键校验。

## Backframe 是什么

Backframe 是一款**把照片 / 视频「放回」相机或手机屏幕里**的离线画面工具：选一台相机或手机，放进一张照片或一段视频，加上文字、EXIF 拍摄信息、水印 / 画框或品牌标识，然后导出成片。它适合做摄影分享图、器材评测配图、朋友圈 / 小红书封面、短视频封面和「假装直出」的样张。

所有处理都在浏览器本地用 Canvas / WebCodecs 完成：图片、视频、EXIF 与成片**不会上传到任何服务器**，断网也能用。

## 功能特性

- **167 台设备库**：128 台相机 + 39 台手机，按厂商与类别分组；支持搜索（含中文品牌别名与简写，如 `佳能r6`、`a7m4`、`富士`）、厂商 / 类别筛选、按 EXIF 自动匹配机型、随机一台；默认机型为 **Ricoh GR IV**。
- **排版模板**：竖构图 9 种 / 横构图 8 种。
  - 经典：分栏原版、分栏旋转（竖屏）、模糊全屏、单机抠图（透明底 PNG / 透明 GIF / 透明 WebM / 纯色底 MP4）、拍立得 Mini、拍立得 Wide；
  - 机型卡片（借鉴 Qing-Frame-Shadow，固定画幅）：上下拼、左机右文、左右拼；左机右文 / 左右拼可选 5 行机型文案（品牌、型号、镜头、参数、日期）。
- **画面调节**：相机背景（虚化照片 / 米白 / 沙色 / 陶土 / 鼠尾草 / 暖灰 / 雾蓝 / 自定义取色与吸管）、画幅比例与自定义比例、裁切位置与缩放、暗角、玻璃反光、胶片颗粒、设备大小与位置。
- **文字 / EXIF / 水印**：
  - 可叠加多段文字，字体、字重、大小、颜色、对齐可调，可在预览中直接拖动；
  - EXIF 多图层（经典 / 编辑部 / 单行），可复制多份自由摆放；自定义 EXIF（相机、镜头、焦距、光圈、快门、ISO、日期），留空项沿用自动识别；
  - 水印分画面内（机签、参数条、细线框）与画框（画廊白边、品牌白框、参数卡、信息条、机型条）共 8 种款式，边框宽度、底色与署名可改。
- **品牌标识**：9 个品牌 SVG Logo + 机型文字，不依赖 EXIF 开关，颜色（自动 / 黑 / 白）与大小可调。
- **一次放入，三种成片**：
  - **照片**：JPEG（可设画质、自动写回 EXIF 并移除 GPS）或 PNG 无损；
  - **动图**：GIF（宽度、帧率、时长可设，单张最多 240 帧）；
  - **视频**：MP4 / WebM，逐帧合成并保留原声；可拖滑块选取任意片段，**本地版不限制视频时长**（没有 10 秒限制）。优先 WebCodecs 导出 H.264 + AAC MP4；环境不支持时自动回退 MediaRecorder H.264、内置软件 H.264（Baseline MP4，不限制最长边 1920）、WebCodecs 非 AVC 或 MediaRecorder 通用兜底。
  - **单机抠图**：支持透明底 PNG 静态照片、透明 GIF 动图与透明 WebM 视频（VP8 alpha + Opus 原声）；导出视频还可选「纯黑底 / 纯白底 / 绿幕底」，改用标准 H.264 + AAC 的 MP4（兼容性最好）；选用该模板不再禁用动图 / 视频，静态照片仍固定导出透明 PNG，MP4 不支持透明通道。
- **界面**：深色 / 浅色 / 跟随设备三段主题切换；左侧编辑栏分区导航（照片 / 设备 / 竖屏 / 画面 / 文字 / 标识 / 导出），点击直达并自动高亮；适配桌面与手机窄屏。
- **导入格式**：图片 JPG / PNG / WebP / AVIF / HEIC / HEIF / GIF，视频 MP4 / MOV / WebM / Live Photo `.livp`。HEIC / HEIF 通过内置 libheif-js 在本机直接解码，无需先导出 JPG；多帧 HEIC 在本机解码为 GIF 动图（最多 240 帧）；Live Photo 支持 `.livp` 包与同名 `.heic` + `.mov` / `.mp4` 配对，按动态视频加载；文件扩展名被改错时也会按文件头魔数识别真实容器。
- **完全离线**：单文件离线网页 `Backframe.html` 不引用任何外部脚本、字体或图片；程序不联网、无统计埋点、无账号。

## 界面截图

| 浅色主题 | 深色主题 |
|---|---|
| ![浅色主题编辑器](docs/assets/editor-light.jpg) | ![深色主题编辑器](docs/assets/editor-dark.jpg) |

| 设备库（167 台） | 首页主视觉 |
|---|---|
| ![设备库](docs/assets/devices.jpg) | ![首页](docs/assets/hero-dark.jpg) |

<p align="center"><img src="docs/assets/mobile-dark.jpg" width="300" alt="移动端窄屏界面"><br><sub>移动端窄屏布局</sub></p>

## 使用步骤

1. **放入照片或视频**：拖拽到页面、点击选择，或按 `Ctrl+V` 粘贴；视频放入后可在「视频片段」里拖动开始 / 结束位置。
2. **选择设备**：直接选一台相机或手机（相机取屏幕面，手机取正面），或点「随机一台」，也可以开启「按 EXIF 自动选机型」。
3. **调整画面**：选背景与排版模板，再微调裁切、暗角、反光、颗粒、设备大小与位置。
4. **添加文字与 EXIF / 水印**：在「04 文字 / EXIF / 水印」里开关画面文字、EXIF 与水印 / 画框；需要相机直出感就开机型水印。
5. **添加品牌标识（可选）**：在「05 品牌标识」里点「＋ 添加品牌 Logo + 机型」。
6. **导出成片**：在「06 导出」里先选照片 / 动图 / 视频，再选文件格式与尺寸；`Ctrl+Enter` 可直接导出，导出中按 `Esc` 可取消（视频 / 动图取消后不会留下残缺文件）。

更多按场景拆解的流程见 [examples/README.md](examples/README.md)。

## 从源码构建

构建只需要 Windows 自带组件和 Node.js，不需要安装 npm 依赖：

- Windows 10 / 11；
- .NET Framework 4.x 的 `csc.exe`（Windows 自带，位于 `C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe`）；
- Node.js 18 或更高（用于把 CSS / JS / 字体 / 图片内联成单文件 HTML）。

在仓库根目录执行：

```powershell
powershell -ExecutionPolicy Bypass -File .\local\build.ps1
```

构建完成后会在项目根目录生成 `Backframe.html` 与 `Backframe.exe`。可执行自检（只解包并写日志，不打开窗口）：

```powershell
.\Backframe.exe --selftest
```

- `local/build-inline.mjs` 负责把 `local/index.html` 用到的全部 CSS / JS / 字体内联成 `Backframe.html`，并检查不得残留任何外链资源。
- `local/build.ps1` 调用 `csc.exe` 把 `Backframe.html` 作为内嵌资源编译成单文件 `Backframe.exe` / `winexe`；`local/Program.cs` 是启动壳，负责解包、单实例与调用系统 Edge。
- 仅调试界面时可以直接用浏览器打开 `local/index.html`（依赖同目录的 `assets/` 与脚本）。

## 项目结构

```text
.
├─ local/                      # 应用源码
│  ├─ index.html               # 页面结构
│  ├─ app.js                   # 合成、导出、设备库、EXIF 等主逻辑
│  ├─ panel-ux.js              # 左侧编辑栏分区导航与滚动高亮
│  ├─ motion.js                # 入场动画与滚动动效
│  ├─ styles.css / theme.css   # 基础样式与深色主题
│  ├─ theme-light.css          # 浅色主题
│  ├─ local.css / polish.css   # 编辑栏与细节打磨
│  ├─ pay-config.js            # 本地版付费开关（默认关闭）
│  ├─ Program.cs               # 单文件 exe 启动壳（C# / WinForms）
│  ├─ build-inline.mjs         # 组装单文件 HTML
│  ├─ build.ps1                # 一键构建 HTML + EXE
│  └─ assets/                  # 设备库、缩略图、品牌 Logo、字体、示例图、第三方库
├─ docs/assets/                # README 界面截图
├─ docs/index.html            # GitHub Pages 项目主页
├─ examples/README.md         # 常见出片场景示例
├─ tests/test_repo.py         # 构建与仓库自检
├─ .github/                   # CI、Issue 模板与 PR 模板
├─ 说明.txt                    # 随包中文使用说明
├─ CHANGELOG.md                # 更新记录
├─ THIRD-PARTY-NOTICES.md      # 第三方组件与素材说明
├─ CONTRIBUTING.md / SECURITY.md / CODE_OF_CONDUCT.md
├─ LICENSE                     # PolyForm Noncommercial 1.0.0
└─ README.md
```

## 隐私与数据

- **全部本地处理**：图片 / 视频读取、画面合成、EXIF 解析与写回、GIF / 视频编码均在当前浏览器 / 本机完成，不上传服务器。
- **无网络请求**：构建时 `build-inline.mjs` 会检查生成页面不残留外链；没有账号、登录、埋点或统计。
- **EXE 行为**：`Backframe.exe` 会把内置页面解包到 `%LOCALAPPDATA%\Backframe\<指纹>\app.html`，并使用独立 Edge 配置目录启动；首次运行后同一构建版本直接复用，不重复解包。自检日志写到同一目录的 `selftest.log`。

## 已知限制

- **HEIC 多图 / 多帧与 Live Photo**：多帧 HEIC 会在本机把主图与后续帧解码为 GIF 动图（单张最多 240 帧，超出只取前 240 帧），可直接导出 GIF；Live Photo 支持 `.livp` 包以及同名 `.heic` + `.mov` / `.mp4` 多选配对，会按动态视频加载，可拖选片段导出 MP4 或 GIF。静态照片导出仍只取主图；不支持把多帧 HEIC 直接导出为多张独立静态图片。
- **透明视频播放**：单机抠图导出的透明 WebM 使用 VP8 alpha，在最新版 Chrome / Edge / Firefox 中可正常显示透明；部分播放器 / 剪辑软件不支持 alpha，会把透明区域显示为黑色。MP4 不支持透明通道，需要 MP4 时可选纯黑 / 纯白 / 绿幕底 + 标准 H.264 视频。
- **软件 H.264 兜底**：没有可用 WebCodecs / MediaRecorder H.264 的环境会回退到内置软件 H.264 编码（Baseline，不再限制最长边 1920，按实际输出尺寸编码）；速度仍慢于 WebCodecs，画质与码率也更保守，推荐最新版 Edge / Chrome。
- **未签名 EXE**：没有购买代码签名证书，SmartScreen 可能提示；请核对本页 SHA-256 并从本仓库 Releases 下载。
- **品牌素材**：内置相机 / 手机产品图与品牌 Logo 仅用于个人非商业创作与展示，相关权利归各品牌所有；详见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)。`v1.0.0.3`（2026-12-23）支持多帧 HEIC 转 GIF、Live Photo（`.livp` / 同名配对）、单机抠图纯色底 MP4，软件 H.264 解除 1920 限制并提速。`v1.0.0.2`（2026-12-23）支持 HEIC / HEIF 本机直解、视频软件 H.264 兜底与单机抠图透明 GIF / 透明 WebM。`v1.0.0.1`（2026-12-21）补齐 CI、测试、社区健康文件、GitHub Pages 项目主页与文档一致性检查，应用代码与 `v1.0.0` 完全相同。首个公开版本 `v1.0.0`（2026-12-20）合并了线上版新功能、青影（Qing-Frame-Shadow）可借鉴的机型卡片与胶片颗粒等设计，并完成了一轮全站 bug / 交互 / UI / 无障碍全面审查修复。

## 许可与致谢

- 本仓库的原创代码、界面与文档采用 **[PolyForm Noncommercial License 1.0.0](LICENSE)**：允许个人非商业使用、修改与分享，**禁止商业倒卖或二次打包销售**；第三方品牌标识、产品图、字体与开源组件不在此许可范围内，详见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。
- 首页封面照片《落花时节又逢君》原图作者：抖音 **@日日葵花🌻**（`tuijitui1982`），仅作首页主视觉展示。
- 机型卡片版式与部分画面质感参考了 **Qing-Frame-Shadow** 的开源实践。
- 使用了 [GSAP](https://gsap.com/) + ScrollTrigger、[mp4-muxer](https://github.com/Vanilagy/mp4-muxer)、[libheif-js](https://github.com/tigermit/libheif-js)（HEIC / HEIF 本机解码）与 [h264-mp4-encoder](https://github.com/TrevorSundberg/h264-mp4-encoder)（软件 H.264 兜底）等优秀开源项目，以及内置的宋体 / 楷体子集字体。
- 相机外观为真实产品图，手机为矢量重绘；各品牌名称与商标归其所有者所有，本工具与任何品牌无关联。

如果这个项目对你有帮助，欢迎 Star、提 Issue 或 PR；也欢迎分享你用 Backframe 做出来的成片。参与贡献前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)、[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) 与 [SECURITY.md](SECURITY.md)。

## English

**Backframe** is a local, offline photo & video composer that places your shot back inside the screen of a camera or phone. Pick one of 167 devices (128 cameras + 39 phones), drop in a photo or video, add text, EXIF metadata, watermarks/frames and brand badges, then export JPEG/PNG photos, GIFs or MP4/WebM videos — everything runs locally in the browser with no uploads or telemetry. HEIC/HEIF images decode locally via the bundled libheif-js; multi-frame HEIC files convert to GIF, Live Photo (`.livp` or `.heic` + `.mov` pair) loads as a video, and single-device cutout mode exports transparent PNG, GIF, VP8-alpha WebM, or solid-background H.264 MP4. Software H.264 fallback has no 1920px side limit. Download the portable Windows package, the single `Backframe.exe`, or the standalone `Backframe.html` from [Releases](https://github.com/zhoumengyang17/Backframe/releases/latest). Source code is under `local/`; build with `powershell -ExecutionPolicy Bypass -File .\local\build.ps1` on Windows with Node.js 18+. Licensed under PolyForm Noncommercial 1.0.0; third-party brand assets and bundled components remain the property of their respective owners.