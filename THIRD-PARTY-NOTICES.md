# 第三方组件与素材说明

Backframe 的原创代码、界面与文档以 [PolyForm Noncommercial License 1.0.0](LICENSE) 发布。以下第三方组件与素材**不在**该许可范围内，其版权与许可归各自权利人所有，仅随本项目用于个人非商业展示与创作，不构成任何品牌合作或背书。

## 开源组件

| 组件 | 用途 | 许可 / 来源 |
|---|---|---|
| [GSAP](https://gsap.com/) + ScrollTrigger | 首页与编辑器的入场、滚动动效 | GreenSock Standard "No Charge" License（https://gsap.com/standard-license/） |
| [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) | 浏览器端 MP4 封装 | MIT License，© Vanilagy |
| [libheif-js](https://github.com/tigermit/libheif-js)（`libheif-bundle.js`，内含 libheif WASM） | 浏览器本地解码 HEIC / HEIF 图像 | GNU LGPL 3.0，libheif © struktur AG 及贡献者；随附 `libheif-LICENSE.txt` |
| [h264-mp4-encoder](https://github.com/TrevorSundberg/h264-mp4-encoder)（`h264-mp4-encoder.web.js`） | 无 WebCodecs H.264 时的软件 H.264 + MP4 兜底 | MIT License，© Trevor Sundberg；内含 minih264（BSD）与 libmp4v2（MPL 1.1 / LGPL）组件，随附 `h264-mp4-encoder-LICENSE.md` |

对应文件位于 `local/assets/vendor/`（本地源码目录 `源码/assets/vendor/`）。各组件完整许可条款请以各自官方仓库及随附许可文件为准。

## 字体

`local/assets/fonts/backframe-songti.woff2`、`backframe-kaiti.woff2` 及其内联版本是为了离线渲染而内置的宋体 / 楷体子集，相关字体版权归原权利人所有；仅随应用内置用于文字排版与成片渲染，不再单独分发字体文件。

## 品牌标识与产品外观

- `local/assets/brands/` 中的品牌 SVG Logo（Apple、Canon、DJI、Fujifilm、Insta360、Leica、Nikon、Panasonic、Sony 等）用于在成片中标识拍摄设备，商标权归各品牌所有者。
- `local/assets/devices/`、`device-thumbs/` 中的相机外观为真实产品图，手机外观为矢量重绘，仅用于个人非商业创作与展示；产品图与外观设计的权利归各品牌所有者。
- 本工具与任何相机 / 手机品牌无关联，也不代表其认可或赞助。

## 照片与示例素材

- 首页主视觉照片《落花时节又逢君》原图作者：抖音 **@日日葵花🌻**（`tuijitui1982`），仅用于首页展示；成片权利归照片作者本人所有。
- `local/assets/demo.jpg` 为随应用提供的演示用示意图；请勿将他人作品处理后声称为原创。

## 使用提醒

- 请勿将本项目或内置品牌素材用于商业广告、商业转售或二次打包销售。
- 如需商业使用，请自行获得相应品牌、字体、图片与组件的授权。