(function () {
  "use strict";

  // 若页面仍缓存着旧构建，强制刷新一次以加载当前脚本（本地版）
  try {
    if (window.BACKFRAME_BUILD && window.BACKFRAME_BUILD !== "20261220-local-theme") {
      const u = new URL(location.href);
      if (!u.searchParams.has("_bf_refresh")) {
        u.searchParams.set("_bf_refresh", String(Date.now()));
        location.replace(u.toString());
        return;
      }
    }
  } catch (e) {}

  const LOCAL_LICENSE = (() => {
    try { return localStorage.getItem("backframe_license") === "1"; } catch (e) { return false; }
  })();
  const PAID_ENABLED = !(window.BACKFRAME_PAY && window.BACKFRAME_PAY.payEnabled === false);
  let IS_PRO = !PAID_ENABLED || !!window.BACKFRAME_PRO;

  /* ------------------------------------------------------------------ */
  /* Device library                                                     */
  /* ------------------------------------------------------------------ */

  const CAMERA_ASSET = {
    w: 685,
    h: 395,
    screen: { x: 45, y: 79, w: 357, h: 272 }
  };

  const DEVICES = [
    {
      id: "ricoh-gr3", name: "Ricoh GR III", short: "GR III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "口袋街拍 · 写实", mark: "GR", baseWidth: 0.533, bodyAspect: 685 / 395,
      screen: { x: 45 / 685, y: 79 / 395, w: 357 / 685, h: 272 / 395, r: 0.009 },
      thumb: ["#d9a15f", "#302318"]
    },
    {
      id: "x100vi", name: "Fujifilm X100VI", short: "X100VI", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "混合取景 · 银顶", mark: "X100VI", baseWidth: 0.55, bodyAspect: 1754 / 1026,
      screen: { x: 0.0729, y: 0.2965, w: 0.5732, h: 0.6381, r: 0.008 },
      thumb: ["#d8d2c6", "#3c2d1e"]
    },
    {
      id: "r6ii", name: "Canon EOS R6 II", short: "R6 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 速度", mark: "R6 II", baseWidth: 0.57, bodyAspect: 650 / 466,
      screen: { x: 0.1075, y: 0.4341, w: 0.5062, h: 0.4967, r: 0.007 },
      thumb: ["#9a6a4a", "#15110d"]
    },
    {
      id: "q3", name: "Leica Q3", short: "Q3", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 极简", mark: "Q3", baseWidth: 0.54, bodyAspect: 985 / 528,
      screen: { x: 0.2648, y: 0.3374, w: 0.4528, h: 0.5644, r: 0.007 },
      thumb: ["#b23a32", "#171310"]
    },
    {
      id: "s9", name: "Lumix S9", short: "S9", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 轻巧", mark: "S9", baseWidth: 0.55, bodyAspect: 1780 / 1049,
      screen: { x: 0.1465, y: 0.3465, w: 0.5538, h: 0.6129, r: 0.007 },
      thumb: ["#ded9ce", "#6b4f35"]
    },
    {
      id: "gfx100ii", name: "Fujifilm GFX100 II", short: "GFX100 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "中画幅 · 旗舰", mark: "GFX100 II", baseWidth: 0.56, bodyAspect: 1139 / 885,
      screen: { x: 0.1162, y: 0.4803, w: 0.4305, h: 0.4214, r: 0.007 },
      thumb: ["#b08a58", "#15110d"]
    },
    {
      id: "z6iii", name: "Nikon Z6 III", short: "Z6 III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 新基准", mark: "Z6 III", baseWidth: 0.55, bodyAspect: 1200 / 838,
      screen: { x: 0.1112, y: 0.4072, w: 0.5556, h: 0.5464, r: 0.007 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "action5", name: "DJI Osmo Action 5 Pro", short: "Action 5 Pro", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "运动相机 · 前置屏", mark: "ACTION 5 PRO", baseWidth: 0.56, bodyAspect: 1037 / 660,
      screen: { x: 0.0898, y: 0.1915, w: 0.3992, h: 0.6554, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "pocket3", name: "DJI Osmo Pocket 3", short: "Pocket 3", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "口袋云台 · 横屏", mark: "POCKET 3", baseWidth: 0.21, bodyAspect: 430 / 1109,
      screen: { x: 0.0688, y: 0.4120, w: 0.8535, h: 0.1886, r: 0.010 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "djipocket4", name: "DJI Osmo Pocket 4", short: "Pocket 4", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "口袋云台 · 1英寸", mark: "POCKET 4", baseWidth: 0.20, bodyAspect: 911 / 2546,
      screen: { x: 0.0511, y: 0.3757, w: 0.8993, h: 0.1895, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "djipocket4p", name: "DJI Osmo Pocket 4P", short: "Pocket 4P", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "双主摄口袋云台", mark: "POCKET 4P", baseWidth: 0.18, bodyAspect: 562 / 1667,
      screen: { x: 0.0613, y: 0.4507, w: 0.8860, h: 0.1741, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "insta360lunaultra", name: "Insta360 Luna Ultra", short: "Luna Ultra", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "徕卡双摄 · 8K 口袋云台", mark: "LUNA ULTRA", baseWidth: 0.18, bodyAspect: 864 / 2417,
      screen: { x: 0.0834, y: 0.3949, w: 0.8383, h: 0.1732, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "rc2", name: "DJI RC 2", short: "RC 2", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "无人机遥控器 · 5.5\" 屏", mark: "RC 2", baseWidth: 0.55, bodyAspect: 850 / 687,
      screen: { x: 0.1153, y: 0.4282, w: 0.7678, h: 0.5143, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "hasselblad503cx", name: "Hasselblad 503CX", short: "503CX", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "中画幅 · 腰平取景", mark: "503CX", baseWidth: 0.33, bodyAspect: 1280 / 1904,
      screen: { x: 0.2604, y: 0.4129, w: 0.4164, h: 0.2722, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr50", name: "Canon EOS R50", short: "R50", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻量", mark: "R50", baseWidth: 0.55, bodyAspect: 393 / 296,
      screen: { x: 0.1480, y: 0.4105, w: 0.5649, h: 0.4842, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr50v", name: "Canon EOS R50 V", short: "R50 V", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · Vlog", mark: "R50 V", baseWidth: 0.56, bodyAspect: 777 / 503,
      screen: { x: 0.1205, y: 0.2780, w: 0.6335, h: 0.6484, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonyzve10ii", name: "Sony ZV-E10 II", short: "ZV-E10 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "Vlog · APS-C", mark: "ZV-E10 II", baseWidth: 0.55, bodyAspect: 326 / 181,
      screen: { x: 0.1595, y: 0.2514, w: 0.5317, h: 0.6372, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxt6", name: "Fujifilm X-T6", short: "X-T6", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 银色", mark: "X-T6", baseWidth: 0.55, bodyAspect: 856 / 566,
      screen: { x: 0.1215, y: 0.4413, w: 0.5028, h: 0.4888, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonzf", name: "Nikon Zf", short: "Zf", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 复古", mark: "Zf", baseWidth: 0.55, bodyAspect: 600 / 408,
      screen: { x: 0.1257, y: 0.4657, w: 0.4890, h: 0.4753, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "hasselbladx2dii", name: "Hasselblad X2D II 100C", short: "X2D II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "中画幅 · 一亿像素", mark: "X2D II", baseWidth: 0.38, bodyAspect: 308 / 401,
      screen: { x: 0.1081, y: 0.6752, w: 0.4861, h: 0.2689, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "panasonics5ii", name: "Panasonic LUMIX S5 II", short: "S5 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 视频", mark: "S5 II", baseWidth: 0.55, bodyAspect: 1197 / 898,
      screen: { x: 0.1560, y: 0.5227, w: 0.4915, h: 0.4199, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonzr", name: "Nikon ZR", short: "ZR", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 视频机", mark: "ZR", baseWidth: 0.55, bodyAspect: 410 / 259,
      screen: { x: 0.1293, y: 0.1731, w: 0.6488, h: 0.6873, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "djiosmo360ii", name: "DJI Osmo 360 II", short: "Osmo 360 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全景 · 运动", mark: "OSMO 360", baseWidth: 0.32, bodyAspect: 195 / 261,
      screen: { x: 0.1342, y: 0.5038, w: 0.7487, h: 0.3193, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "insta360x6", name: "Insta360 X6", short: "X6", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全景 · 运动", mark: "X6", baseWidth: 0.22, bodyAspect: 387 / 750,
      screen: { x: 0.1296, y: 0.4505, w: 0.7383, h: 0.4983, r: 0.120 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "insta360acepro3", name: "Insta360 Ace Pro 3", short: "Ace Pro 3", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "运动相机 · 街拍", mark: "ACE PRO 3", baseWidth: 0.5, bodyAspect: 650 / 432,
      screen: { x: 0.0855, y: 0.2186, w: 0.3567, h: 0.5247, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr8", name: "Canon EOS R8", short: "R8", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 轻量", mark: "R8", baseWidth: 0.55, bodyAspect: 1262 / 859,
      screen: { x: 0.1409, y: 0.4266, w: 0.5359, h: 0.4992, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz8", name: "Nikon Z 8", short: "Z 8", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旗舰", mark: "Z 8", baseWidth: 0.55, bodyAspect: 1387 / 1078,
      screen: { x: 0.1271, y: 0.4661, w: 0.4986, h: 0.4283, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya6700", name: "Sony α6700", short: "α6700", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻量", mark: "α6700", baseWidth: 0.55, bodyAspect: 694 / 387,
      screen: { x: 0.1367, y: 0.3003, w: 0.5359, h: 0.6217, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxs20", name: "Fujifilm X-S20", short: "X-S20", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻便", mark: "X-S20", baseWidth: 0.55, bodyAspect: 684 / 440,
      screen: { x: 0.1644, y: 0.4321, w: 0.4903, h: 0.4939, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "om1ii", name: "OM System OM-1 II", short: "OM-1 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "M43 · 旗舰", mark: "OM-1 II", baseWidth: 0.55, bodyAspect: 500 / 356,
      screen: { x: 0.1326, y: 0.4156, w: 0.5097, h: 0.5180, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "ricohgriv", name: "Ricoh GR IV", short: "GR IV", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 口袋", mark: "GR IV", baseWidth: 0.53, bodyAspect: 1031 / 608,
      screen: { x: 0.0539, y: 0.2793, w: 0.6174, h: 0.6464, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr5ii", name: "Canon EOS R5 II", short: "R5 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旗舰", mark: "R5 II", baseWidth: 0.55, bodyAspect: 1042 / 780,
      screen: { x: 0.1188, y: 0.4507, w: 0.5152, h: 0.4927, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "lumixg9ii", name: "Panasonic LUMIX G9 II", short: "G9 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "M43 · 速度", mark: "G9 II", baseWidth: 0.55, bodyAspect: 992 / 757,
      screen: { x: 0.1547, y: 0.5254, w: 0.5069, h: 0.4398, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "gfx100rf", name: "Fujifilm GFX100RF", short: "GFX100RF", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "中画幅 · 固定镜头", mark: "GFX100RF", baseWidth: 0.55, bodyAspect: 804 / 508,
      screen: { x: 0.1215, y: 0.3569, w: 0.5138, h: 0.5465, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonixus95is", name: "Canon IXUS 95 IS", short: "IXUS 95 IS", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "CCD · 卡片", mark: "IXUS 95 IS", baseWidth: 0.52, bodyAspect: 402 / 262,
      screen: { x: 0.1136, y: 0.2525, w: 0.5589, h: 0.6438, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canong7xii", name: "Canon PowerShot G7 X Mark II", short: "G7 X II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "1 英寸 · 卡片", mark: "G7 X II", baseWidth: 0.52, bodyAspect: 869 / 539,
      screen: { x: 0.0483, y: 0.1965, w: 0.6975, h: 0.7415, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonixus105", name: "Canon IXUS 105", short: "IXUS 105", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "CCD · 卡片", mark: "IXUS 105", baseWidth: 0.52, bodyAspect: 553 / 371,
      screen: { x: 0.0456, y: 0.2249, w: 0.5981, h: 0.6650, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonydsct700", name: "Sony Cyber-shot DSC-T700", short: "DSC-T700", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "CCD · 卡片", mark: "DSC-T700", baseWidth: 0.52, bodyAspect: 869 / 556,
      screen: { x: 0.0622, y: 0.1473, w: 0.8343, h: 0.7383, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonzfc", name: "Nikon Zfc", short: "Zfc", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "复古 · APS-C", mark: "Zfc", baseWidth: 0.54, bodyAspect: 1400 / 918,
      screen: { x: 0.1367, y: 0.4387, w: 0.5097, h: 0.5161, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz30", name: "Nikon Z30", short: "Z30", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "Vlog · APS-C", mark: "Z30", baseWidth: 0.55, bodyAspect: 1351 / 766,
      screen: { x: 0.1146, y: 0.3076, w: 0.5511, h: 0.6310, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz50", name: "Nikon Z50", short: "Z50", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻便", mark: "Z50", baseWidth: 0.55, bodyAspect: 1375 / 982,
      screen: { x: 0.1036, y: 0.4163, w: 0.5843, h: 0.5338, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7iv", name: "Sony Alpha 7 IV", short: "A7 IV", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 基准", mark: "A7 IV", baseWidth: 0.55, bodyAspect: 621 / 423,
      screen: { x: 0.1202, y: 0.4263, w: 0.5028, h: 0.4948, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7v", name: "Sony Alpha 7 V", short: "A7 V", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 新一代", mark: "A7 V", baseWidth: 0.56, bodyAspect: 1202 / 828,
      screen: { x: 0.1276, y: 0.4144, w: 0.5041, h: 0.5268, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7c2", name: "Sony Alpha 7C II", short: "A7C II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 轻巧", mark: "A7C II", baseWidth: 0.52, bodyAspect: 1646 / 889, noShadow: true,
      screen: { x: 0.1153, y: 0.3044, w: 0.5361, h: 0.6521, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr10", name: "Canon EOS R10", short: "R10", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻量", mark: "R10", baseWidth: 0.55, bodyAspect: 1400 / 1024,
      screen: { x: 0.1271, y: 0.4329, w: 0.5994, h: 0.5061, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz6ii", name: "Nikon Z6 II", short: "Z6 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 均衡", mark: "Z6 II", baseWidth: 0.55, bodyAspect: 1372 / 990,
      screen: { x: 0.1105, y: 0.4293, w: 0.5580, h: 0.4747, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikon-z6", name: "Nikon Z6", short: "Z6", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 初代", mark: "Z6", baseWidth: 0.56, bodyAspect: 685 / 493,
      screen: { x: 0.1057, y: 0.4194, w: 0.5628, h: 0.4872, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz50ii", name: "Nikon Z50 II", short: "Z50 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻巧", mark: "Z50 II", baseWidth: 0.55, bodyAspect: 1260 / 890,
      screen: { x: 0.1341, y: 0.3976, w: 0.5775, h: 0.5755, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz5ii", name: "Nikon Z5 II", short: "Z5 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 均衡", mark: "Z5 II", baseWidth: 0.56, bodyAspect: 1746 / 1252,
      screen: { x: 0.1248, y: 0.4266, w: 0.5532, h: 0.5251, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canoneosr", name: "Canon EOS R", short: "EOS R", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 初代", mark: "EOS R", baseWidth: 0.56, bodyAspect: 1064 / 798,
      screen: { x: 0.0670, y: 0.4410, w: 0.6338, h: 0.5387, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond800", name: "Nikon D800", short: "D800", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "D800", baseWidth: 0.56, bodyAspect: 758 / 626,
      screen: { x: 0.1944, y: 0.4629, w: 0.4303, h: 0.4212, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond750", name: "Nikon D750", short: "D750", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 均衡", mark: "D750", baseWidth: 0.56, bodyAspect: 1072 / 850,
      screen: { x: 0.1894, y: 0.5073, w: 0.4542, h: 0.4343, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond4s", name: "Nikon D4S", short: "D4S", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旗舰", mark: "D4S", baseWidth: 0.56, bodyAspect: 551 / 519,
      screen: { x: 0.1816, y: 0.3898, w: 0.4035, h: 0.3215, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7iii", name: "Sony Alpha 7 III", short: "A7 III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 基准", mark: "A7 III", baseWidth: 0.56, bodyAspect: 1275 / 893,
      screen: { x: 0.1127, y: 0.4036, w: 0.5127, h: 0.5028, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7ii", name: "Sony Alpha 7 II", short: "A7 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 五轴防抖", mark: "A7 II", baseWidth: 0.56, bodyAspect: 983 / 684,
      screen: { x: 0.1140, y: 0.4099, w: 0.5088, h: 0.4837, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7rii", name: "Sony Alpha 7R II", short: "A7R II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "A7R II", baseWidth: 0.56, bodyAspect: 1722 / 1199,
      screen: { x: 0.1192, y: 0.4078, w: 0.5062, h: 0.4946, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7sii", name: "Sony Alpha 7S II", short: "A7S II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 暗光", mark: "A7S II", baseWidth: 0.56, bodyAspect: 1537 / 1072,
      screen: { x: 0.1127, y: 0.3997, w: 0.5036, h: 0.4900, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7riii", name: "Sony Alpha 7R III", short: "A7R III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "A7R III", baseWidth: 0.56, bodyAspect: 728 / 511,
      screen: { x: 0.1088, y: 0.4101, w: 0.5140, h: 0.4869, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya9ii", name: "Sony Alpha 9 II", short: "A9 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 速度", mark: "A9 II", baseWidth: 0.56, bodyAspect: 1454 / 1010,
      screen: { x: 0.1153, y: 0.4013, w: 0.5153, h: 0.4958, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond6", name: "Nikon D6", short: "D6", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旗舰", mark: "D6", baseWidth: 0.56, bodyAspect: 859 / 863,
      screen: { x: 0.1829, y: 0.3978, w: 0.3892, h: 0.2975, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond500", name: "Nikon D500", short: "D500", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 速度", mark: "D500", baseWidth: 0.56, bodyAspect: 899 / 686,
      screen: { x: 0.2089, y: 0.5135, w: 0.4282, h: 0.4224, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonyrx100m7", name: "Sony RX100 VII", short: "RX100 VII", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "1英寸 · 便携", mark: "RX100 VII", baseWidth: 0.5, bodyAspect: 617 / 358,
      screen: { x: 0.0608, y: 0.0907, w: 0.6842, h: 0.8153, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonyzve1", name: "Sony ZV-E1", short: "ZV-E1", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · Vlog", mark: "ZV-E1", baseWidth: 0.56, bodyAspect: 627 / 349,
      screen: { x: 0.1166, y: 0.2113, w: 0.5595, h: 0.6864, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7c", name: "Sony Alpha 7C", short: "A7C", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 轻巧", mark: "A7C", baseWidth: 0.56, bodyAspect: 752 / 402,
      screen: { x: 0.1127, y: 0.2565, w: 0.5244, h: 0.6612, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonp1000", name: "Nikon COOLPIX P1000", short: "P1000", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "长焦 · 便携", mark: "P1000", baseWidth: 0.5, bodyAspect: 1230 / 992,
      screen: { x: 0.1166, y: 0.4842, w: 0.4490, h: 0.4189, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond5600", name: "Nikon D5600", short: "D5600", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 入门", mark: "D5600", baseWidth: 0.56, bodyAspect: 1147 / 896,
      screen: { x: 0.1101, y: 0.3818, w: 0.6023, h: 0.5889, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond7500", name: "Nikon D7500", short: "D7500", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 均衡", mark: "D7500", baseWidth: 0.56, bodyAspect: 1278 / 933,
      screen: { x: 0.1530, y: 0.3836, w: 0.5049, h: 0.4895, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canong7x3", name: "Canon PowerShot G7 X Mark III", short: "G7 X III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "1英寸 · Vlog", mark: "G7 X III", baseWidth: 0.5, bodyAspect: 765 / 458,
      screen: { x: 0.0465, y: 0.1899, w: 0.7037, h: 0.7576, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canon6d2", name: "Canon EOS 6D Mark II", short: "6D II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 入门", mark: "6D II", baseWidth: 0.56, bodyAspect: 656 / 506,
      screen: { x: 0.1400, y: 0.4557, w: 0.4607, h: 0.4128, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canon90d", name: "Canon EOS 90D", short: "90D", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 均衡", mark: "90D", baseWidth: 0.56, bodyAspect: 493 / 368,
      screen: { x: 0.1457, y: 0.4629, w: 0.4713, h: 0.4330, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canon80d", name: "Canon EOS 80D", short: "80D", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 中端", mark: "80D", baseWidth: 0.56, bodyAspect: 1221 / 927,
      screen: { x: 0.1479, y: 0.4528, w: 0.4720, h: 0.4249, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr6iii", name: "Canon EOS R6 Mark III", short: "R6 III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 均衡", mark: "R6 III", baseWidth: 0.56, bodyAspect: 1126 / 827,
      screen: { x: 0.1001, y: 0.4470, w: 0.5198, h: 0.5122, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canon60d", name: "Canon EOS 60D", short: "60D", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 经典", mark: "60D", baseWidth: 0.56, bodyAspect: 1428 / 1055,
      screen: { x: 0.1218, y: 0.4371, w: 0.4776, h: 0.4732, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canon5d4", name: "Canon EOS 5D Mark IV", short: "5D IV", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 经典", mark: "5D IV", baseWidth: 0.56, bodyAspect: 645 / 503,
      screen: { x: 0.1465, y: 0.4441, w: 0.4620, h: 0.4016, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr100", name: "Canon EOS R100", short: "R100", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 入门", mark: "R100", baseWidth: 0.56, bodyAspect: 1043 / 782,
      screen: { x: 0.0776, y: 0.3683, w: 0.6582, h: 0.5668, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7riv", name: "Sony Alpha 7R IV", short: "A7R IV", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "A7R IV", baseWidth: 0.56, bodyAspect: 1259 / 876,
      screen: { x: 0.1140, y: 0.3988, w: 0.5075, h: 0.4987, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya9iii", name: "Sony Alpha 9 III", short: "A9 III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 速度", mark: "A9 III", baseWidth: 0.56, bodyAspect: 993 / 688,
      screen: { x: 0.1153, y: 0.3986, w: 0.5192, h: 0.5702, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond780", name: "Nikon D780", short: "D780", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 均衡", mark: "D780", baseWidth: 0.56, bodyAspect: 880 / 698,
      screen: { x: 0.2011, y: 0.5087, w: 0.4594, h: 0.4260, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond850", name: "Nikon D850", short: "D850", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "D850", baseWidth: 0.56, bodyAspect: 881 / 724,
      screen: { x: 0.2050, y: 0.5305, w: 0.4438, h: 0.4048, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr1", name: "Canon EOS R1", short: "R1", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旗舰", mark: "R1", baseWidth: 0.56, bodyAspect: 2000 / 1938,
      screen: { x: 0.1066, y: 0.3643, w: 0.4449, h: 0.3492, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr3", name: "Canon EOS R3", short: "R3", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 速度", mark: "R3", baseWidth: 0.56, bodyAspect: 2000 / 1964,
      screen: { x: 0.0872, y: 0.3273, w: 0.5176, h: 0.3796, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr6", name: "Canon EOS R6", short: "R6", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 均衡", mark: "R6", baseWidth: 0.56, bodyAspect: 2000 / 1466,
      screen: { x: 0.0994, y: 0.4380, w: 0.5149, h: 0.5279, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr7", name: "Canon EOS R7", short: "R7", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 速度", mark: "R7", baseWidth: 0.56, bodyAspect: 1400 / 997,
      screen: { x: 0.1092, y: 0.4073, w: 0.5409, h: 0.5641, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz5", name: "Nikon Z5", short: "Z5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 入门", mark: "Z5", baseWidth: 0.56, bodyAspect: 1382 / 991,
      screen: { x: 0.1040, y: 0.4178, w: 0.5714, h: 0.4853, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz7", name: "Nikon Z7", short: "Z7", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "Z7", baseWidth: 0.56, bodyAspect: 1366 / 980,
      screen: { x: 0.1001, y: 0.4143, w: 0.5694, h: 0.4948, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz7ii", name: "Nikon Z7 II", short: "Z7 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "Z7 II", baseWidth: 0.56, bodyAspect: 1384 / 991,
      screen: { x: 0.0980, y: 0.4148, w: 0.5954, h: 0.5446, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya1ii", name: "Sony Alpha 1 II", short: "A1 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旗舰", mark: "A1 II", baseWidth: 0.56, bodyAspect: 975 / 672,
      screen: { x: 0.1253, y: 0.4039, w: 0.5053, h: 0.5501, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya1", name: "Sony Alpha 1", short: "A1", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旗舰", mark: "A1", baseWidth: 0.56, bodyAspect: 1237 / 862,
      screen: { x: 0.1185, y: 0.4033, w: 0.4988, h: 0.5316, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonyfx3", name: "Sony FX3", short: "FX3", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 电影机", mark: "FX3", baseWidth: 0.60, bodyAspect: 1400 / 851,
      screen: { x: 0.0828, y: 0.2576, w: 0.5465, h: 0.6563, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7rv", name: "Sony Alpha 7R V", short: "A7R V", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "A7R V", baseWidth: 0.56, bodyAspect: 907 / 627,
      screen: { x: 0.1114, y: 0.4051, w: 0.5101, h: 0.5612, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya7siii", name: "Sony Alpha 7S III", short: "A7S III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 视频", mark: "A7S III", baseWidth: 0.56, bodyAspect: 1238 / 865,
      screen: { x: 0.1219, y: 0.4389, w: 0.4985, h: 0.5310, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canonr5", name: "Canon EOS R5", short: "R5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 8K", mark: "R5", baseWidth: 0.55, bodyAspect: 320 / 234,
      screen: { x: 0.1146, y: 0.4338, w: 0.5313, h: 0.5185, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya9", name: "Sony Alpha 9", short: "A9", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 速度", mark: "A9", baseWidth: 0.55, bodyAspect: 1254 / 877,
      screen: { x: 0.1133, y: 0.4133, w: 0.5069, h: 0.4918, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikonz9", name: "Nikon Z9", short: "Z9", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "旗舰 · 方块机", mark: "Z9", baseWidth: 0.55, bodyAspect: 1226 / 1179,
      screen: { x: 0.1229, y: 0.3882, w: 0.4917, h: 0.3189, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxh2", name: "Fujifilm X-H2", short: "X-H2", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 高像素", mark: "X-H2", baseWidth: 0.55, bodyAspect: 1067 / 736,
      screen: { x: 0.1114, y: 0.4418, w: 0.5387, h: 0.5200, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmx100v", name: "Fujifilm X100V", short: "X100V", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 固定镜头", mark: "X100V", baseWidth: 0.52, bodyAspect: 1400 / 781,
      screen: { x: 0.0919, y: 0.2900, w: 0.5517, h: 0.6476, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxe4", name: "Fujifilm X-E4", short: "X-E4", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻巧", mark: "X-E4", baseWidth: 0.55, bodyAspect: 1000 / 576,
      screen: { x: 0.0893, y: 0.2651, w: 0.5828, h: 0.6565, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxs10", name: "Fujifilm X-S10", short: "X-S10", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 防抖", mark: "X-S10", baseWidth: 0.55, bodyAspect: 1000 / 650,
      screen: { x: 0.1582, y: 0.4229, w: 0.5296, h: 0.5078, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxm5", name: "Fujifilm X-M5", short: "X-M5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · Vlog", mark: "X-M5", baseWidth: 0.52, bodyAspect: 1400 / 794,
      screen: { x: 0.1478, y: 0.2234, w: 0.6088, h: 0.7149, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxt30ii", name: "Fujifilm X-T30 II", short: "X-T30 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻巧", mark: "X-T30 II", baseWidth: 0.55, bodyAspect: 1173 / 770,
      screen: { x: 0.1361, y: 0.4068, w: 0.5400, h: 0.5226, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxt5", name: "Fujifilm X-T5", short: "X-T5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 复古", mark: "X-T5", baseWidth: 0.55, bodyAspect: 1246 / 829,
      screen: { x: 0.1022, y: 0.4365, w: 0.5373, h: 0.4982, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "iphone16pro", name: "iPhone 16 Pro", short: "16 Pro", type: "phone",
      desc: "钛金属 · 灵动岛", mark: "iPhone", baseWidth: 0.225, aspect: 0.462,
      frameA: "#c6beb1", frameB: "#71695d", button: "#8b8478", screenR: 0.105, island: "island",
      thumb: ["#c9b8a3", "#252525"]
    },
    {
      id: "s24ultra", name: "Galaxy S24 Ultra", short: "S24 Ultra", type: "phone",
      desc: "钛金属 · 直角", mark: "S24", baseWidth: 0.230, aspect: 0.455,
      frameA: "#8f8a80", frameB: "#3e3b37", button: "#6b665f", screenR: 0.055, island: "punch",
      thumb: ["#8f8a80", "#1b1b1b"]
    },
    {
      id: "canonrp", name: "Canon EOS RP", short: "EOS RP", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 轻量", mark: "EOS RP", baseWidth: 0.55, bodyAspect: 1200 / 791,
      screen: { x: 0.121, y: 0.3955, w: 0.561, h: 0.5445, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },    {
      id: "canonm50ii", name: "Canon EOS M50 II", short: "M50 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 入门", mark: "M50 II", baseWidth: 0.55, bodyAspect: 804 / 578,
      screen: { x: 0.1219, y: 0.3495, w: 0.6269, h: 0.583, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },    {
      id: "fujifilmxt50", name: "Fujifilm X-T50", short: "X-T50", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 复古", mark: "X-T50", baseWidth: 0.55, bodyAspect: 1200 / 758,
      screen: { x: 0.145, y: 0.4367, w: 0.4808, h: 0.4947, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },    {
      id: "nikond3500", name: "Nikon D3500", short: "D3500", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 入门", mark: "D3500", baseWidth: 0.56, bodyAspect: 1200 / 954,
      screen: { x: 0.07, y: 0.4361, w: 0.4908, h: 0.4686, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },    {
      id: "iphone16promax", name: "iPhone 16 Pro Max", short: "16 Pro Max", type: "phone",
      desc: "钛金属 · 大屏", mark: "iPhone", baseWidth: 0.235, aspect: 0.47,
      frameA: "#c6beb1", frameB: "#71695d", button: "#8b8478", screenR: 0.105, island: "island",
      thumb: ["#c9b8a3", "#252525"]
    },    {
      id: "iphone15promax", name: "iPhone 15 Pro Max", short: "15 Pro Max", type: "phone",
      desc: "钛金属 · 5x 长焦", mark: "iPhone", baseWidth: 0.235, aspect: 0.468,
      frameA: "#b9b2a6", frameB: "#6a6358", button: "#857e72", screenR: 0.105, island: "island",
      thumb: ["#b9b2a6", "#252525"]
    },    {
      id: "iphone17pro", name: "iPhone 17 Pro", short: "17 Pro", type: "phone",
      desc: "铝合金 · 横向镜头", mark: "iPhone", baseWidth: 0.225, aspect: 0.466,
      frameA: "#d8d2c8", frameB: "#7d766b", button: "#8f887c", screenR: 0.105, island: "island",
      thumb: ["#d8d2c8", "#252525"]
    },    {
      id: "iphone16", name: "iPhone 16", short: "16", type: "phone",
      desc: "铝合金 · 灵动岛", mark: "iPhone", baseWidth: 0.22, aspect: 0.461,
      frameA: "#8fa3c4", frameB: "#4c5a72", button: "#6c7890", screenR: 0.105, island: "island",
      thumb: ["#8fa3c4", "#1d2330"]
    },    {
      id: "iphone15", name: "iPhone 15", short: "15", type: "phone",
      desc: "融色玻璃 · 灵动岛", mark: "iPhone", baseWidth: 0.22, aspect: 0.461,
      frameA: "#a8b8a0", frameB: "#5c6a56", button: "#71806c", screenR: 0.105, island: "island",
      thumb: ["#a8b8a0", "#1b211b"]
    },    {
      id: "s25ultra", name: "Galaxy S25 Ultra", short: "S25 Ultra", type: "phone",
      desc: "钛金属 · 圆角", mark: "S25", baseWidth: 0.23, aspect: 0.458,
      frameA: "#9a958b", frameB: "#45423d", button: "#6b665f", screenR: 0.075, island: "punch",
      thumb: ["#9a958b", "#1b1b1b"]
    },    {
      id: "s24plus", name: "Galaxy S24+", short: "S24+", type: "phone",
      desc: "铝合金 · 直屏", mark: "S24", baseWidth: 0.225, aspect: 0.455,
      frameA: "#7d8590", frameB: "#3d434c", button: "#59606b", screenR: 0.06, island: "punch",
      thumb: ["#7d8590", "#16181c"]
    },    {
      id: "xiaomi14ultra", name: "Xiaomi 14 Ultra", short: "14 Ultra", type: "phone",
      desc: "一英寸 · 徕卡", mark: "14 Ultra", baseWidth: 0.232, aspect: 0.455,
      frameA: "#4a4d52", frameB: "#22252a", button: "#33363b", screenR: 0.06, island: "punch",
      thumb: ["#4a4d52", "#141518"]
    },    {
      id: "pura70ultra", name: "Huawei Pura 70 Ultra", short: "Pura 70 Ultra", type: "phone",
      desc: "伸缩镜头 · XMAGE", mark: "Pura", baseWidth: 0.23, aspect: 0.455,
      frameA: "#b8a48c", frameB: "#6d5e4c", button: "#7d6f5c", screenR: 0.06, island: "punch",
      thumb: ["#b8a48c", "#1c1915"]
    },    {
      id: "vivox100ultra", name: "vivo X100 Ultra", short: "X100 Ultra", type: "phone",
      desc: "一英寸 · 蔡司", mark: "X100", baseWidth: 0.23, aspect: 0.455,
      frameA: "#5a6570", frameB: "#2c323a", button: "#3d4550", screenR: 0.06, island: "punch",
      thumb: ["#5a6570", "#14171b"]
    },    {
      id: "findx8pro", name: "OPPO Find X8 Pro", short: "Find X8 Pro", type: "phone",
      desc: "双潜望 · 哈苏", mark: "Find X8", baseWidth: 0.23, aspect: 0.455,
      frameA: "#cfc6b8", frameB: "#7b7468", button: "#8a8377", screenR: 0.06, island: "punch",
      thumb: ["#cfc6b8", "#1c1a17"]
    },    {
      id: "pixel9pro", name: "Google Pixel 9 Pro", short: "Pixel 9 Pro", type: "phone",
      desc: "Tensor · 计算摄影", mark: "Pixel", baseWidth: 0.225, aspect: 0.455,
      frameA: "#b9b4ab", frameB: "#6a665f", button: "#7b776f", screenR: 0.07, island: "punch",
      thumb: ["#b9b4ab", "#191817"]
    },    {
      id: "magic6pro", name: "Honor Magic 6 Pro", short: "Magic 6 Pro", type: "phone",
      desc: "鹰眼相机 · 巨犀玻璃", mark: "Magic 6", baseWidth: 0.23, aspect: 0.455,
      frameA: "#6b7a66", frameB: "#39433a", button: "#4a5649", screenR: 0.06, island: "punch",
      thumb: ["#6b7a66", "#141815"]
    },
    {
      id: "fujifilmxe5", name: "Fujifilm X-E5", short: "X-E5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 4020 万像素", mark: "X-E5", baseWidth: 0.52, bodyAspect: 623 / 342,
      screen: { x: 0.092, y: 0.266, w: 0.553, h: 0.668, r: 0.004 },
      thumb: ["#c9c4b8", "#181818"]
    },    {
      id: "sonya6400", name: "Sony Alpha 6400", short: "α6400", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 实时追踪", mark: "α6400", baseWidth: 0.53, bodyAspect: 875 / 456,
      screen: { x: 0.098, y: 0.36, w: 0.506, h: 0.552, r: 0.004 },
      thumb: ["#c9c4b8", "#181818"]
    },    {
      id: "canonm6ii", name: "Canon EOS M6 Mark II", short: "M6 II", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 3250 万像素", mark: "M6 Mark II", baseWidth: 0.55, bodyAspect: 1200 / 685,
      screen: { x: 0.045, y: 0.265, w: 0.585, h: 0.69, r: 0.004 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "action6", name: "DJI Osmo Action 6", short: "Action 6", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "运动相机 · 可变光圈", mark: "ACTION 6", baseWidth: 0.56, bodyAspect: 740 / 489,
      screen: { x: 0.0737, y: 0.1642, w: 0.3918, h: 0.5862, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "panasonics5", name: "Panasonic LUMIX S5", short: "S5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 视频", mark: "S5", baseWidth: 0.55, bodyAspect: 740 / 520,
      screen: { x: 0.147, y: 0.4747, w: 0.5067, h: 0.4832, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "panasonics1h", name: "Panasonic LUMIX S1H", short: "S1H", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 电影视频", mark: "S1H", baseWidth: 0.56, bodyAspect: 740 / 539,
      screen: { x: 0.159, y: 0.5256, w: 0.4689, h: 0.4393, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond7000", name: "Nikon D7000", short: "D7000", type: "camera", kind: "photo",
      desc: "APS-C · 经典中端", mark: "D7000", baseWidth: 0.56, bodyAspect: 1230 / 970,
      screen: { x: 0.1855, y: 0.4375, w: 0.4542, h: 0.4219, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "insta360acepro", name: "Insta360 Ace Pro", short: "Ace Pro", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "运动相机 · 8K", mark: "ACE PRO", baseWidth: 0.2, bodyAspect: 0.7648261758691206,
      screen: { x: 0.123, y: 0.0767, w: 0.6898, h: 0.3088, r: 0.008 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonya6300", name: "Sony α6300", short: "α6300", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 轻巧", mark: "α6300", baseWidth: 0.56, bodyAspect: 949 / 502,
      screen: { x: 0.0744, y: 0.3087, w: 0.6062, h: 0.5998, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "action4", name: "DJI Osmo Action 4", short: "Action 4", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "运动相机 · 1/1.3英寸", mark: "ACTION 4", baseWidth: 0.56, bodyAspect: 872 / 557,
      screen: { x: 0.1067, y: 0.1903, w: 0.3463, h: 0.5440, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "canon5d3", name: "Canon EOS 5D Mark III", short: "5D III", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 经典", mark: "5D Mark III", baseWidth: 0.56, bodyAspect: 1045 / 808,
      screen: { x: 0.1550, y: 0.4394, w: 0.4600, h: 0.3973, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "fujifilmxt4", name: "Fujifilm X-T4", short: "X-T4", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "APS-C · 防抖旗舰", mark: "X-T4", baseWidth: 0.55, bodyAspect: 1382 / 913,
      screen: { x: 0.1006, y: 0.3987, w: 0.4899, h: 0.4863, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "goprohero13", name: "GoPro HERO13 Black", short: "HERO13", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "运动相机 · 5.3K", mark: "HERO13", baseWidth: 0.56, bodyAspect: 924 / 652,
      screen: { x: 0.1260, y: 0.2055, w: 0.3500, h: 0.4908, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "hasselbladx2d100c", name: "Hasselblad X2D 100C", short: "X2D 100C", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "中画幅 · 一亿像素", mark: "X2D 100C", baseWidth: 0.55, bodyAspect: 1191 / 867,
      screen: { x: 0.0630, y: 0.3137, w: 0.5350, h: 0.5456, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "insta360x5", name: "Insta360 X5", short: "X5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全景 · 8K", mark: "X5", baseWidth: 0.22, bodyAspect: 191 / 488,
      screen: { x: 0.0785, y: 0.3770, w: 0.6492, h: 0.3730, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "leicam11", name: "Leica M11", short: "M11", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 旁轴", mark: "M11", baseWidth: 0.54, bodyAspect: 1140 / 652,
      screen: { x: 0.2280, y: 0.2791, w: 0.5170, h: 0.6242, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikond810", name: "Nikon D810", short: "D810", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 高像素", mark: "D810", baseWidth: 0.56, bodyAspect: 1139 / 910,
      screen: { x: 0.1756, y: 0.4615, w: 0.4260, h: 0.4253, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "nikondf", name: "Nikon Df", short: "Df", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "全画幅 · 复古", mark: "Df", baseWidth: 0.55, bodyAspect: 1417 / 1131,
      screen: { x: 0.1540, y: 0.4598, w: 0.4610, h: 0.4492, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "om5", name: "OM System OM-5", short: "OM-5", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "M43 · 轻便", mark: "OM-5", baseWidth: 0.55, bodyAspect: 924 / 606,
      screen: { x: 0.0985, y: 0.3660, w: 0.5931, h: 0.6191, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "panasonicgh7", name: "Panasonic LUMIX GH7", short: "GH7", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "M43 · 视频旗舰", mark: "GH7", baseWidth: 0.56, bodyAspect: 906 / 638,
      screen: { x: 0.1380, y: 0.4750, w: 0.4470, h: 0.4500, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "ricohgr3x", name: "Ricoh GR IIIx", short: "GR IIIx", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "口袋街拍 · 40mm", mark: "GR IIIx", baseWidth: 0.533, bodyAspect: 644 / 384,
      screen: { x: 0.0540, y: 0.2318, w: 0.6490, h: 0.7266, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonyfx30", name: "Sony FX30", short: "FX30", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "Super35 · 电影机", mark: "FX30", baseWidth: 0.6, bodyAspect: 956 / 588,
      screen: { x: 0.0780, y: 0.2568, w: 0.5570, h: 0.6531, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    {
      id: "sonyzve10", name: "Sony ZV-E10", short: "ZV-E10", type: "camera", kind: "photo", defaultFit: "cover",
      desc: "Vlog · APS-C", mark: "ZV-E10", baseWidth: 0.55, bodyAspect: 685 / 365,
      screen: { x: 0.1241, y: 0.2055, w: 0.5606, h: 0.7233, r: 0.006 },
      thumb: ["#c9c4b8", "#181818"]
    },
    /* ---- 2026 秋季新一代手机（2026-12-20 更新） ---- */
    {
      id: "iphone18pro", name: "iPhone 18 Pro", short: "18 Pro", type: "phone",
      desc: "A20 Pro · 可变光圈 · 小灵动岛", mark: "iPhone", baseWidth: 0.225, aspect: 0.466,
      frameA: "#8a5a5e", frameB: "#4a2e33", button: "#6d4448", screenR: 0.105, island: "island",
      thumb: ["#8a5a5e", "#251314"]
    },
    {
      id: "iphone18promax", name: "iPhone 18 Pro Max", short: "18 Pro Max", type: "phone",
      desc: "A20 Pro · 大屏 · 可变光圈", mark: "iPhone", baseWidth: 0.235, aspect: 0.47,
      frameA: "#a9bccd", frameB: "#566a7b", button: "#748a9c", screenR: 0.105, island: "island",
      thumb: ["#a9bccd", "#1a2026"]
    },
    {
      id: "iphoneduo", name: "iPhone Duo", short: "Duo", type: "phone",
      desc: "首款折叠屏 · 钛金属", mark: "iPhone", baseWidth: 0.235, aspect: 0.48,
      frameA: "#d8d2c8", frameB: "#7d766b", button: "#8f887c", screenR: 0.105, island: "island",
      thumb: ["#d8d2c8", "#252525"]
    },
    {
      id: "iphoneair", name: "iPhone Air", short: "Air", type: "phone",
      desc: "5.6mm 超薄 · 单摄", mark: "iPhone", baseWidth: 0.225, aspect: 0.466,
      frameA: "#d9d6cf", frameB: "#807c74", button: "#96928a", screenR: 0.105, island: "island",
      thumb: ["#d9d6cf", "#232323"]
    },
    {
      id: "iphone17", name: "iPhone 17", short: "17", type: "phone",
      desc: "A19 · 120Hz 高刷", mark: "iPhone", baseWidth: 0.22, aspect: 0.461,
      frameA: "#b3a8cc", frameB: "#5f5678", button: "#7b7194", screenR: 0.105, island: "island",
      thumb: ["#b3a8cc", "#1e1a2a"]
    },
    {
      id: "iphone17promax", name: "iPhone 17 Pro Max", short: "17 Pro Max", type: "phone",
      desc: "A19 Pro · 大屏", mark: "iPhone", baseWidth: 0.235, aspect: 0.47,
      frameA: "#4f6b9e", frameB: "#283a5e", button: "#3b4f7c", screenR: 0.105, island: "island",
      thumb: ["#4f6b9e", "#131a2b"]
    },
    {
      id: "iphone17e", name: "iPhone 17e", short: "17e", type: "phone",
      desc: "A19 · 亲民款", mark: "iPhone", baseWidth: 0.22, aspect: 0.461,
      frameA: "#3f3f42", frameB: "#1d1d20", button: "#2b2b2e", screenR: 0.105, island: "island",
      thumb: ["#3f3f42", "#101012"]
    },
    {
      id: "vivox500promax", name: "vivo X500 Pro Max", short: "X500 Pro Max", type: "phone",
      desc: "天玑 9600 Pro · 蔡司 2 亿长焦", mark: "X500", baseWidth: 0.232, aspect: 0.455,
      frameA: "#a8b6c4", frameB: "#566578", button: "#6f8093", screenR: 0.075, island: "punch",
      thumb: ["#a8b6c4", "#14181d"]
    },
    {
      id: "vivox500pro", name: "vivo X500 Pro", short: "X500 Pro", type: "phone",
      desc: "天玑 9600 Pro · 蔡司 APO", mark: "X500", baseWidth: 0.228, aspect: 0.455,
      frameA: "#c68a63", frameB: "#7d4e33", button: "#a26844", screenR: 0.075, island: "punch",
      thumb: ["#c68a63", "#1e140d"]
    },
    {
      id: "vivox500", name: "vivo X500", short: "X500", type: "phone",
      desc: "天玑 9600M · 7500mAh", mark: "X500", baseWidth: 0.228, aspect: 0.455,
      frameA: "#b3a690", frameB: "#6b6152", button: "#857963", screenR: 0.07, island: "punch",
      thumb: ["#b3a690", "#1c1813"]
    },
    {
      id: "xiaomi18promax", name: "Xiaomi 18 Pro Max", short: "18 Pro Max", type: "phone",
      desc: "徕卡双 2 亿 · 超级至尊版", mark: "18 Pro Max", baseWidth: 0.232, aspect: 0.455,
      frameA: "#8f3b45", frameB: "#4b1c24", button: "#6a2a32", screenR: 0.06, island: "punch",
      thumb: ["#8f3b45", "#170a0c"]
    },
    {
      id: "xiaomi18pro", name: "Xiaomi 18 Pro", short: "18 Pro", type: "phone",
      desc: "徕卡双 2 亿 · 背屏", mark: "18 Pro", baseWidth: 0.228, aspect: 0.455,
      frameA: "#4b5c94", frameB: "#232c4d", button: "#36416b", screenR: 0.06, island: "punch",
      thumb: ["#4b5c94", "#10121e"]
    },
    {
      id: "findx10promax", name: "OPPO Find X10 Pro Max", short: "Find X10 Pro Max", type: "phone",
      desc: "哈苏三 2 亿 · 天玑 9600 Pro", mark: "Find X10", baseWidth: 0.232, aspect: 0.455,
      frameA: "#d5d0c6", frameB: "#807b72", button: "#98928a", screenR: 0.06, island: "punch",
      thumb: ["#d5d0c6", "#1c1a17"]
    },
    {
      id: "findx10", name: "OPPO Find X10", short: "Find X10", type: "phone",
      desc: "哈苏影像 · 天玑 9600M", mark: "Find X10", baseWidth: 0.228, aspect: 0.455,
      frameA: "#aebccb", frameB: "#5b6a7a", button: "#75859a", screenR: 0.06, island: "punch",
      thumb: ["#aebccb", "#13171c"]
    },
    {
      id: "magic9promax", name: "Honor Magic9 Pro Max", short: "Magic9 Pro Max", type: "phone",
      desc: "阿莱双 2 亿 · 掌中电影机", mark: "Magic9", baseWidth: 0.232, aspect: 0.455,
      frameA: "#3c4a44", frameB: "#1d2622", button: "#2b3732", screenR: 0.06, island: "punch",
      thumb: ["#3c4a44", "#0e1311"]
    },
    {
      id: "magic9", name: "Honor Magic9", short: "Magic9", type: "phone",
      desc: "阿莱影像 · 小巧旗舰", mark: "Magic9", baseWidth: 0.222, aspect: 0.455,
      frameA: "#b5a58e", frameB: "#685e4f", button: "#82755f", screenR: 0.06, island: "punch",
      thumb: ["#b5a58e", "#1a1610"]
    },
    {
      id: "s26ultra", name: "Galaxy S26 Ultra", short: "S26 Ultra", type: "phone",
      desc: "钛金属 · 智慧防窥屏", mark: "S26", baseWidth: 0.23, aspect: 0.458,
      frameA: "#8f7fa8", frameB: "#4a4060", button: "#695c80", screenR: 0.075, island: "punch",
      thumb: ["#8f7fa8", "#15121c"]
    },
    {
      id: "s26plus", name: "Galaxy S26+", short: "S26+", type: "phone",
      desc: "漫游蓝 · 大屏直屏", mark: "S26", baseWidth: 0.228, aspect: 0.455,
      frameA: "#7d95b5", frameB: "#3e4f6b", button: "#5b7092", screenR: 0.06, island: "punch",
      thumb: ["#7d95b5", "#121822"]
    },
    {
      id: "pixel11proxl", name: "Google Pixel 11 Pro XL", short: "Pixel 11 Pro XL", type: "phone",
      desc: "Tensor G6 · 氛围灯带 · 大屏", mark: "Pixel", baseWidth: 0.232, aspect: 0.455,
      frameA: "#c97a4e", frameB: "#7a4428", button: "#9a5a38", screenR: 0.07, island: "punch",
      thumb: ["#c97a4e", "#1f120a"]
    },
    {
      id: "pixel11pro", name: "Google Pixel 11 Pro", short: "Pixel 11 Pro", type: "phone",
      desc: "Tensor G6 · 氛围灯带", mark: "Pixel", baseWidth: 0.225, aspect: 0.455,
      frameA: "#7b8fa6", frameB: "#3f4d60", button: "#566880", screenR: 0.07, island: "punch",
      thumb: ["#7b8fa6", "#13181e"]
    },
    {
      id: "mate90promax", name: "Huawei Mate 90 Pro Max", short: "Mate 90 Pro Max", type: "phone",
      desc: "星环镜头 · 旗舰大屏", mark: "Mate 90", baseWidth: 0.232, aspect: 0.455,
      frameA: "#8a7758", frameB: "#463a28", button: "#665640", screenR: 0.06, island: "punch",
      thumb: ["#8a7758", "#17120b"]
    },
    {
      id: "mate90pro", name: "Huawei Mate 90 Pro", short: "Mate 90 Pro", type: "phone",
      desc: "星环镜头 · 旗舰", mark: "Mate 90", baseWidth: 0.228, aspect: 0.455,
      frameA: "#4c525a", frameB: "#252a30", button: "#363c44", screenR: 0.06, island: "punch",
      thumb: ["#4c525a", "#111417"]
    },
    {
      id: "mate90", name: "Huawei Mate 90", short: "Mate 90", type: "phone",
      desc: "直屏旗舰 · 睿影影像", mark: "Mate 90", baseWidth: 0.226, aspect: 0.455,
      frameA: "#d9d4c8", frameB: "#7f7a6e", button: "#948e82", screenR: 0.06, island: "punch",
      thumb: ["#d9d4c8", "#1d1b17"]
    },
    {
      id: "oneplus16", name: "OnePlus 16", short: "16", type: "phone",
      desc: "第六代骁龙 8 · 185 帧高刷", mark: "OnePlus", baseWidth: 0.228, aspect: 0.455,
      frameA: "#4e6a58", frameB: "#24332a", button: "#37493d", screenR: 0.06, island: "punch",
      thumb: ["#4e6a58", "#101712"]
    },
  ];

  function deviceBrand(name) {
    const n = String(name || "").toLowerCase();
    if (n.startsWith("canon")) return "Canon";
    if (n.startsWith("fujifilm")) return "Fujifilm";
    if (n.startsWith("ricoh")) return "Ricoh";
    if (n.startsWith("leica")) return "Leica";
    if (n.startsWith("panasonic") || n.startsWith("lumix")) return "LUMIX";
    if (n.startsWith("nikon")) return "Nikon";
    if (n.startsWith("sony")) return "Sony";
    if (n.startsWith("om system")) return "OM SYSTEM";
    if (n.startsWith("dji")) return "DJI";
    if (n.startsWith("hasselblad")) return "Hasselblad";
    if (n.startsWith("insta360")) return "Insta360";
    if (n.startsWith("iphone")) return "Apple";
    if (n.startsWith("galaxy")) return "Samsung";
    if (n.startsWith("xiaomi") || n.startsWith("redmi")) return "Xiaomi";
    if (n.startsWith("huawei")) return "Huawei";
    if (n.startsWith("vivo")) return "vivo";
    if (n.startsWith("oppo") || n.startsWith("find x")) return "OPPO";
    if (n.startsWith("honor") || n.startsWith("magic")) return "Honor";
    if (n.startsWith("google") || n.startsWith("pixel")) return "Google";
    if (n.startsWith("oneplus")) return "OnePlus";
    if (n.startsWith("sigma")) return "Sigma";
    if (n.startsWith("pentax")) return "Pentax";
    if (n.startsWith("gopro")) return "GoPro";
    if (n.startsWith("kodak")) return "Kodak";
    if (n.startsWith("polaroid")) return "Polaroid";
    return "其他";
  }

  const BRAND_ORDER = ["Canon", "Sony", "Nikon", "Fujifilm", "LUMIX", "Ricoh", "Leica", "OM SYSTEM", "Hasselblad", "DJI", "Insta360", "Apple", "Samsung", "Xiaomi", "Huawei", "vivo", "OPPO", "Honor", "Google", "OnePlus", "Sigma", "Pentax", "GoPro", "Kodak", "Polaroid"];
  const CAT_ORDER = ["微单", "单反", "中画幅", "电影机", "卡片机", "云台相机", "运动相机", "无人机", "手机"];
  const CAT_OVERRIDES = { sonyfx3: "电影机", sonyfx30: "电影机", nikonzr: "电影机", nikondf: "单反" };

  function brandRank(brand) {
    const i = BRAND_ORDER.indexOf(brand);
    return i < 0 ? BRAND_ORDER.length : i;
  }

  function catRank(cat) {
    const i = CAT_ORDER.indexOf(cat);
    return i < 0 ? CAT_ORDER.length : i;
  }

  function deviceCategory(dev) {
    if (dev.type === "phone") return "手机";
    const name = dev.name || "";
    if (CAT_OVERRIDES[dev.id]) return CAT_OVERRIDES[dev.id];
    if (/GFX|X2D|503CX|X1D/i.test(name)) return "中画幅";
    if (/Osmo Pocket|Luna Ultra/i.test(name)) return "云台相机";
    if (/Osmo Action|Osmo 360|Ace Pro|HERO|Insta360 X|GO 3|GO Ultra/i.test(name)) return "运动相机";
    if (/RC 2|Mavic|Mini \d|Air \d/i.test(name)) return "无人机";
    if (/Nikon D\d/i.test(name) || /EOS (5D|6D|7D|\d{2}D)/i.test(name) || /Pentax K-/i.test(name)) return "单反";
    if (/Ricoh GR|X100|COOLPIX|PowerShot|IXUS|Cyber-shot|DSC-|D-Lux|LX100|RX100|RX1/i.test(name)) return "卡片机";
    return "微单";
  }

  DEVICES.forEach((dev) => {
    dev.brand = deviceBrand(dev.name);
    dev.cat = deviceCategory(dev);
  });

  DEVICES.sort((x, y) =>
    brandRank(x.brand) - brandRank(y.brand) ||
    catRank(x.cat) - catRank(y.cat) ||
    x.name.localeCompare(y.name, "zh-CN")
  );

  const DEVICE_MAP = new Map(DEVICES.map((d) => [d.id, d]));
  const CAMERA_COUNT = DEVICES.filter((d) => d.type === "camera").length;
  const PHONE_COUNT = DEVICES.filter((d) => d.type === "phone").length;
  const DEVICE_TOTAL = DEVICES.length;

  /* ------------------------------------------------------------------ */
  /* 设备搜索 / 中文厂商 / 别名 / EXIF 型号自动套机型（借鉴 Qing-Frame-Shadow） */
  /* ------------------------------------------------------------------ */

  const BRAND_ZH = {
    Canon: "佳能", Sony: "索尼", Nikon: "尼康", Fujifilm: "富士", LUMIX: "松下", Ricoh: "理光",
    Leica: "徕卡", "OM SYSTEM": "奥林巴斯", Hasselblad: "哈苏", DJI: "大疆", Insta360: "影石",
    Apple: "苹果", Samsung: "三星", Xiaomi: "小米", Huawei: "华为", vivo: "vivo", OPPO: "OPPO",
    Honor: "荣耀", Google: "谷歌", OnePlus: "一加", Sigma: "适马", Pentax: "宾得",
    GoPro: "GoPro", Kodak: "柯达", Polaroid: "宝丽来"
  };

  // 常见简称 / 习惯写法（按设备 id）；中文厂商名前缀由搜索逻辑自动拆开匹配
  const DEVICE_ALIASES = {
    "ricoh-gr3": ["gr3", "街拍"], "ricohgriv": ["gr4"], "ricohgr3x": ["gr3x", "gr3x"],
    "q3": ["q3"], "s9": ["s9"], "gfx100ii": ["gfx100ii"], "gfx100rf": ["gfx100rf"],
    "z6iii": ["z63", "z6m3"], "nikonz6ii": ["z62", "z6m2"], "nikonz5ii": ["z52"], "nikonz7ii": ["z72"],
    "nikonz50ii": ["z502"], "nikonzf": ["zf"], "nikonzfc": ["zfc"], "nikonzr": ["zr"],
    "sonya7iv": ["a7m4", "a74", "7m4", "a7m4"], "sonya7v": ["a7m5", "a75"],
    "sonya7c2": ["a7c2", "a7cm2"], "sonya7c": ["a7c"],
    "sonya7iii": ["a7m3", "a73", "7m3"], "sonya7ii": ["a7m2", "a72"],
    "sonya7riii": ["a7r3"], "sonya7riv": ["a7r4"], "sonya7rv": ["a7r5"], "sonya7rii": ["a7r2"],
    "sonya7sii": ["a7s2"], "sonya7siii": ["a7s3"], "sonya1": ["a1"], "sonya1ii": ["a1m2", "a12"],
    "sonya9": ["a9"], "sonya9ii": ["a9m2"], "sonya9iii": ["a9m3"],
    "sonya6700": ["a6700"], "sonya6400": ["a6400"], "sonya6300": ["a6300"],
    "sonyzve10": ["zve10"], "sonyzve10ii": ["zve10m2", "zve102"], "sonyzve1": ["zve1"],
    "sonyrx100m7": ["rx100m7", "黑卡7", "黑卡"], "sonydsct700": ["t700", "黑卡"], "sonyfx3": ["fx3"], "sonyfx30": ["fx30"],
    "r6ii": ["r6m2", "r62"], "canonr6iii": ["r6m3", "r63"], "canonr5ii": ["r5m2", "r52"],
    "canonr50v": ["r50v"], "canonr100": ["r100"], "canoneosr": ["eosr"], "canonrp": ["rp"],
    "canon5d4": ["5d4", "5d4"], "canon5d3": ["5d3"], "canon6d2": ["6d2"],
    "canong7xii": ["g7x2"], "canong7x3": ["g7x3"], "canonixus95is": ["ixus95", "95is"], "canonixus105": ["ixus105"],
    "canonm50ii": ["m50m2", "m502"], "canonm6ii": ["m6m2", "m62"],
    "fujifilmxt5": ["xt5"], "fujifilmxt4": ["xt4"], "fujifilmxt6": ["xt6"], "fujifilmxt50": ["xt50"],
    "fujifilmxt30ii": ["xt302", "xt30m2"], "fujifilmxh2": ["xh2"], "fujifilmxs20": ["xs20"], "fujifilmxs10": ["xs10"],
    "fujifilmxe4": ["xe4"], "fujifilmxe5": ["xe5"], "fujifilmxm5": ["xm5"],
    "panasonics5ii": ["s5m2", "s52"], "panasonics1h": ["s1h"], "lumixg9ii": ["g9m2", "g92"], "panasonicgh7": ["gh7"],
    "om1ii": ["om1m2"], "leicam11": ["m11"], "hasselbladx2dii": ["x2dii"], "hasselbladx2d100c": ["x2d"],
    "action5": ["action5", "action5pro"], "action4": ["action4"], "action6": ["action6"],
    "pocket3": ["pocket3"], "djipocket4": ["pocket4"], "djipocket4p": ["pocket4p"],
    "insta360x5": ["x5"], "insta360x6": ["x6"], "insta360acepro": ["acepro"], "insta360acepro3": ["acepro3"],
    "goprohero13": ["hero13"], "iphone16pro": ["16pro"], "iphone16promax": ["16promax"],
    "iphone15promax": ["15promax"], "iphone17pro": ["17pro"], "s24ultra": ["s24u"], "s25ultra": ["s25u"],
    "s24plus": ["s24+"], "xiaomi14ultra": ["14ultra"], "pura70ultra": ["pura70"], "vivox100ultra": ["x100ultra"],
    "findx8pro": ["findx8"], "pixel9pro": ["pixel9"], "magic6pro": ["magic6"],
    "iphone18pro": ["18pro"], "iphone18promax": ["18promax", "18pm"], "iphoneduo": ["duo", "折叠"],
    "iphoneair": ["air"], "iphone17": ["17标准版"], "iphone17promax": ["17promax", "17pm"], "iphone17e": ["17e"],
    "vivox500promax": ["x500promax", "x500pm"], "vivox500pro": ["x500pro", "x500p"], "vivox500": ["x500"],
    "xiaomi18pro": ["18pro", "小米18pro"], "xiaomi18promax": ["18promax", "小米18promax"],
    "findx10promax": ["findx10", "x10pm"], "findx10": ["x10"],
    "magic9promax": ["magic9"], "magic9": ["magic9"],
    "s26ultra": ["s26u"], "s26plus": ["s26+"],
    "pixel11proxl": ["pixel11"], "pixel11pro": ["pixel11"],
    "mate90promax": ["mate90"], "mate90pro": ["mate90"], "mate90": ["mate90"],
    "oneplus16": ["一加16", "oneplus"]
  };

  // 品牌词 / 系列词剥离（EXIF 的 Model 常常不带品牌，或者带 ILCE / DC 等前缀）
  function stripModelAffixes(raw) {
    let t = String(raw || "").trim().toLowerCase();
    const lead = /^(canon|sony|nikon|fujifilm|panasonic|lumix|ricoh|leica|om system|om digital solutions|hasselblad|dji|insta360|gopro|apple|samsung|xiaomi|huawei|vivo|oppo|honor|google|oneplus|sigma|pentax|kodak|polaroid|eos|alpha|osmo|pixel|galaxy|digital|cyber-shot|cybershot|ilce|dsc|dc)[\s\-_]*/i;
    for (let i = 0; i < 4; i++) {
      const next = t.replace(lead, "");
      if (next === t) break;
      t = next;
    }
    return t;
  }

  const ROMAN_MAP = { viii: "8", vii: "7", vi: "6", iv: "4", iii: "3", ii: "2", v: "5" };

  // 统一型号写法：去品牌、Mark→空格、罗马数字→阿拉伯数字、去符号
  function normModelKey(raw) {
    let t = String(raw || "").toLowerCase().replace(/ilce[\s-]?(\d+)([crs]?)m(\d+)/g, "ilce-$1$2$3"); // ILCE-7CM2 → ilce-7c2
    t = stripModelAffixes(t);
    t = t.replace(/mark\s*/g, " ");
    t = t.replace(/(^|[^a-z])(viii|vii|vi|iv|iii|ii|v)(?=$|[^a-z])/g, (m, pre, r) => pre + ROMAN_MAP[r]);
    t = t.replace(/[^a-z0-9]/g, "");
    t = t.replace(/(\d)m(?=\d)/g, "$1"); // R6m2 / ZV-E10M2 → r62 / zve102（只处理数字后紧跟的 m，避免 X-M5 被压成 x5）
    return t;
  }

  // 少数 EXIF 写法和本机型号对不上的，直接点名
  const EXIF_MODEL_FIX = {
    "1": "sonya1", "9": "sonya9", om1: "om1ii",
    ilce7m4: "sonya7iv", ilce7m5: "sonya7v", ilce7cm2: "sonya7c2", ilce7c: "sonya7c",
    ilce7m3: "sonya7iii", ilce7m2: "sonya7ii", ilce7rm5: "sonya7rv", ilce7rm4: "sonya7riv",
    ilce7rm3: "sonya7riii", ilce7rm2: "sonya7rii", ilce7sm3: "sonya7siii", ilce7sm2: "sonya7sii",
    ilce1: "sonya1", ilce1m2: "sonya1ii", ilce9m3: "sonya9iii", ilce9m2: "sonya9ii", ilce9: "sonya9",
    ilce6700: "sonya6700", ilce6400: "sonya6400", ilce6300: "sonya6300",
    ilce7rm5m2: "sonya7rv", dscrx100m7: "sonyrx100m7", dsct700: "sonydsct700",
    "dcs5m2": "panasonics5ii", "dcg9m2": "lumixg9ii",
    "ricohgriii": "ricoh-gr3", "ricohgriiix": "ricohgr3x", "ricohgriv": "ricohgriv",
    om1markii: "om1ii", om1m2: "om1ii",
    "samsunggals24ultra": "s24ultra", sms928b: "s24ultra", sms926b: "s24plus", sms938b: "s25ultra"
  };

  let exifKeyIndex = null;
  function exifKeyIndexBuild() {
    if (exifKeyIndex) return exifKeyIndex;
    const idx = new Map();
    for (const dev of DEVICES) {
      const keys = [dev.name, dev.short, dev.mark, dev.id];
      for (const k of keys) {
        const nk = normModelKey(k);
        if (!nk || nk.length < 2) continue;
        if (!idx.has(nk)) idx.set(nk, dev.id);
      }
    }
    exifKeyIndex = idx;
    return idx;
  }

  // 按 EXIF 的 Make + Model（或型号字符串）猜出本机设备库里的设备 id
  function matchDeviceFromExif(exif) {
    if (!exif) return "";
    const raw = String((exif.make ? exif.make + " " : "") + (exif.model || "")).trim();
    if (!raw) return "";
    const key = normModelKey(raw);
    const modelOnly = normModelKey(exif.model || "");
    for (const k of [key, modelOnly]) {
      if (!k) continue;
      if (EXIF_MODEL_FIX[k] && DEVICE_MAP.has(EXIF_MODEL_FIX[k])) return EXIF_MODEL_FIX[k];
      const idx = exifKeyIndexBuild();
      if (idx.has(k)) return idx.get(k);
    }
    // 包含匹配（长键优先）：e.g. "NIKON Z 6_2" 归一后 z62；"Canon EOS R6 Mark II" 归一后 r62
    const idx = exifKeyIndexBuild();
    let best = "";
    let bestLen = 0;
    for (const [k, id] of idx) {
      if (k.length < 4) continue;
      if ((key && key.includes(k)) || (modelOnly && modelOnly.includes(k))) {
        if (k.length > bestLen) { bestLen = k.length; best = id; }
      }
    }
    if (best) return best;
    // 反向：EXIF 型号较短时，看设备键是否以它结尾（e.g. Model = "ILCE-7M4" → 74）
    for (const [k, id] of idx) {
      if (k.length < 4) continue;
      if (key.length >= 4 && k.includes(key) && key.length > bestLen) { bestLen = key.length; best = id; }
    }
    return best;
  }

  function deviceSearchText(dev) {
    const parts = [dev.name, dev.short, dev.mark, dev.id, dev.brand, dev.cat, BRAND_ZH[dev.brand] || ""];
    if (DEVICE_ALIASES[dev.id]) parts.push(...DEVICE_ALIASES[dev.id]);
    return parts.join(" ").toLowerCase();
  }

  function deviceMatchesQuery(dev, query) {
    const tokens = String(query || "").toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    const hay = deviceSearchText(dev);
    const compact = hay.replace(/[^a-z0-9\u4e00-\u9fff]/g, "");
    const zhList = Object.values(BRAND_ZH).map((v) => v.toLowerCase());
    for (const tok of tokens) {
      const tokCompact = tok.replace(/[^a-z0-9\u4e00-\u9fff]/g, "");
      let ok = !tokCompact || hay.includes(tok) || compact.includes(tokCompact);
      if (!ok) {
        // 中文厂商前缀 + 型号连写（「佳能r6」「索尼a7m4」「富士x100vi」）
        for (const zh of zhList) {
          if (tok.startsWith(zh) && tok.length > zh.length) {
            const rest = tok.slice(zh.length).replace(/[^a-z0-9]/g, "");
            if (rest && hay.includes(zh) && compact.includes(rest)) { ok = true; break; }
          }
        }
      }
      if (!ok) return false;
    }
    return true;
  }

  function syncDeviceCounts() {
    const total = DEVICE_TOTAL;
    if (els.deviceCountLabel) els.deviceCountLabel.textContent = CAMERA_COUNT + " 相机 / " + PHONE_COUNT + " 手机";
    const tag = document.querySelector(".tagline-meta");
    if (tag) tag.textContent = total + " 台设备 · 本地处理";
    const heroMeta = document.querySelector(".hero-meta span");
    if (heroMeta) heroMeta.textContent = total + " 台设备";
    const libCount = document.querySelector("#libraryBtn b");
    if (libCount) libCount.textContent = String(total);
    const modalCount = document.getElementById("modalDeviceCount");
    if (modalCount) modalCount.textContent = String(total);
    $$(".modal-tabs button").forEach((btn) => {
      const b = btn.querySelector("b");
      if (!b) return;
      const filter = btn.dataset.filter;
      b.textContent = String(filter === "camera" ? CAMERA_COUNT : filter === "phone" ? PHONE_COUNT : total);
    });
  }

  const DEVICE_BRAND = {
    "ricoh-gr3": "RICOH",
    x100vi: "FUJIFILM",
    a7cii: "SONY",
    r6ii: "Canon",
    zf: "Nikon",
    q3: "LEICA",
    s9: "LUMIX",
    om1: "OM SYSTEM",
    x2d: "HASSELBLAD",
    gfx100ii: "FUJIFILM"
  };

  const DEVICE_ACCENT = {
    x100vi: "line",
    a7cii: "dot",
    r6ii: "line",
    zf: "line",
    q3: "dot",
    s9: "dot",
    om1: "line",
    x2d: "square",
    gfx100ii: "square"
  };

  const DEVICE_ACCENT_COLOR = {
    x100vi: "#b23a32",
    a7cii: "#d58a3f",
    r6ii: "#b23a32",
    zf: "#d6b24a",
    q3: "#b23a32",
    s9: "#b23a32",
    om1: "#8fa6b8",
    x2d: "#c98a4a",
    gfx100ii: "#b08a58"
  };

  const DEVICE_UI = {
    x100vi: {
      logo: "FUJIFILM", model: "X100VI", font: "sans", accent: "#b23a32",
      dpad: ["DRIVE", "ISO", "WB", "AF"], menu: "MENU/OK", af: "AF-L", dial: "MODE", btns: ["PLAY", "DISP"]
    },
    a7cii: {
      logo: "SONY", model: "α7C II", font: "sans", accent: "#d58a3f",
      dpad: ["DRIVE", "ISO", "WB", "AF"], menu: "MENU", af: "AF-ON", dial: "MODE", btns: ["PLAY", "C2"]
    },
    r6ii: {
      logo: "Canon", model: "EOS R6 MARK II", font: "serif", accent: "#b23a32",
      dpad: ["DRIVE", "ISO", "WB", "AF"], menu: "Q", af: "AF-ON", dial: "MODE", btns: ["PLAY", "INFO"]
    },
    zf: {
      logo: "Nikon", model: "Z f", font: "sans", accent: "#d6b24a",
      dpad: ["QUAL", "ISO", "WB", "AF"], menu: "i", af: "AF-ON", dial: "MODE", btns: ["PLAY", "DISP"]
    },
    q3: {
      logo: "LEICA", model: "Q3", font: "serif", accent: "#b23a32",
      dpad: ["ISO", "WB", "AF", "EV"], menu: "MENU", af: "AF/L", dial: "MODE", btns: ["PLAY", "FN"]
    },
    s9: {
      logo: "LUMIX", model: "S9", font: "sans", accent: "#b23a32",
      dpad: ["ISO", "WB", "AF", "EV"], menu: "Q", af: "AF-ON", dial: "MODE", btns: ["PLAY", "DISP"]
    },
    om1: {
      logo: "OM SYSTEM", model: "OM-1", font: "sans", accent: "#8fa6b8",
      dpad: ["ISO", "WB", "AF", "AE"], menu: "MENU", af: "AF-ON", dial: "MODE", btns: ["PLAY", "INFO"]
    },
    x2d: {
      logo: "HASSELBLAD", model: "X2D 100C", font: "serif", accent: "#c98a4a",
      dpad: ["ISO", "WB", "AF", "AE"], menu: "MENU", af: "AF", dial: "MODE", btns: ["PLAY", "FN"]
    },
    gfx100ii: {
      logo: "FUJIFILM", model: "GFX100 II", font: "sans", accent: "#b08a58",
      dpad: ["ISO", "WB", "AF", "AE"], menu: "MENU/OK", af: "AF-ON", dial: "MODE", btns: ["PLAY", "DISP"]
    }
  };

  const SHAPE_CORNER = {
    dslr: 0.034,
    modern: 0.038,
    retro: 0.03,
    rangefinder: 0.028,
    minimal: 0.024,
    rugged: 0.016,
    medium: 0.02
  };

  const DEFAULTS = {
    template: "blur",
    layout: "split",
    blur: 55,
    bgBright: 82,
    bgZoom: 135,
    vignette: 0,
    grain: 0,
    deviceSize: 100,
    camX: 0,
    camY: 24.7,
    screenMode: "cover",
    glass: true,
    showText: false,
    text: "在这里写下此刻。",
    textFont: "'Backframe Songti','Songti SC','SimSun',serif",
    textSize: 32,
    textWeight: 400,
    textColor: "#f0e6d2",
    textAlign: "left",
    textX: 0.07,
    textY: 0.06,
    textW: 0.34,
    textOpacity: 1,
    showExif: false,
    exifStyle: "stack",
    exifFont: "'PingFang SC','Microsoft YaHei',sans-serif",
    exifSize: 20,
    exifWeight: 400,
    exifColor: "#f0e6d2",
    customBgColor: "#41574b",
    verticalSide: "left",
    verticalScale: 100,
    verticalX: 0,
    verticalY: 0,
    verticalColor: "#41574b",
    customRatioW: 4,
    customRatioH: 5,
    exifX: 0.07,
    exifY: 0.78,
    exifW: 0.9,
    exifOpacity: 1,
    showMark: false,
    wmStyle: "none",
    markStyle: "signature",
    markPos: "right",
    markColor: "auto",
    markSize: 34,
    markSpecs: true,
    markDate: true,
    framePad: 100,
    frameTone: "white",
    frameAuthor: "",
    cardRows: { brand: true, model: true, lens: true, spec: true, date: true },
    autoDevice: true,
    exifWriteBack: true
  };

  const FONT_ALIASES = [
    { test: /Kaiti|KaiTi|STKaiti|LXGW/i, stack: "'Backframe Kaiti','Kaiti SC','KaiTi','STKaiti','LXGW WenKai',serif" },
    { test: /Songti|SimSun|STSong|Noto Serif|Source Han Serif/i, stack: "'Backframe Songti','Songti SC','SimSun','Noto Serif SC',serif" },
    { test: /FangSong|STFangsong/i, stack: "'FangSong','STFangsong','Backframe Songti','Songti SC',serif" }
  ];
  function resolveFontFamily(font) {
    const value = String(font || "");
    if (value.includes("Backframe")) return value;
    for (const alias of FONT_ALIASES) {
      if (alias.test.test(value)) return alias.stack;
    }
    return value;
  }
  function loadFontForLayer(layer) {
    if (!document.fonts || !layer) return Promise.resolve();
    const spec = (layer.weight || 400) + " 24px " + resolveFontFamily(layer.font);
    return document.fonts.load(spec).catch(() => {});
  }
  async function ensureFontsLoaded() {
    const layers = [...state.textLayers, ...state.exifLayers];
    await Promise.all(layers.map(loadFontForLayer));
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => {});
    }
  }

  const BRAND_STYLES = {
    Canon: { word: "Canon", color: "#e01b24", family: "Georgia,'Times New Roman',serif", weight: "900", style: "italic" },
    Nikon: { word: "Nikon", color: "#f4c400", family: "'Arial Black','Helvetica Neue',Arial,sans-serif", weight: "900", style: "normal" },
    Sony: { word: "SONY", color: "#ffffff", family: "'Arial Narrow',Arial,sans-serif", weight: "800", style: "normal" },
    Fujifilm: { word: "FUJIFILM", color: "#e60012", family: "'Arial Narrow',Arial,sans-serif", weight: "800", style: "normal" },
    Panasonic: { word: "LUMIX", color: "#0078c8", family: "'Arial Narrow',Arial,sans-serif", weight: "800", style: "normal" },
    Leica: { word: "LEICA", color: "#e30613", family: "Georgia,'Times New Roman',serif", weight: "700", style: "normal" },
    Ricoh: { word: "RICOH", color: "#ffffff", family: "'Arial Narrow',Arial,sans-serif", weight: "800", style: "normal" },
    "OM System": { word: "OM SYSTEM", color: "#ffffff", family: "'Arial Narrow',Arial,sans-serif", weight: "800", style: "normal" },
    Olympus: { word: "OLYMPUS", color: "#ffffff", family: "'Arial Narrow',Arial,sans-serif", weight: "800", style: "normal" },
    Hasselblad: { word: "HASSELBLAD", color: "#ffffff", family: "Georgia,'Times New Roman',serif", weight: "700", style: "normal" },
    DJI: { word: "DJI", color: "#ffffff", family: "'Arial Black',Arial,sans-serif", weight: "900", style: "normal" },
    Insta360: { word: "Insta360", color: "#ffffff", family: "'Arial Black',Arial,sans-serif", weight: "900", style: "normal" },
    GoPro: { word: "GoPro", color: "#ffffff", family: "'Arial Black',Arial,sans-serif", weight: "900", style: "normal" },
    Apple: { word: "Apple", color: "#ffffff", family: "-apple-system,'Helvetica Neue',Arial,sans-serif", weight: "600", style: "normal" }
  };
  const BRAND_MATCHERS = [
    ["OM System", /^OM System\b/i], ["Panasonic", /^(Panasonic|LUMIX)\b/i],
    ["Fujifilm", /^Fujifilm\b/i], ["Hasselblad", /^Hasselblad\b/i],
    ["Insta360", /^Insta360\b/i], ["GoPro", /^GoPro\b/i], ["Olympus", /^Olympus\b/i],
    ["Leica", /^Leica\b/i], ["Ricoh", /^Ricoh\b/i], ["Canon", /^Canon\b/i],
    ["Nikon", /^Nikon\b/i], ["Sony", /^Sony\b/i], ["DJI", /^DJI\b/i], ["Apple", /^Apple\b/i]
  ];
  function deviceBrandInfo(dev) {
    const name = (dev && dev.name) || "";
    let brand = "";
    for (const [key, pattern] of BRAND_MATCHERS) {
      if (pattern.test(name)) { brand = key; break; }
    }
    if (!brand) brand = name.split(/\s+/)[0] || "Camera";
    const style = BRAND_STYLES[brand] || {
      word: brand.toUpperCase(), color: "#ffffff",
      family: "'Arial Black',Arial,sans-serif", weight: "900", style: "normal"
    };
    return {
      brand, word: style.word || brand.toUpperCase(), style,
      model: (dev && (dev.short || dev.mark)) || name || ""
    };
  }

  const BRAND_LOGOS = {
    Canon: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Canon) || "assets/brands/canon.svg", mono: false },
    Nikon: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Nikon) || "assets/brands/nikon.svg", mono: true },
    Sony: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Sony) || "assets/brands/sony.svg", mono: true },
    Fujifilm: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Fujifilm) || "assets/brands/fujifilm.svg", mono: true },
    Panasonic: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Panasonic) || "assets/brands/panasonic.svg", mono: true },
    Leica: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Leica) || "assets/brands/leica.svg", mono: true },
    DJI: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.DJI) || "assets/brands/dji.svg", mono: true },
    Insta360: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Insta360) || "assets/brands/insta360.svg", mono: true },
    Apple: { src: (window.BACKFRAME_BRAND_LOGOS && window.BACKFRAME_BRAND_LOGOS.Apple) || "assets/brands/apple.svg", mono: true }
  };
  const brandLogoImages = new Map();
  function brandLogoMeta(brand) { return BRAND_LOGOS[brand] || null; }
  function getBrandLogoImage(brand) {
    const meta = brandLogoMeta(brand);
    if (!meta) return null;
    if (!brandLogoImages.has(brand)) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => { if (state.img) { syncOverlays(); schedulePreview(); } };
      img.src = meta.src;
      brandLogoImages.set(brand, img);
    }
    return brandLogoImages.get(brand);
  }
  function ensureBrandLogoLoaded(brand) {
    const img = getBrandLogoImage(brand);
    if (!img) return Promise.resolve();
    if (img.complete && img.naturalWidth) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => resolve();
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
      window.setTimeout(done, 3000);
    });
  }

  const RATIO_VALUES = { "1:1": 1, "4:5": 0.8, "3:4": 0.75, "2:3": 2 / 3, "16:9": 16 / 9, "9:16": 9 / 16 };
  const CROP_ANCHORS = {
    center: [0.5, 0.5], top: [0.5, 0], bottom: [0.5, 1], left: [0, 0.5], right: [1, 0.5],
    "top-left": [0, 0], "top-right": [1, 0], "bottom-left": [0, 1], "bottom-right": [1, 1]
  };

  const TAU = Math.PI * 2;
  const IS_IOS = /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const IS_ANDROID = /Android/i.test(navigator.userAgent) ||
    !!(navigator.userAgentData && /Android/i.test(navigator.userAgentData.platform || ""));
  const MOBILE_EXPORT = IS_IOS || IS_ANDROID || /Mobi|iPhone|iPad|iPod/i.test(navigator.userAgent);
  // 本地版不设人为尺寸上限：只保留浏览器画布本身的物理上限（Chromium 单维 32767 px / 总面积 256 MP）
  const MAX_EXPORT_DIM = 32767;
  const MAX_EXPORT_PIXELS = 268435456;
  const MAX_PNG_PIXELS = 268435456;

  /* ------------------------------------------------------------------ */
  /* Utilities                                                          */
  /* ------------------------------------------------------------------ */

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const els = {
    fileInput: $("#fileInput"),
    dropzone: $("#dropzone"),
    fileChip: $("#fileChip"),
    fileThumb: $("#fileThumb"),
    fileName: $("#fileName"),
    fileInfo: $("#fileInfo"),
    fileTag: $("#fileTag"),
    replaceBtn: $("#replaceBtn"),
    framingControls: $("#framingControls"),
    ratioSelect: $("#ratioSelect"),
    customRatioRow: $("#customRatioRow"),
    ratioCustomW: $("#ratioCustomW"),
    ratioCustomH: $("#ratioCustomH"),
    verticalPanel: $("#verticalPanel"),
    verticalSideSeg: $("#verticalSideSeg"),
    verticalScale: $("#verticalScale"),
    verticalScaleOut: $("#verticalScaleOut"),
    verticalX: $("#verticalX"),
    verticalXOut: $("#verticalXOut"),
    verticalY: $("#verticalY"),
    verticalYOut: $("#verticalYOut"),
    customBgColor: $("#customBgColor"),
    customBgHex: $("#customBgHex"),
    bgEyedrop: $("#bgEyedrop"),
    verticalColor: $("#verticalColor"),
    verticalColorHex: $("#verticalColorHex"),
    verticalColorHint: $("#verticalColorHint"),
    verticalEyedrop: $("#verticalEyedrop"),
    verticalFloatingEyedrop: $("#verticalFloatingEyedrop"),
    verticalSampleHint: $("#verticalSampleHint"),
    cropPos: $("#cropPos"),
    cropZoom: $("#cropZoom"),
    cropZoomOut: $("#cropZoomOut"),
    cropHint: $("#cropHint"),
    fieldError: $("#fieldError"),
    deviceCard: $("#deviceCard"),
    deviceCardCanvas: $("#deviceCardCanvas"),
    deviceName: $("#deviceName"),
    deviceType: $("#deviceType"),
    randomDeviceBtn: $("#randomDeviceBtn"),
    autoBtn: $("#autoBtn"),
    resetBtn: $("#resetBtn"),
    libraryBtn: $("#libraryBtn"),
    glassToggle: $("#glassToggle"),
    sizeSelect: $("#sizeSelect"),
    qualityControl: $("#qualityControl"),
    quality: $("#quality"),
    qualityOut: $("#qualityOut"),
    exportBtn: $("#exportBtn"),
    exportLabel: $("#exportLabel"),
    exportSize: $("#exportSize"),
    stageExportBtn: $("#stageExportBtn"),
    stageExportLabel: $("#stageExportLabel"),
    qualityNote: $("#qualityNote"),
    previewCanvas: $("#previewCanvas"),
    stage: $(".stage"),
    canvasHolder: $("#canvasHolder"),
    canvasShell: $("#canvasShell"),
    emptyState: $("#emptyState"),
    stageLoader: $("#stageLoader"),
    canvasDims: $("#canvasDims"),
    stageDevice: $("#stageDevice"),
    previewTag: $("#previewTag"),
    bottomBadge: $("#bottomBadge"),
    deviceModal: $("#deviceModal"),
    deviceGrid: $("#deviceGrid"),
    modalClose: $("#modalClose"),
    modalRandom: $("#modalRandom"),
    brandFilter: $("#brandFilter"),
    catFilter: $("#catFilter"),
    deviceCountLabel: $("#deviceCountLabel"),
    layoutGrid: $("#layoutGrid"),
    layoutNote: $("#layoutNote"),
    cardRowsRow: $("#cardRowsRow"),
    deviceSearch: $("#deviceSearch"),
    autoDeviceToggle: $("#autoDeviceToggle"),
    exifWriteToggle: $("#exifWriteToggle"),
    textToggle: $("#textToggle"),
    textConfig: $("#textConfig"),
    textInput: $("#textInput"),
    textFont: $("#textFont"),
    textWeight: $("#textWeight"),
    textSize: $("#textSize"),
    textSizeOut: $("#textSizeOut"),
    textColor: $("#textColor"),
    exifToggle: $("#exifToggle"),
    exifConfig: $("#exifConfig"),
    exifFont: $("#exifFont"),
    exifWeight: $("#exifWeight"),
    exifSize: $("#exifSize"),
    exifSizeOut: $("#exifSizeOut"),
    exifColor: $("#exifColor"),
    exifStatus: $("#exifStatus"),
    exifLens: $("#exifLens"),
    exifLayerList: $("#exifLayerList"),
    copyExifBtn: $("#copyExifBtn"),
    overlayLayer: $("#overlayLayer"),
    textOverlays: $("#textOverlays"),
    textLayerList: $("#textLayerList"),
    addTextBtn: $("#addTextBtn"),
    exifOverlays: $("#exifOverlays"),
    saveSheet: $("#saveSheet"),
    saveSheetImage: $("#saveSheetImage"),
    saveSheetDownload: $("#saveSheetDownload"),
    saveSheetClose: $("#saveSheetClose"),
    markToggle: $("#markToggle"),
    markConfig: $("#markConfig"),
    wmStyle: $("#wmStyle"),
    frameConfig: $("#frameConfig"),
    framePad: $("#framePad"),
    framePadOut: $("#framePadOut"),
    frameAuthor: $("#frameAuthor"),
    markSize: $("#markSize"),
    markSizeOut: $("#markSizeOut"),
    markSpecs: $("#markSpecs"),
    markDate: $("#markDate"),
    photoConfig: $("#photoConfig"),
    gifConfig: $("#gifConfig"),
    videoConfig: $("#videoConfig"),
    gifWidth: $("#gifWidth"),
    gifFps: $("#gifFps"),
    gifSpan: $("#gifSpan"),
    gifHint: $("#gifHint"),
    outKindHint: $("#outKindHint"),
    videoWidth: $("#videoWidth"),
    toast: $("#toast")
  };

  let textSeq = 0;

  function makeTextLayer(overrides = {}) {
    textSeq += 1;
    const offset = (textSeq - 1) % 4;
    return {
      id: "t" + Date.now().toString(36) + textSeq,
      text: overrides.text ?? "在这里写下此刻。",
      font: resolveFontFamily(overrides.font || DEFAULTS.textFont),
      size: overrides.size ?? DEFAULTS.textSize,
      weight: overrides.weight ?? DEFAULTS.textWeight,
      color: overrides.color || DEFAULTS.textColor,
      align: overrides.align || "left",
      x: overrides.x ?? Math.min(0.62, 0.07 + offset * 0.035),
      y: overrides.y ?? Math.min(0.86, 0.06 + offset * 0.055),
      w: overrides.w ?? DEFAULTS.textW,
      opacity: overrides.opacity ?? 1
    };
  }

  const EXIF_STYLES = { stack: "经典", editorial: "编辑部", inline: "单行" };
  let exifSeq = 0;

  function makeExifLayer(overrides = {}) {
    exifSeq += 1;
    return {
      id: "e" + Date.now().toString(36) + exifSeq,
      style: EXIF_STYLES[overrides.style] ? overrides.style : DEFAULTS.exifStyle,
      font: overrides.font || DEFAULTS.exifFont,
      size: overrides.size ?? DEFAULTS.exifSize,
      weight: overrides.weight ?? DEFAULTS.exifWeight,
      color: overrides.color || DEFAULTS.exifColor,
      x: overrides.x ?? DEFAULTS.exifX,
      y: overrides.y ?? DEFAULTS.exifY,
      w: overrides.w ?? DEFAULTS.exifW,
      opacity: overrides.opacity ?? 1
    };
  }

  function resetExifLayers() {
    state.exifLayers = [makeExifLayer()];
    state.activeExifId = state.exifLayers[0].id;
  }

  const CUSTOM_EXIF_FIELDS = {
    camera: "exifCamera",
    lens: "exifLens",
    focal: "exifFocal",
    aperture: "exifAperture",
    shutter: "exifShutter",
    iso: "exifIso",
    date: "exifDate"
  };

  function clearCustomExif(sync = true) {
    Object.keys(CUSTOM_EXIF_FIELDS).forEach((key) => {
      if (state && state.customExif) state.customExif[key] = "";
      const el = document.getElementById(CUSTOM_EXIF_FIELDS[key]);
      if (el) el.value = "";
    });
    if (sync && els.exifToggle) syncExifControls();
  }

  function getActiveExifLayer() {
    return state.exifLayers.find((layer) => layer.id === state.activeExifId) || state.exifLayers[0] || null;
  }

  const state = {
    img: null,
    name: "",
    exif: null,
    bytes: 0,
    isDemo: false,
    objectUrl: "",
    deviceId: "ricohgriv",
    settings: { ...DEFAULTS },
    format: "jpeg",
    cutoutForcedPng: false,
    formatBeforeCutout: null,
    cutoutVideoBg: "transparent",
    videoBgFill: "",
    quality: 98,
    size: "original",
    ratio: "auto",
    cropPos: "center",
    cropZoom: 100,
    exportWidth: 0,
    exportHeight: 0,
    busy: false,
    cameraReady: false,
    previewW: 0,
    previewH: 0,
    modalFilter: "all",
    brandFilter: "all",
    catFilter: "all",
    deviceQuery: "",
    modalOpen: false,
    textLayers: [],
    activeTextId: "",
    exifLayers: [],
    activeExifId: "",
    brandBadge: null,
    previewImg: null,
    fastPreview: false,
    outKind: "photo",
    gifWidth: 640,
    gifFps: 10,
    gifSpan: 0,
    videoWidth: 0,
    videoFile: null,
    videoMeta: null,
    gifFile: null,
    captureVideo: null,
    isVideo: false,
    videoEl: null,
    videoFrame: null,
    videoPreviewFrame: null,
    videoDuration: 0,
    videoStart: 0,
    videoEnd: 10,
    videoLoopRaf: 0,
    videoLoopStop: null,
    videoFps: 30,
    videoFpsSource: "default",
    videoFpsLocked: false,
    videoExporting: false
  };

  state.textLayers = [makeTextLayer({ text: DEFAULTS.text })];
  state.activeTextId = state.textLayers[0].id;
  state.exifLayers = [makeExifLayer()];
  state.activeExifId = state.exifLayers[0].id;
  state.customExif = { camera: "", lens: "", focal: "", aperture: "", shutter: "", iso: "", date: "" };

  let videoAudioCtx = null;
  let videoAudioSource = null;
  let videoAudioDest = null;
  function getVideoAudioTracks() {
    try {
      if (!videoAudioCtx) videoAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (!videoAudioSource && state.videoEl) {
        videoAudioSource = videoAudioCtx.createMediaElementSource(state.videoEl);
        videoAudioDest = videoAudioCtx.createMediaStreamDestination();
        videoAudioSource.connect(videoAudioDest);
      }
      if (videoAudioCtx.state === "suspended") videoAudioCtx.resume();
      return videoAudioDest ? videoAudioDest.stream.getAudioTracks() : [];
    } catch (e) { return []; }
  }
  let renderSource = null;
  function previewSource() { return renderSource || state.previewImg || state.img; }
  const photoImages = new Map();
  const deviceThumbImages = new Map();
  let deviceThumbObserver = null;
  const wabiImages = new Map();
  const wabiGenImages = new Map();
  let previewRaf = 0;
  let resizeTimer = 0;
  let toastTimer = 0;
  let lastFocus = null;
  let leatherPattern = null;
  let scratchCanvas = document.createElement("canvas");
  let scratchCtx = scratchCanvas.getContext("2d");

  const numberFmt = new Intl.NumberFormat("zh-CN");

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function signed(v) {
    if (v < 0) return "−" + Math.abs(v);
    return String(v);
  }

  function formatBytes(bytes) {
    if (!bytes) return "";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function rgb(hex) {
    const h = hex.replace("#", "");
    const n = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
  }

  function rgba(hex, alpha) {
    const [r, g, b] = rgb(hex);
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("图片无法解码"));
      img.src = src;
    });
  }

  function wait(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

  function deviceThumbUri(id) {
    const thumbs = window.BACKFRAME_DEVICE_THUMBS || {};
    if (thumbs[id]) return thumbs[id];
    // 单文件内联时没有缩略图的设备（手机等矢量重绘）不走网络加载
    if (Object.keys(thumbs).length) return "";
    return "assets/device-thumbs/" + id + ".webp";
  }

  async function ensureDeviceThumb(id, attempt) {
    if (deviceThumbImages.has(id)) return deviceThumbImages.get(id);
    const base = deviceThumbUri(id);
    if (!base) return null;
    const tries = attempt || 0;
    try {
      const src = base.startsWith("data:") ? base : base + (tries ? "?r=" + tries : "");
      const img = await loadImage(src);
      deviceThumbImages.set(id, img);
      return img;
    } catch (err) {
      if (tries < 2 && !base.startsWith("data:")) {
        await wait(180 * (tries + 1));
        return ensureDeviceThumb(id, tries + 1);
      }
      return null;
    }
  }

  async function ensureDeviceImage(id, attempt) {
    if (photoImages.has(id)) return photoImages.get(id);
    const uris = window.BACKFRAME_DEVICE_URIS || {};
    const uri = uris[id] || (id === state.deviceId ? window.BACKFRAME_CAMERA_URI : "");
    if (!uri) return null;
    const tries = attempt || 0;
    try {
      let src = uri;
      if (tries && !uri.startsWith("data:")) src = uri + (uri.includes("?") ? "&" : "?") + "r=" + tries;
      const img = await loadImage(src);
      photoImages.set(id, img);
      return img;
    } catch (err) {
      // 大图在内存吃紧时可能首次解码失败，重试两次再交给调用方兜底
      if (tries < 2) {
        await wait(220 * (tries + 1));
        return ensureDeviceImage(id, tries + 1);
      }
      throw err;
    }
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function fillRR(ctx, x, y, w, h, r, fill) {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function strokeRR(ctx, x, y, w, h, r, color, width) {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function circle(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.1, r), 0, TAU);
  }

  function fillCircle(ctx, x, y, r, fill) {
    circle(ctx, x, y, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function strokeCircle(ctx, x, y, r, color, width) {
    circle(ctx, x, y, r);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function makeRandom(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getLeatherPattern(ctx) {
    if (leatherPattern) return leatherPattern;
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    const rand = makeRandom(20260214);
    g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 1200; i++) {
      const x = rand() * 128;
      const y = rand() * 128;
      const r = 0.3 + rand() * 1.15;
      g.fillStyle = rand() > 0.46 ? "rgba(255,255,255,0.42)" : "rgba(0,0,0,0.55)";
      g.beginPath();
      g.arc(x, y, r, 0, TAU);
      g.fill();
    }
    leatherPattern = ctx.createPattern(c, "repeat");
    return leatherPattern;
  }

  function drawImageCover(ctx, img, x, y, w, h, zoom = 1) {
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function drawImageCoverAnchor(ctx, img, x, y, w, h, zoom = 1, anchor = [0.5, 0.5]) {
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const px = x - (dw - w) * anchor[0];
    const py = y - (dh - h) * anchor[1];
    ctx.drawImage(img, px, py, dw, dh);
  }

  function setRangeFill(input) {
    const min = Number(input.min);
    const max = Number(input.max);
    const val = Number(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.setProperty("--pct", pct.toFixed(2) + "%");
  }

  function showToast(message, isError = false) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.toggle("is-error", isError);
    els.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 3800);
  }

  function getDevice(id) {
    return DEVICE_MAP.get(id) || DEVICES[0];
  }

  function currentDevice() {
    return getDevice(state.deviceId);
  }

  function deviceKindLabel(dev) {
    return dev.type === "phone" ? "手机 · 正面" : "相机 · 屏幕面";
  }

  /* ------------------------------------------------------------------ */
  /* Image input                                                        */
  /* ------------------------------------------------------------------ */

  async function useImage(img, meta) {
    exitVideoMode();
    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = "";
    }
    releaseCaptureVideo();
    state.gifFile = null;
    if (state.outKind !== "photo") state.outKind = "photo";
    state.img = img;
    state.previewImg = null;
    try {
      const maxSide = 1600;
      if (img.naturalWidth > maxSide || img.naturalHeight > maxSide) {
        const scale = Math.min(maxSide / img.naturalWidth, maxSide / img.naturalHeight);
        const pw = Math.max(2, Math.round(img.naturalWidth * scale));
        const ph = Math.max(2, Math.round(img.naturalHeight * scale));
        const pc = document.createElement("canvas");
        pc.width = pw;
        pc.height = ph;
        pc.naturalWidth = pw;
        pc.naturalHeight = ph;
        const pctx = pc.getContext("2d");
        pctx.imageSmoothingEnabled = true;
        pctx.imageSmoothingQuality = "high";
        pctx.drawImage(img, 0, 0, pw, ph);
        state.previewImg = pc;
      }
    } catch (e) { state.previewImg = null; }
    state.name = meta.name;
    state.exif = meta.exif || null;
    state.bytes = meta.bytes || 0;
    state.isDemo = !!meta.isDemo;
    state.objectUrl = meta.objectUrl || "";
    clearCustomExif(false);
    state.size = "original";
    const portrait = img.naturalHeight > img.naturalWidth * 1.02;
    const square = Math.abs(img.naturalWidth - img.naturalHeight) <= img.naturalWidth * 0.02;
    state.ratio = portrait ? "3:4" : square ? "1:1" : "auto";
    state.cropPos = "center";
    state.cropZoom = 100;

    els.dropzone.hidden = true;
    els.fileChip.hidden = false;
    els.fileThumb.src = img.src;
    els.fileName.textContent = meta.name;
    els.fileInfo.textContent =
      numberFmt.format(img.naturalWidth) + " × " + numberFmt.format(img.naturalHeight) +
      (meta.bytes ? "  ·  " + formatBytes(meta.bytes) : "");
    els.fileTag.hidden = !state.isDemo;
    els.fieldError.hidden = true;
    els.emptyState.hidden = true;
    els.canvasHolder.hidden = false;
    if (els.framingControls) els.framingControls.hidden = false;
    els.previewTag.textContent = state.isDemo ? "示例" : "原片";

    els.sizeSelect.value = "original";
    rebuildSizeOptions();
    updateExportMeta();
    updatePreviewDimensions();
    syncFramingControls();
    if (state.cameraReady) renderDeviceCard();
    syncTextControls();
    renderLayoutGrid();
    schedulePreview();
    autoSelectDeviceFromExif();
  }

  function ensureVideoElement() {
    if (state.videoEl) return state.videoEl;
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.setAttribute("playsinline", "");
    v.style.cssText = "position:fixed;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none";
    document.body.appendChild(v);
    v.addEventListener("timeupdate", onVideoTime);
    v.addEventListener("seeked", () => { syncVideoFrame(); schedulePreview(); });
    state.videoEl = v;
    return v;
  }

  function previewFrameLimit() {
    return (window.innerWidth || 1280) >= 900 ? 540 : 480;
  }
  function syncVideoFrame() {
    const v = state.videoEl;
    const f = state.videoPreviewFrame;
    if (!v || !f || v.readyState < 2) return;
    const c = f.getContext("2d");
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    c.drawImage(v, 0, 0, f.width, f.height);
  }

  function updateVideoTimeUI(timeOnly) {
    if (!state.isVideo) return;
    const v = state.videoEl;
    const d = state.videoDuration || 0;
    const t = v ? v.currentTime : 0;
    const time = $("#videoTime");
    if (time) time.textContent = t.toFixed(1) + "s / " + d.toFixed(1) + "s";
    if (timeOnly) return;
    const startOut = $("#videoStartOut");
    const endOut = $("#videoEndOut");
    if (startOut) startOut.textContent = state.videoStart.toFixed(1) + "s";
    if (endOut) endOut.textContent = state.videoEnd.toFixed(1) + "s";
  }

  function clampVideoWindow(changed) {
    const d = state.videoDuration || 0;
    if (d <= 0) return;
    state.videoStart = Math.max(0, Math.min(state.videoStart, d - 0.1));
    state.videoEnd = Math.max(state.videoStart + 0.1, Math.min(state.videoEnd, d));
    const startEl = $("#videoStart");
    const endEl = $("#videoEnd");
    if (startEl) startEl.max = d;
    if (endEl) endEl.max = d;
    if (startEl) startEl.value = state.videoStart;
    if (endEl) endEl.value = state.videoEnd;
    updateVideoTimeUI();
  }

  function startVideoLoop() {
    stopVideoLoop();
    const v = state.videoEl;
    if (!v) return;
    let stopped = false;
    state.videoLoopStop = () => { stopped = true; };
    const tick = () => {
      if (stopped || !state.isVideo) return;
      if (v.readyState >= 2) {
        syncVideoFrame();
        updateVideoTimeUI(true);
        renderPreview();
      }
      schedule();
    };
    const schedule = () => {
      if (stopped) return;
      if (v.requestVideoFrameCallback) {
        state.videoLoopRaf = v.requestVideoFrameCallback(tick);
      } else {
        state.videoLoopRaf = requestAnimationFrame(tick);
      }
    };
    schedule();
  }
  function stopVideoLoop() {
    const v = state.videoEl;
    if (state.videoLoopStop) { state.videoLoopStop(); state.videoLoopStop = null; }
    if (state.videoLoopRaf && v && v.cancelVideoFrameCallback) {
      try { v.cancelVideoFrameCallback(state.videoLoopRaf); } catch (e) {}
    } else if (state.videoLoopRaf) {
      cancelAnimationFrame(state.videoLoopRaf);
    }
    state.videoLoopRaf = 0;
  }

  function onVideoTime() {
    if (!state.isVideo || state.videoExporting) return;
    const v = state.videoEl;
    if (!v) return;
    updateVideoTimeUI();
    if (v.duration && v.currentTime >= state.videoEnd - 0.04) {
      try { v.currentTime = state.videoStart; } catch (e) {}
      if (v.paused) v.play().catch(() => {});
    }
  }

  function exitVideoMode() {
    if (!state.isVideo) return;
    stopVideoLoop();
    state.isVideo = false;
    state.videoExporting = false;
    if (state.videoEl) state.videoEl.pause();
    const controls = $("#videoControls");
    if (controls) controls.hidden = true;
    document.body.classList.remove("video-mode");
  }

  function syncVideoUI() {
    const controls = $("#videoControls");
    if (controls) controls.hidden = !state.isVideo;
    document.body.classList.toggle("video-mode", !!state.isVideo);
    if (state.isVideo) {
      const startEl = $("#videoStart");
      const endEl = $("#videoEnd");
      if (startEl) startEl.max = state.videoDuration || 10;
      if (endEl) endEl.max = state.videoDuration || 10;
      clampVideoWindow("start");
      updateVideoTimeUI();
    }
  }

  async function readMp4Fps(file) {
    try {
      const buffer = await file.arrayBuffer();
      const view = new DataView(buffer);
      const typeAt = (offset) => String.fromCharCode(view.getUint8(offset), view.getUint8(offset + 1), view.getUint8(offset + 2), view.getUint8(offset + 3));
      const findBox = (start, end, wanted) => {
        let offset = start;
        while (offset + 8 <= end) {
          let size = view.getUint32(offset);
          const type = typeAt(offset + 4);
          let header = 8;
          if (size === 1) {
            if (offset + 16 > end) break;
            size = Number(view.getBigUint64(offset + 8));
            header = 16;
          } else if (size === 0) {
            size = end - offset;
          }
          if (size < header || offset + size > end) break;
          if (type === wanted) return { start: offset + header, end: offset + size, size };
          offset += size;
        }
        return null;
      };
      const moov = findBox(0, view.byteLength, "moov");
      if (!moov) return 0;
      let offset = moov.start;
      let stts = null;
      let timescale = 0;
      while (offset + 8 <= moov.end) {
        let size = view.getUint32(offset);
        const type = typeAt(offset + 4);
        let header = 8;
        if (size === 1) {
          if (offset + 16 > moov.end) break;
          size = Number(view.getBigUint64(offset + 8));
          header = 16;
        } else if (size === 0) {
          size = moov.end - offset;
        }
        if (size < header || offset + size > moov.end) break;
        if (type === "trak") {
          const trak = { start: offset + header, end: offset + size };
          const mdia = findBox(trak.start, trak.end, "mdia");
          if (mdia) {
            const hdlr = findBox(mdia.start, mdia.end, "hdlr");
            const handler = hdlr ? typeAt(hdlr.start + 8) : "";
            if (handler && handler !== "vide") { offset += size; continue; }
            const mdhd = findBox(mdia.start, mdia.end, "mdhd");
            const minf = findBox(mdia.start, mdia.end, "minf");
            const stbl = minf ? findBox(minf.start, minf.end, "stbl") : null;
            const candidate = stbl ? findBox(stbl.start, stbl.end, "stts") : null;
            if (mdhd && candidate) {
              const version = view.getUint8(mdhd.start);
              const ts = version === 1 ? view.getUint32(mdhd.start + 20) : view.getUint32(mdhd.start + 12);
              if (ts > 0) {
                timescale = ts;
                stts = candidate;
                break;
              }
            }
          }
        }
        offset += size;
      }
      if (!stts || !timescale) return 0;
      const count = view.getUint32(stts.start + 4);
      if (!count || count > 100000) return 0;
      let samples = 0;
      let ticks = 0;
      for (let i = 0; i < count; i += 1) {
        const entry = stts.start + 8 + i * 8;
        if (entry + 8 > stts.end) break;
        const sampleCount = view.getUint32(entry);
        const sampleDelta = view.getUint32(entry + 4);
        samples += sampleCount;
        ticks += sampleCount * sampleDelta;
      }
      if (!samples || !ticks) return 0;
      const fps = (samples * timescale) / ticks;
      if (!isFinite(fps) || fps < 5 || fps > 240) return 0;
      return fps;
    } catch (e) {
      return 0;
    }
  }

  function normalizeFps(raw) {
    const common = [23.976, 24, 25, 29.97, 30, 50, 59.94, 60, 119.88, 120];
    let best = common[0];
    let bestDiff = Infinity;
    for (const c of common) {
      const diff = Math.abs(c - raw);
      if (diff < bestDiff - 0.001 || (Math.abs(diff - bestDiff) < 0.001 && c > best)) {
        best = c;
        bestDiff = diff;
      }
    }
    if (bestDiff <= 4) return Math.round(best * 1000) / 1000;
    return Math.round(raw * 1000) / 1000;
  }
  function estimateVideoFps(v) {
    if (!v || !v.requestVideoFrameCallback) return;
    let firstMedia = null;
    let firstPresented = null;
    let prevMedia = null;
    const deltas = [];
    let calls = 0;
    const probe = (now, meta) => {
      if (!state.isVideo) return;
      calls += 1;
      if (firstMedia == null) {
        firstMedia = meta.mediaTime;
        firstPresented = meta.presentedFrames;
      }
      if (prevMedia != null) {
        const d = meta.mediaTime - prevMedia;
        if (d > 0.002 && d < 0.2) deltas.push(d);
      }
      prevMedia = meta.mediaTime;
      const mediaDelta = meta.mediaTime - firstMedia;
      const presentedDelta = (meta.presentedFrames != null && firstPresented != null) ? meta.presentedFrames - firstPresented : 0;
      // Estimate from the shortest inter-frame deltas: even if the preview
      // callback is throttled and skips some frames, the frames it does see
      // are at the source frame interval (e.g. 16.7ms for 60fps, 40ms for 25fps).
      if (mediaDelta > 0.7 && deltas.length >= 12) {
        const sorted = [...deltas].sort((a, b) => a - b);
        const baseDelta = sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(sorted.length * 0.12)))];
        let fps = normalizeFps(1 / baseDelta);
        if (!isFinite(fps) || fps < 10) {
          fps = normalizeFps(presentedDelta / Math.max(0.001, mediaDelta));
        }
        const container = state.videoFpsSource === "container";
        if (!container || Math.abs(fps - state.videoFps) > Math.max(4, state.videoFps * 0.2)) {
          state.videoFps = fps;
          state.videoFpsSource = "rvfc";
          const info = els.fileInfo;
          if (info && state.isVideo) {
            info.textContent = numberFmt.format(v.videoWidth) + " × " + numberFmt.format(v.videoHeight) + "  ·  " + (state.videoDuration || 0).toFixed(1) + "s  ·  " + Math.round(fps) + "fps";
          }
        }
        return;
      }
      if (calls < 200) v.requestVideoFrameCallback(probe);
    };
    v.requestVideoFrameCallback(probe);
  }

  async function useVideo(file) {
    stopVideoLoop();
    const previousUrl = state.objectUrl || "";
    const url = URL.createObjectURL(file);
    const v = ensureVideoElement();
    const previousSrc = v.getAttribute("src") || "";
    let previousTime = 0;
    try { previousTime = v.currentTime || 0; } catch (e) {}
    v.src = url;
    v.loop = false;
    v.muted = true;
    try {
      await new Promise((resolve, reject) => {
        const ok = () => { v.removeEventListener("error", fail); resolve(); };
        const fail = () => { v.removeEventListener("loadedmetadata", ok); reject(new Error("视频无法解码")); };
        v.addEventListener("loadedmetadata", ok, { once: true });
        v.addEventListener("error", fail, { once: true });
        v.load();
      });
    } catch (err) {
      // 新视频解码失败时保留上一份素材，避免把旧素材的 object URL 提前释放掉
      URL.revokeObjectURL(url);
      if (previousSrc && previousUrl && state.isVideo) {
        try {
          v.src = previousSrc;
          v.load();
          v.currentTime = previousTime || 0;
          v.play().catch(() => {});
          startVideoLoop();
        } catch (e) {}
      }
      throw err;
    }
    state.objectUrl = url;
    if (previousUrl && previousUrl !== url) URL.revokeObjectURL(previousUrl);
    const vw = v.videoWidth || 1280;
    const vh = v.videoHeight || 720;
    const maxSide = Math.max(480, previewFrameLimit());
    const frameScale = Math.min(1, maxSide / Math.max(vw, vh));
    const frame = document.createElement("canvas");
    frame.width = Math.max(2, Math.round(vw * frameScale));
    frame.height = Math.max(2, Math.round(vh * frameScale));
    frame.naturalWidth = frame.width;
    frame.naturalHeight = frame.height;
    state.videoPreviewFrame = frame;
    syncVideoFrame();
    state.videoFrame = v;
    v.naturalWidth = vw;
    v.naturalHeight = vh;
    state.isVideo = true;
    state.videoDuration = isFinite(v.duration) ? v.duration : 0;
    state.videoFile = file;
    state.videoFps = 30;
    const parsedFps = await readMp4Fps(file);
    state.videoFpsLocked = false;
    if (parsedFps) {
      state.videoFps = normalizeFps(parsedFps);
      state.videoFpsSource = "container";
    }
    state.videoFpsSource = parsedFps ? "container" : "default";
    state.videoStart = 0;
    state.videoEnd = state.videoDuration || 10;
    state.img = v;
    state.previewImg = frame;
    state.name = file.name || "video";
    state.exif = null;
    state.bytes = file.size || 0;
    state.isDemo = false;
    clearCustomExif(false);
    state.size = "original";
    state.ratio = "3:4";
    state.cropPos = "center";
    state.cropZoom = 100;

    els.dropzone.hidden = true;
    els.fileChip.hidden = false;
    const thumb = document.createElement("canvas");
    const scale = Math.min(1, 520 / Math.max(vw, vh));
    thumb.width = Math.max(2, Math.round(vw * scale));
    thumb.height = Math.max(2, Math.round(vh * scale));
    thumb.getContext("2d").drawImage(v, 0, 0, thumb.width, thumb.height);
    els.fileThumb.src = thumb.toDataURL("image/jpeg", 0.72);
    els.fileName.textContent = state.name;
    els.fileInfo.textContent = numberFmt.format(vw) + " × " + numberFmt.format(vh) + "  ·  " + (state.videoDuration).toFixed(1) + "s" + (state.videoFpsSource === "container" ? "  ·  " + Math.round(state.videoFps) + "fps" : "");
    els.fileTag.hidden = true;
    els.fieldError.hidden = true;
    els.emptyState.hidden = true;
    els.canvasHolder.hidden = false;
    if (els.framingControls) els.framingControls.hidden = false;
    els.previewTag.textContent = "视频";
    els.sizeSelect.value = "original";
    rebuildSizeOptions();
    state.outKind = "video";
    state.gifFile = null;
    syncVideoUI();
    updateExportMeta();
    updatePreviewDimensions();
    syncFramingControls();
    if (state.cameraReady) renderDeviceCard();
    syncTextControls();
    renderLayoutGrid();
    try { v.currentTime = 0; } catch (e) {}
    v.play().catch(() => {});
    estimateVideoFps(v);
    setTimeout(() => {
      if (!state.isVideo || !v.videoWidth) return;
      try {
        const tc = document.createElement("canvas");
        const ts = Math.min(1, 520 / Math.max(v.videoWidth, v.videoHeight));
        tc.width = Math.max(2, Math.round(v.videoWidth * ts));
        tc.height = Math.max(2, Math.round(v.videoHeight * ts));
        tc.getContext("2d").drawImage(v, 0, 0, tc.width, tc.height);
        els.fileThumb.src = tc.toDataURL("image/jpeg", 0.72);
      } catch (e) {}
    }, 260);
    startVideoLoop();
    schedulePreview();
    showToast("视频预览会降低清晰度以保证流畅；导出仍使用原画质。");
  }

  function seekVideo(t) {
    const v = state.videoEl;
    if (!v) return Promise.resolve();
    return new Promise((resolve) => {
      if (Math.abs(v.currentTime - t) < 0.01) return resolve();
      const done = () => { v.removeEventListener("seeked", done); resolve(); };
      v.addEventListener("seeked", done, { once: true });
      try { v.currentTime = t; } catch (e) { done(); }
      setTimeout(done, 600);
    });
  }

  async function extractMp4AacAudio(file, startSec, endSec) {
    try {
      if (!file) return null;
      const buffer = await file.arrayBuffer();
      const view = new DataView(buffer);
      const typeAt = (offset) => String.fromCharCode(view.getUint8(offset), view.getUint8(offset + 1), view.getUint8(offset + 2), view.getUint8(offset + 3));
      const findBox = (start, end, wanted) => {
        let offset = start;
        while (offset + 8 <= end) {
          let size = view.getUint32(offset);
          const type = typeAt(offset + 4);
          let header = 8;
          if (size === 1) {
            if (offset + 16 > end) break;
            size = Number(view.getBigUint64(offset + 8));
            header = 16;
          } else if (size === 0) size = end - offset;
          if (size < header || offset + size > end) break;
          if (type === wanted) return { start: offset + header, end: offset + size };
          offset += size;
        }
        return null;
      };
      const moov = findBox(0, view.byteLength, "moov");
      if (!moov) return null;
      let audioTrak = null;
      {
        let offset = moov.start;
        while (offset + 8 <= moov.end) {
          let size = view.getUint32(offset);
          const type = typeAt(offset + 4);
          let header = 8;
          if (size === 1) {
            if (offset + 16 > moov.end) break;
            size = Number(view.getBigUint64(offset + 8));
            header = 16;
          } else if (size === 0) size = moov.end - offset;
          if (size < header || offset + size > moov.end) break;
          if (type === "trak") {
            const trak = { start: offset + header, end: offset + size };
            const mdia = findBox(trak.start, trak.end, "mdia");
            if (mdia) {
              const hdlr = findBox(mdia.start, mdia.end, "hdlr");
              const handler = hdlr ? typeAt(hdlr.start + 8) : "";
              const minf = findBox(mdia.start, mdia.end, "minf");
              const stbl = minf ? findBox(minf.start, minf.end, "stbl") : null;
              if (handler === "soun" && stbl) {
                audioTrak = { trak, mdia, stbl };
                break;
              }
            }
          }
          offset += size;
        }
      }
      if (!audioTrak) return null;
      const { mdia, stbl } = audioTrak;
      const mdhd = findBox(mdia.start, mdia.end, "mdhd");
      if (!mdhd) return null;
      const mdhdVersion = view.getUint8(mdhd.start);
      const timescale = mdhdVersion === 1 ? view.getUint32(mdhd.start + 20) : view.getUint32(mdhd.start + 12);
      if (!timescale) return null;
      const stsd = findBox(stbl.start, stbl.end, "stsd");
      const stts = findBox(stbl.start, stbl.end, "stts");
      const stsz = findBox(stbl.start, stbl.end, "stsz");
      const stsc = findBox(stbl.start, stbl.end, "stsc");
      const stco = findBox(stbl.start, stbl.end, "stco");
      const co64 = findBox(stbl.start, stbl.end, "co64");
      if (!stsd || !stts || !stsz || !stsc || (!stco && !co64)) return null;
      const entry = stsd.start + 8;
      if (entry + 36 > stsd.end) return null;
      const format = typeAt(entry + 4);
      if (format !== "mp4a") return null;
      const channels = view.getUint16(entry + 24);
      const sampleRate = view.getUint32(entry + 32) >>> 16;
      if (!channels || !sampleRate) return null;

      const sttsCount = view.getUint32(stts.start + 4);
      if (!sttsCount || sttsCount > 100000) return null;
      const durations = [];
      let cursor = 0;
      for (let i = 0; i < sttsCount; i += 1) {
        const p = stts.start + 8 + i * 8;
        if (p + 8 > stts.end) break;
        const n = view.getUint32(p);
        const d = view.getUint32(p + 4);
        for (let j = 0; j < n; j += 1) { durations.push(d); if (durations.length > 500000) break; }
        if (durations.length > 500000) break;
      }
      const sampleCount = Math.min(view.getUint32(stsz.start + 8), durations.length);
      if (!sampleCount) return null;
      const fixedSize = view.getUint32(stsz.start + 4);
      const sizes = new Array(sampleCount);
      for (let i = 0; i < sampleCount; i += 1) {
        sizes[i] = fixedSize || view.getUint32(stsz.start + 12 + i * 4);
      }
      const chunkCount = view.getUint32((stco || co64).start + 4);
      const chunkOffsets = new Array(chunkCount);
      for (let i = 0; i < chunkCount; i += 1) {
        chunkOffsets[i] = stco ? view.getUint32(stco.start + 8 + i * 4) : Number(view.getBigUint64(co64.start + 8 + i * 8));
      }
      const stscCount = view.getUint32(stsc.start + 4);
      const stscEntries = [];
      for (let i = 0; i < stscCount; i += 1) {
        const p = stsc.start + 8 + i * 12;
        if (p + 12 > stsc.end) break;
        stscEntries.push({ firstChunk: view.getUint32(p), samplesPerChunk: view.getUint32(p + 4) });
      }
      if (!stscEntries.length) return null;

      // Map each sample to its file offset.
      const offsets = new Array(sampleCount);
      let sampleIndex = 0;
      for (let chunk = 1; chunk <= chunkCount && sampleIndex < sampleCount; chunk += 1) {
        let perChunk = stscEntries[0].samplesPerChunk;
        for (const e of stscEntries) {
          if (e.firstChunk <= chunk) perChunk = e.samplesPerChunk; else break;
        }
        let pos = chunkOffsets[chunk - 1];
        for (let j = 0; j < perChunk && sampleIndex < sampleCount; j += 1) {
          offsets[sampleIndex] = pos;
          pos += sizes[sampleIndex];
          sampleIndex += 1;
        }
      }
      if (sampleIndex < sampleCount) return null;

      const startTicks = Math.round(startSec * timescale);
      const endTicks = Math.round(endSec * timescale);
      const samples = [];
      let ticks = 0;
      let firstSelectedTicks = null;
      for (let i = 0; i < sampleCount; i += 1) {
        const d = durations[i];
        const s0 = ticks;
        const s1 = ticks + d;
        ticks = s1;
        if (s1 <= startTicks || s0 >= endTicks) continue;
        const size = sizes[i];
        if (!size || offsets[i] + size > view.byteLength) continue;
        if (firstSelectedTicks === null) firstSelectedTicks = Math.max(s0, startTicks);
        samples.push({
          data: new Uint8Array(buffer, offsets[i], size),
          offset: Math.max(0, (Math.max(s0, startTicks) - startTicks) / timescale),
          sourceStart: Math.max(s0, startTicks),
          sourceEnd: Math.min(s1, endTicks)
        });
      }
      if (!samples.length) return null;
      const output = [];
      for (let i = 0; i < samples.length; i += 1) {
        const s = samples[i];
        const timestamp = Math.max(0, (s.sourceStart - firstSelectedTicks) / timescale);
        const nextStart = i + 1 < samples.length ? samples[i + 1].sourceStart : s.sourceEnd;
        const duration = Math.max(0, (Math.min(s.sourceEnd, nextStart || s.sourceEnd) - s.sourceStart) / timescale);
        output.push({ data: s.data, timestamp, duration: Math.max(duration, 0.001) });
      }
      return { samples: output, sampleRate, channels };
    } catch (e) {
      return null;
    }
  }

  function exportCancelledError() {
    const err = new Error("已取消导出");
    err.code = "EXPORT_CANCELLED";
    return err;
  }

  function isExportCancelled(err) {
    return !!(err && err.code === "EXPORT_CANCELLED");
  }

  async function renderVideoBlob() {
    const cutoutMode = effectiveLayout() === "cutout";
    const cutoutBgKey = state.cutoutVideoBg || "transparent";
    if (cutoutMode && cutoutBgKey === "transparent") return renderVideoBlobTransparent();
    const previousFill = state.videoBgFill || "";
    if (cutoutMode) {
      state.videoBgFill = (CUTOUT_VIDEO_BG[cutoutBgKey] && CUTOUT_VIDEO_BG[cutoutBgKey].color) || "#000000";
    }
    try {
      let lastError = null;
    const tryStep = async (label, fn) => {
      try {
        const result = await fn();
        const minBytes = result && result.mode === "software" ? 1024 : Math.max(12000, (result && result.dur || 0) * 6000);
        if (result && result.blob && result.blob.size > minBytes) return result;
        throw new Error(label + "结果异常");
      } catch (err) {
        if (isExportCancelled(err)) throw err; // 用户主动取消（Esc）：不静默回退，直接向上报告
        lastError = err;
        if (window.console && console.warn) console.warn(label + " failed, trying next:", err);
        return null;
      }
    };
    // 1) WebCodecs H.264 + AAC MP4（逐帧、最稳定）
    if (window.VideoEncoder && window.VideoFrame && window.Mp4Muxer) {
      const result = await tryStep("WebCodecs H.264", async () => {
        const r = await renderVideoWebCodecs({ allowNonAvc: false });
        r.mode = "webcodecs";
        return r;
      });
      if (result) return result;
    }
    // 2) MediaRecorder 的 MP4（H.264 + AAC）实时录制
    if (window.MediaRecorder) {
      const result = await tryStep("MediaRecorder H.264", async () => {
        const r = await renderVideoBlobFallback({ mp4Only: true });
        r.mode = "fallback";
        return r;
      });
      if (result) return result;
    }
    // 3) 软件 H.264（WASM minih264 + mp4-muxer）兜底：保证仍输出标准 H.264 MP4
    if (window.HME && typeof window.HME.createH264MP4Encoder === "function" && window.Mp4Muxer) {
      const result = await tryStep("软件 H.264", async () => renderVideoSoftwareH264());
      if (result) return result;
    }
    // 4) 最后兜底：WebCodecs 的 AV1 / HEVC，或 MediaRecorder WebM
    if (window.VideoEncoder && window.VideoFrame && window.Mp4Muxer) {
      const result = await tryStep("WebCodecs 备用编码", async () => {
        const r = await renderVideoWebCodecs({ allowNonAvc: true });
        r.mode = "webcodecs";
        return r;
      });
      if (result) return result;
    }
    if (window.MediaRecorder) {
      try {
        const r = await renderVideoBlobFallback({ mp4Only: false });
        r.mode = "fallback";
        return r;
      } catch (err) {
        if (isExportCancelled(err)) throw err;
        lastError = err;
      }
    }
    throw lastError || new Error("当前设备无法完成视频导出");
    } finally {
      state.videoBgFill = previousFill;
    }
  }

  async function pickVideoEncoding(width, height, fps, onlyAvc) {
    const ua = navigator.userAgent || "";
    const isSafari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|OPR/.test(ua);
    const common = [
      { codec: "avc1.640033", muxer: "avc" },
      { codec: "avc1.640034", muxer: "avc" },
      { codec: "avc1.640028", muxer: "avc" },
      { codec: "avc1.42001E", muxer: "avc" }
    ];
    const av1 = [
      { codec: "av01.0.09M.08", muxer: "av1" },
      { codec: "av01.0.08M.08", muxer: "av1" }
    ];
    const hevc = [
      { codec: "hvc1.1.6.L150.B0", muxer: "hevc" },
      { codec: "hvc1.1.6.L120.B0", muxer: "hevc" },
      { codec: "hev1.1.6.L150.B0", muxer: "hevc" }
    ];
    const order = onlyAvc ? common : (isSafari ? [...common, ...hevc, ...av1] : [...common, ...av1, ...hevc]);
    const bitrate = Math.min(100_000_000, Math.max(20_000_000, Math.round(width * height * fps * 0.3)));
    for (const candidate of order) {
      try {
        const config = { codec: candidate.codec, width, height, framerate: fps, bitrate };
        if (candidate.muxer === "avc") config.avc = { format: "avc" };
        const support = await VideoEncoder.isConfigSupported(config);
        if (support.supported) return { ...candidate, config };
      } catch (e) {}
    }
    return null;
  }

  async function renderVideoWebCodecs(options = {}) {
    const allowNonAvc = options.allowNonAvc !== false;
    const v = state.videoEl;
    if (!v) throw new Error("视频未加载");
    await ensureFontsLoaded();
    if (state.brandBadge) {
      await ensureBrandLogoLoaded(deviceBrandInfo(currentDevice()).brand);
    }
    const out = computeOutput();
    let w = Math.max(2, Math.round(out.w));
    let h = Math.max(2, Math.round(out.h));
    if (w % 2) w -= 1;
    if (h % 2) h -= 1;
    // 本地版不限制视频时长：导出从 videoStart 到 videoEnd 的完整片段（默认整段）
    const duration = Math.max(0.2, (Number(state.videoEnd) || 0) - (Number(state.videoStart) || 0));
    // mp4-muxer requires an integer frameRate; NTSC 59.94/29.97 snap to 60/30.
    const fps = Math.max(12, Math.min(120, Math.round(state.videoFps || 30)));
    const totalFrames = Math.max(1, Math.round(duration * fps));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    const previousMuted = v.muted;
    const previousLoop = v.loop;
    v.pause();
    v.loop = false;
    v.muted = false;
    state.videoExporting = true;
    renderSource = v;

    // Prefer re-encoding through AudioEncoder when available. Safari 16.4-18.7
    // has VideoEncoder but no AudioEncoder, so fall back to copying the
    // original AAC samples straight out of the MP4/MOV container.
    let audioBuffer = null;
    let audioCtx = null;
    let audioSupported = false;
    let audioRaw = null;
    let videoEncoder = null;
    let audioEncoder = null;
    try {
    if (window.AudioEncoder && window.AudioData) {
      try {
        const source = state.objectUrl;
        if (source) {
          const data = await fetch(source).then((r) => r.arrayBuffer());
          audioCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 });
          audioBuffer = await audioCtx.decodeAudioData(data.slice(0));
        }
      } catch (e) {
        audioBuffer = null;
      }
    }
    if (audioBuffer && audioBuffer.numberOfChannels > 0) {
      try {
        const support = await AudioEncoder.isConfigSupported({
          codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: Math.min(2, audioBuffer.numberOfChannels), bitrate: 160_000
        });
        audioSupported = !!support.supported;
      } catch (e) { audioSupported = false; }
    }
    if (!audioSupported) {
      audioRaw = await extractMp4AacAudio(state.videoFile || state.videoFile, state.videoStart, state.videoStart + duration);
    }

    // H.264 is the most compatible choice for phone galleries and social apps.
    // 3:4 4K output (e.g. 3840x5120) exceeds H.264 hardware limits, so use the
    // largest H.264-supported 3:4 size first instead of AV1/HEVC (which some
    // Android galleries render with black padding or fail to play).
    let encoding = await pickVideoEncoding(w, h, fps, true);
    if (!encoding) {
      const sourceRatio = h / w;
      for (let pct = 95; pct >= 25; pct -= 5) {
        const tw = Math.max(2, Math.floor((w * pct / 100) / 2) * 2);
        const th = Math.max(2, Math.floor((tw * sourceRatio) / 2) * 2);
        const found = await pickVideoEncoding(tw, th, fps, true);
        if (found) { w = tw; h = th; encoding = found; break; }
      }
    }
    if (!encoding && allowNonAvc) encoding = await pickVideoEncoding(w, h, fps, false);
    if (!encoding) throw new Error(allowNonAvc ? "当前设备不支持视频编码" : "H264_NOT_SUPPORTED");
    // The canvas was created at the original output size; if encoding had to
    // scale down, resize it too. Drawing at the smaller size on the larger
    // canvas was the cause of black bars on the right/bottom of exports.
    canvas.width = w;
    canvas.height = h;
    const codec = encoding.codec;
    const muxerOptions = {
      target: new Mp4Muxer.ArrayBufferTarget(),
      video: { codec: encoding.muxer, width: w, height: h, frameRate: fps },
      fastStart: "in-memory"
    };
    const outputAudioChannels = audioSupported ? Math.min(2, audioBuffer.numberOfChannels) : (audioRaw ? audioRaw.channels : 0);
    if (audioSupported) muxerOptions.audio = { codec: "aac", sampleRate: 48000, numberOfChannels: outputAudioChannels };
    else if (audioRaw) muxerOptions.audio = { codec: "aac", sampleRate: audioRaw.sampleRate, numberOfChannels: audioRaw.channels };
    const muxer = new Mp4Muxer.Muxer(muxerOptions);

    let encodeError = null;
    let videoChunkCount = 0;
    videoEncoder = new VideoEncoder({
      output: (chunk, meta) => { try { videoChunkCount += 1; muxer.addVideoChunk(chunk, meta); } catch (e) { encodeError = e; } },
      error: (e) => { encodeError = e; }
    });
    const encoderConfig = {
      codec, width: w, height: h, framerate: fps,
      bitrate: Math.min(100_000_000, Math.max(20_000_000, Math.round(w * h * fps * 0.3))),
      latencyMode: "quality"
    };
    if (encoding.muxer === "avc") encoderConfig.avc = { format: "avc" };
    await videoEncoder.configure(encoderConfig);

    const frameDuration = Math.round(1_000_000 / fps);
    // Frame-by-frame seek + WebCodecs encode. Every timestamp is derived from
    // the source frame rate, so no frame can be dropped by realtime playback.
    for (let i = 0; i < totalFrames; i += 1) {
      if (state.cancelExport) throw exportCancelledError();
      if (encodeError) throw encodeError;
      await seekVideo(state.videoStart + i / fps);
      drawComposite(ctx, w, h, state.settings);
      const frame = new VideoFrame(canvas, { timestamp: Math.round((i * 1_000_000) / fps), duration: frameDuration });
      videoEncoder.encode(frame, { keyFrame: i % Math.max(1, Math.round(fps * 2)) === 0 });
      frame.close();
      if (videoEncoder.encodeQueueSize > 6) await new Promise((resolve) => setTimeout(resolve, 12));
    }
    await videoEncoder.flush();
    videoEncoder.close();

    if (audioSupported && audioBuffer) {
      audioEncoder = new AudioEncoder({
        output: (chunk, meta) => { try { muxer.addAudioChunk(chunk, meta); } catch (e) { encodeError = e; } },
        error: (e) => { encodeError = e; }
      });
      await audioEncoder.configure({ codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: outputAudioChannels, bitrate: 160_000 });
      const totalSamples = Math.round(duration * 48000);
      const startSample = Math.round(state.videoStart * audioBuffer.sampleRate);
      const chunkSamples = 1024;
      for (let offset = 0; offset < totalSamples; offset += chunkSamples) {
        if (state.cancelExport) throw exportCancelledError();
        const count = Math.min(chunkSamples, totalSamples - offset);
        const data = new Float32Array(count * outputAudioChannels);
        for (let c = 0; c < outputAudioChannels; c += 1) {
          const channel = audioBuffer.getChannelData(Math.min(c, audioBuffer.numberOfChannels - 1));
          for (let j = 0; j < count; j += 1) {
            const sourceIndex = startSample + offset + j;
            data[j * outputAudioChannels + c] = sourceIndex < channel.length ? channel[sourceIndex] : 0;
          }
        }
        const audioData = new AudioData({
          format: "f32",
          sampleRate: 48000,
          numberOfFrames: count,
          numberOfChannels: outputAudioChannels,
          timestamp: Math.round((offset / 48000) * 1_000_000),
          data
        });
        audioEncoder.encode(audioData);
        audioData.close();
      }
      await audioEncoder.flush();
      audioEncoder.close();
    } else if (audioRaw) {
      for (const sample of audioRaw.samples) {
        try { muxer.addAudioChunkRaw(sample.data, "key", Math.round(sample.timestamp * 1_000_000), Math.round(sample.duration * 1_000_000)); } catch (e) { encodeError = e; }
      }
    }
    if (state.cancelExport) throw exportCancelledError();
    if (encodeError) throw encodeError;
    if (!videoChunkCount) throw new Error("视频编码器没有输出画面");
    muxer.finalize();
    const blob = new Blob([muxer.target.buffer], { type: "video/mp4" });
    return { blob, ext: "mp4", out: { w, h }, dur: duration, hasAudio: audioSupported || !!audioRaw, frames: totalFrames, codec: encoding.muxer, fps };
    } finally {
      // 无论成功、失败还是中途取消（Esc），都恢复视频元素与编码器/音频上下文
      try { if (videoEncoder && videoEncoder.state !== "closed") videoEncoder.close(); } catch (e) {}
      try { if (audioEncoder && audioEncoder.state !== "closed") audioEncoder.close(); } catch (e) {}
      if (audioCtx) { try { audioCtx.close().catch(() => {}); } catch (e) {} }
      v.muted = previousMuted;
      v.loop = previousLoop;
      state.videoExporting = false;
      renderSource = null;
    }
  }

  async function renderVideoBlobFallback(options = {}) {
    const mp4Only = !!options.mp4Only;
    const v = state.videoEl;
    if (!v) throw new Error("视频未加载");
    if (!window.MediaRecorder) throw new Error("当前浏览器不支持视频录制");
    const mp4Audio = "video/mp4;codecs=avc1.42E01E,mp4a.40.2";
    const mp4Video = "video/mp4;codecs=avc1.42E01E";
    const mp4AudioHigh = "video/mp4;codecs=avc1.4D401F,mp4a.40.2";
    const webmAudio = "video/webm;codecs=vp9,opus";
    const webmVideo = "video/webm;codecs=vp9";
    const probes = mp4Only
      ? [mp4Audio, mp4AudioHigh, mp4Video, "video/mp4"]
      : [mp4Audio, mp4AudioHigh, mp4Video, webmAudio, webmVideo, "video/mp4", "video/webm"];
    const mime = probes.find((t) => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || "";
    if (!mime) throw new Error(mp4Only ? "MP4_NOT_SUPPORTED" : "当前浏览器不支持视频录制");
    await ensureFontsLoaded();
    if (state.brandBadge) {
      await ensureBrandLogoLoaded(deviceBrandInfo(currentDevice()).brand);
    }
    const base = computeOutput();
    const dur = Math.max(0.2, (Number(state.videoEnd) || 0) - (Number(state.videoStart) || 0));
    const previousMuted = v.muted;
    const previousLoop = v.loop;
    v.muted = false;
    v.loop = false;
    state.videoExporting = true;
    renderSource = v;
    const audioTracks = getVideoAudioTracks();

    const fit = (maxEdge) => {
      const f = Math.min(1, maxEdge / Math.max(base.w, base.h));
      return { w: Math.max(2, Math.floor(base.w * f / 2) * 2), h: Math.max(2, Math.floor(base.h * f / 2) * 2) };
    };
    const tiers = [];
    const addTier = (t) => {
      if (!tiers.some((x) => x.w === t.w && x.h === t.h)) tiers.push(t);
    };
    if (Math.max(base.w, base.h) <= 2560) addTier({ w: base.w, h: base.h });
    addTier(fit(2560));
    addTier(fit(1920));
    addTier(fit(1280));
    addTier(fit(960));
    addTier(fit(640));

    let lastError = null;
    try {
      for (const tier of tiers) {
        if (state.cancelExport) throw exportCancelledError();
        const canvas = document.createElement("canvas");
        canvas.width = tier.w;
        canvas.height = tier.h;
        const ctx = canvas.getContext("2d");
        const stream = canvas.captureStream(30);
        const videoTrack = stream.getVideoTracks()[0];
        audioTracks.forEach((track) => { try { stream.addTrack(track); } catch (e) {} });
        let rec;
        try {
          rec = new MediaRecorder(stream, {
            mimeType: mime,
            videoBitsPerSecond: Math.min(80_000_000, Math.max(10_000_000, Math.round(tier.w * tier.h * 30 * 0.25)))
          });
        } catch (e) {
          lastError = e;
          continue;
        }
        const chunks = [];
        rec.ondataavailable = (event) => { if (event.data && event.data.size) chunks.push(event.data); };
        const stopped = new Promise((resolve) => { rec.onstop = resolve; });
        await seekVideo(state.videoStart);
        try { await v.play(); } catch (e) { lastError = e; }
        rec.start(200);
        await new Promise((resolve) => {
          let done = false;
          const endAt = state.videoStart + dur;
          const finish = () => {
            if (done) return;
            done = true;
            if (rec.state !== "inactive") rec.stop();
            resolve();
          };
          const frame = () => {
            if (done) return;
            if (state.cancelExport) { finish(); return; }
            drawComposite(ctx, tier.w, tier.h, state.settings);
            if (videoTrack && videoTrack.requestFrame) videoTrack.requestFrame();
            if (v.currentTime >= endAt - 0.015 || v.ended) { finish(); return; }
            schedule();
          };
          const schedule = () => {
            if (done) return;
            if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(frame);
            else requestAnimationFrame(frame);
          };
          frame();
          setTimeout(finish, dur * 1000 + 5000);
        });
        await stopped;
        if (state.cancelExport) throw exportCancelledError();
        const type = (rec.mimeType || mime).split(";")[0];
        const blob = new Blob(chunks, { type });
        if (blob.size > Math.max(15000, dur * 6000)) {
          v.pause();
          state.videoExporting = false;
          renderSource = null;
          v.muted = previousMuted;
          v.loop = previousLoop;
          return { blob, ext: type === "video/mp4" ? "mp4" : "webm", out: tier, dur, hasAudio: audioTracks.length > 0 };
        }
        lastError = new Error("兼容模式输出过小");
      }
    } finally {
      v.pause();
      state.videoExporting = false;
      renderSource = null;
      v.muted = previousMuted;
      v.loop = previousLoop;
    }
    throw lastError || new Error("当前设备无法完成视频导出");
  }

  /* ---------------- 单机抠图：透明底 WebM（VP8 alpha） ---------------- */
  async function renderVideoBlobTransparent() {
    const v = state.videoEl;
    if (!v) throw new Error("视频未加载");
    if (!window.MediaRecorder) throw new Error("当前浏览器不支持透明视频录制，请改用最新版 Edge / Chrome");
    const probes = [
      "video/webm;codecs=vp8,opus",
      "video/webm;codecs=vp8",
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp9",
      "video/webm"
    ];
    const mime = probes.find((t) => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || "";
    if (!mime) throw new Error("当前浏览器不支持透明 WebM 录制，请改用最新版 Edge / Chrome");
    await ensureFontsLoaded();
    if (state.brandBadge) {
      await ensureBrandLogoLoaded(deviceBrandInfo(currentDevice()).brand);
    }
    const base = computeOutput();
    const dur = Math.max(0.2, (Number(state.videoEnd) || 0) - (Number(state.videoStart) || 0));
    const previousMuted = v.muted;
    const previousLoop = v.loop;
    v.muted = false;
    v.loop = false;
    state.videoExporting = true;
    renderSource = v;
    const audioTracks = getVideoAudioTracks();
    const fit = (maxEdge) => {
      const f = Math.min(1, maxEdge / Math.max(base.w, base.h));
      return { w: Math.max(2, Math.floor(base.w * f / 2) * 2), h: Math.max(2, Math.floor(base.h * f / 2) * 2) };
    };
    const tiers = [];
    const addTier = (t) => { if (!tiers.some((x) => x.w === t.w && x.h === t.h)) tiers.push(t); };
    if (Math.max(base.w, base.h) <= 2560) addTier({ w: base.w, h: base.h });
    addTier(fit(2560));
    addTier(fit(1920));
    addTier(fit(1280));
    addTier(fit(960));
    addTier(fit(640));
    let lastError = null;
    try {
      for (const tier of tiers) {
        if (state.cancelExport) throw exportCancelledError();
        const canvas = document.createElement("canvas");
        canvas.width = tier.w;
        canvas.height = tier.h;
        const ctx = canvas.getContext("2d", { alpha: true });
        ctx.clearRect(0, 0, tier.w, tier.h);
        const stream = canvas.captureStream(30);
        const videoTrack = stream.getVideoTracks()[0];
        audioTracks.forEach((track) => { try { stream.addTrack(track); } catch (e) {} });
        let rec;
        try {
          rec = new MediaRecorder(stream, {
            mimeType: mime,
            videoBitsPerSecond: Math.min(80_000_000, Math.max(10_000_000, Math.round(tier.w * tier.h * 30 * 0.25)))
          });
        } catch (e) { lastError = e; continue; }
        const chunks = [];
        rec.ondataavailable = (event) => { if (event.data && event.data.size) chunks.push(event.data); };
        const stopped = new Promise((resolve) => { rec.onstop = resolve; });
        await seekVideo(state.videoStart);
        try { await v.play(); } catch (e) { lastError = e; }
        rec.start(200);
        await new Promise((resolve) => {
          let done = false;
          const endAt = state.videoStart + dur;
          const finish = () => {
            if (done) return;
            done = true;
            if (rec.state !== "inactive") rec.stop();
            resolve();
          };
          const frame = () => {
            if (done) return;
            if (state.cancelExport) { finish(); return; }
            drawComposite(ctx, tier.w, tier.h, state.settings);
            if (videoTrack && videoTrack.requestFrame) videoTrack.requestFrame();
            setExportProgress("透明视频录制中… " + Math.max(0, Math.min(dur, v.currentTime - state.videoStart)).toFixed(1) + " / " + dur.toFixed(1) + "s");
            if (v.currentTime >= endAt - 0.015 || v.ended) { finish(); return; }
            schedule();
          };
          const schedule = () => {
            if (done) return;
            if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(frame);
            else requestAnimationFrame(frame);
          };
          frame();
          setTimeout(finish, dur * 1000 + 5000);
        });
        await stopped;
        if (state.cancelExport) throw exportCancelledError();
        const type = (rec.mimeType || mime).split(";")[0];
        const blob = new Blob(chunks, { type });
        if (blob.size > Math.max(8000, dur * 3000)) {
          v.pause();
          state.videoExporting = false;
          renderSource = null;
          v.muted = previousMuted;
          v.loop = previousLoop;
          const fpsOut = 30;
          return { blob, ext: "webm", out: tier, dur, hasAudio: audioTracks.length > 0, frames: Math.max(1, Math.round(dur * fpsOut)), fps: fpsOut, codec: "vp8", mode: "alpha" };
        }
        lastError = new Error("透明视频录制结果过小");
      }
    } finally {
      v.pause();
      state.videoExporting = false;
      renderSource = null;
      v.muted = previousMuted;
      v.loop = previousLoop;
    }
    throw lastError || new Error("当前设备无法完成透明视频导出");
  }

  /* ---------------- 软件 H.264 兜底（minih264 + mp4-muxer） ---------------- */
  function parseMp4H264Track(buffer) {
    try {
      const view = new DataView(buffer);
      const typeAt = (p) => String.fromCharCode(view.getUint8(p), view.getUint8(p + 1), view.getUint8(p + 2), view.getUint8(p + 3));
      const findBox = (start, end, wanted) => {
        let offset = start;
        while (offset + 8 <= end) {
          let size = view.getUint32(offset);
          const type = typeAt(offset + 4);
          let header = 8;
          if (size === 1) {
            if (offset + 16 > end) break;
            size = Number(view.getBigUint64(offset + 8));
            header = 16;
          } else if (size === 0) size = end - offset;
          if (size < header || offset + size > end) break;
          if (type === wanted) return { start: offset + header, end: offset + size };
          offset += size;
        }
        return null;
      };
      const moov = findBox(0, view.byteLength, "moov");
      if (!moov) return null;
      let videoTrak = null;
      let offset = moov.start;
      while (offset + 8 <= moov.end) {
        let size = view.getUint32(offset);
        const type = typeAt(offset + 4);
        let header = 8;
        if (size === 1) {
          if (offset + 16 > moov.end) break;
          size = Number(view.getBigUint64(offset + 8));
          header = 16;
        } else if (size === 0) size = moov.end - offset;
        if (size < header || offset + size > moov.end) break;
        if (type === "trak") {
          const trak = { start: offset + header, end: offset + size };
          const mdia = findBox(trak.start, trak.end, "mdia");
          if (mdia) {
            const hdlr = findBox(mdia.start, mdia.end, "hdlr");
            const handler = hdlr ? typeAt(hdlr.start + 8) : "";
            const minf = findBox(mdia.start, mdia.end, "minf");
            const stbl = minf ? findBox(minf.start, minf.end, "stbl") : null;
            if (handler === "vide" && stbl) { videoTrak = { trak, mdia, stbl }; break; }
          }
        }
        offset += size;
      }
      if (!videoTrak) return null;
      const { mdia, stbl } = videoTrak;
      const mdhd = findBox(mdia.start, mdia.end, "mdhd");
      if (!mdhd) return null;
      const mdhdVersion = view.getUint8(mdhd.start);
      const timescale = mdhdVersion === 1 ? view.getUint32(mdhd.start + 20) : view.getUint32(mdhd.start + 12);
      if (!timescale) return null;
      const stsd = findBox(stbl.start, stbl.end, "stsd");
      const stts = findBox(stbl.start, stbl.end, "stts");
      const stsz = findBox(stbl.start, stbl.end, "stsz");
      const stsc = findBox(stbl.start, stbl.end, "stsc");
      const stco = findBox(stbl.start, stbl.end, "stco");
      const co64 = findBox(stbl.start, stbl.end, "co64");
      if (!stsd || !stts || !stsz || !stsc || (!stco && !co64)) return null;
      const entry = stsd.start + 8;
      const sampleEntrySize = view.getUint32(entry);
      const format = typeAt(entry + 4);
      if (format !== "avc1" && format !== "avc3") return null;
      let avcC = null;
      let p = entry + 86;
      const entryEnd = Math.min(stsd.end, entry + sampleEntrySize);
      while (p + 8 <= entryEnd) {
        const sz = view.getUint32(p);
        const t = typeAt(p + 4);
        if (sz < 8 || p + sz > entryEnd) break;
        if (t === "avcC") { avcC = new Uint8Array(buffer.slice(p + 8, p + sz)); break; }
        p += sz;
      }
      if (!avcC || avcC.length < 7) return null;
      const sttsCount = view.getUint32(stts.start + 4);
      if (!sttsCount || sttsCount > 200000) return null;
      const durations = [];
      for (let i = 0; i < sttsCount; i += 1) {
        const q = stts.start + 8 + i * 8;
        if (q + 8 > stts.end) break;
        const n = view.getUint32(q);
        const d = view.getUint32(q + 4);
        for (let j = 0; j < n && durations.length < 1000000; j += 1) durations.push(d);
      }
      const sampleCount = Math.min(view.getUint32(stsz.start + 8), durations.length);
      if (!sampleCount) return null;
      const fixedSize = view.getUint32(stsz.start + 4);
      const sizes = new Array(sampleCount);
      for (let i = 0; i < sampleCount; i += 1) sizes[i] = fixedSize || view.getUint32(stsz.start + 12 + i * 4);
      const chunkCount = view.getUint32((stco || co64).start + 4);
      const chunkOffsets = new Array(chunkCount);
      for (let i = 0; i < chunkCount; i += 1) chunkOffsets[i] = stco ? view.getUint32(stco.start + 8 + i * 4) : Number(view.getBigUint64(co64.start + 8 + i * 8));
      const stscCount = view.getUint32(stsc.start + 4);
      const stscEntries = [];
      for (let i = 0; i < stscCount; i += 1) {
        const q = stsc.start + 8 + i * 12;
        if (q + 12 > stsc.end) break;
        stscEntries.push({ firstChunk: view.getUint32(q), samplesPerChunk: view.getUint32(q + 4) });
      }
      if (!stscEntries.length) return null;
      const samples = [];
      let sampleIndex = 0;
      let ticks = 0;
      for (let chunk = 1; chunk <= chunkCount && sampleIndex < sampleCount; chunk += 1) {
        let perChunk = stscEntries[0].samplesPerChunk;
        for (const e of stscEntries) { if (e.firstChunk <= chunk) perChunk = e.samplesPerChunk; else break; }
        let pos = chunkOffsets[chunk - 1];
        for (let j = 0; j < perChunk && sampleIndex < sampleCount; j += 1) {
          const size = sizes[sampleIndex];
          const durTicks = durations[sampleIndex] || 1;
          if (size && pos + size <= view.byteLength) {
            const data = new Uint8Array(buffer, pos, size);
            let key = false;
            if (size >= 5) {
              const nalLen = ((data[0] << 24) | (data[1] << 16) | (data[2] << 8) | data[3]) >>> 0;
              if (nalLen > 0 && 4 + nalLen <= size && (data[4] & 0x1f) === 5) key = true;
            }
            samples.push({
              data,
              key,
              timestamp: Math.round((ticks / timescale) * 1e6),
              duration: Math.max(1, Math.round((durTicks / timescale) * 1e6))
            });
          }
          ticks += durTicks;
          pos += size;
          sampleIndex += 1;
        }
      }
      if (!samples.length) return null;
      return { avcC, samples, timescale };
    } catch (e) {
      return null;
    }
  }

  async function renderVideoSoftwareH264() {
    const hme = window.HME;
    const v = state.videoEl;
    if (!v) throw new Error("视频未加载");
    if (!hme || typeof hme.createH264MP4Encoder !== "function") throw new Error("软件 H.264 编码器不可用");
    if (!window.Mp4Muxer) throw new Error("MP4 封装组件不可用");
    await ensureFontsLoaded();
    if (state.brandBadge) {
      await ensureBrandLogoLoaded(deviceBrandInfo(currentDevice()).brand);
    }
    const out = computeOutput();
    let w = Math.max(2, Math.round(out.w));
    let h = Math.max(2, Math.round(out.h));
    if (w % 2) w -= 1;
    if (h % 2) h -= 1;
    const duration = Math.max(0.2, (Number(state.videoEnd) || 0) - (Number(state.videoStart) || 0));
    const fps = Math.max(12, Math.min(60, Math.round(state.videoFps || 30)));
    const totalFrames = Math.max(1, Math.round(duration * fps));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const previousMuted = v.muted;
    const previousLoop = v.loop;
    v.pause();
    v.loop = false;
    v.muted = true;
    state.videoExporting = true;
    renderSource = v;
    let encoder = null;
    let audioCtx = null;
    let audioEncoder = null;
    try {
      let audioRaw = null;
      let audioBuffer = null;
      let audioSupported = false;
      if (window.AudioEncoder && window.AudioData && state.objectUrl) {
        try {
          const source = state.objectUrl;
          const data = await fetch(source).then((r) => r.arrayBuffer());
          audioCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 });
          audioBuffer = await audioCtx.decodeAudioData(data.slice(0));
          if (audioBuffer && audioBuffer.numberOfChannels > 0) {
            const support = await AudioEncoder.isConfigSupported({
              codec: "mp4a.40.2", sampleRate: 48000,
              numberOfChannels: Math.min(2, audioBuffer.numberOfChannels), bitrate: 160_000
            });
            audioSupported = !!support.supported;
            if (!audioSupported) audioBuffer = null;
          } else {
            audioBuffer = null;
          }
        } catch (e) { audioBuffer = null; audioSupported = false; }
      }
      if (!audioSupported) audioRaw = await extractMp4AacAudio(state.videoFile, state.videoStart, state.videoStart + duration);
      const outputAudioChannels = audioSupported ? Math.min(2, audioBuffer.numberOfChannels) : (audioRaw ? audioRaw.channels : 0);
      const muxerOptions = {
        target: new Mp4Muxer.ArrayBufferTarget(),
        video: { codec: "avc", width: w, height: h, frameRate: fps },
        fastStart: "in-memory"
      };
      if (audioSupported) muxerOptions.audio = { codec: "aac", sampleRate: 48000, numberOfChannels: outputAudioChannels };
      else if (audioRaw) muxerOptions.audio = { codec: "aac", sampleRate: audioRaw.sampleRate, numberOfChannels: audioRaw.channels };
      const muxer = new Mp4Muxer.Muxer(muxerOptions);

      encoder = await hme.createH264MP4Encoder();
      encoder.width = w;
      encoder.height = h;
      encoder.frameRate = fps;
      encoder.speed = 10;
      encoder.quantizationParameter = 26;
      encoder.groupOfPictures = Math.max(1, Math.round(fps * 2));
      encoder.kbps = 0;
      encoder.initialize();
      for (let i = 0; i < totalFrames; i += 1) {
        if (state.cancelExport) throw exportCancelledError();
        await seekVideo(state.videoStart + i / fps);
        drawComposite(ctx, w, h, state.settings);
        const frameData = ctx.getImageData(0, 0, w, h).data;
        encoder.addFrameRgba(frameData);
        if (i % 2 === 0) {
          setExportProgress("软件 H.264 编码 " + (i + 1) + " / " + totalFrames);
          await nextTick();
        }
      }
      setExportProgress("正在封装 H.264 MP4…");
      await nextTick();
      encoder.finalize();
      const hmeBytes = encoder.FS.readFile(encoder.outputFilename);
      const hmeCopy = new Uint8Array(hmeBytes.length);
      hmeCopy.set(hmeBytes);
      try { encoder.delete(); } catch (e) {}
      encoder = null;
      const parsed = parseMp4H264Track(hmeCopy.buffer);
      if (!parsed || !parsed.samples.length) throw new Error("软件 H.264 输出解析失败");
      const avcC = parsed.avcC;
      const hex2 = (n) => n.toString(16).padStart(2, "0");
      const codecStr = "avc1." + hex2(avcC[1]) + hex2(avcC[2]) + hex2(avcC[3]);
      const description = avcC.buffer.slice(avcC.byteOffset, avcC.byteOffset + avcC.byteLength);
      const meta = { decoderConfig: { codec: codecStr, description } };
      parsed.samples.forEach((sample, idx) => {
        muxer.addVideoChunkRaw(sample.data, sample.key ? "key" : "delta", sample.timestamp, sample.duration, idx === 0 ? meta : undefined);
      });
      let encodeError = null;
      if (audioSupported && audioBuffer) {
        audioEncoder = new AudioEncoder({
          output: (chunk, metaA) => { try { muxer.addAudioChunk(chunk, metaA); } catch (e) { encodeError = e; } },
          error: (e) => { encodeError = e; }
        });
        await audioEncoder.configure({ codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: outputAudioChannels, bitrate: 160_000 });
        const totalSamples = Math.round(duration * 48000);
        const startSample = Math.round(state.videoStart * audioBuffer.sampleRate);
        const chunkSamples = 1024;
        for (let offset = 0; offset < totalSamples; offset += chunkSamples) {
          if (state.cancelExport) throw exportCancelledError();
          const count = Math.min(chunkSamples, totalSamples - offset);
          const data = new Float32Array(count * outputAudioChannels);
          for (let c = 0; c < outputAudioChannels; c += 1) {
            const channel = audioBuffer.getChannelData(Math.min(c, audioBuffer.numberOfChannels - 1));
            for (let j = 0; j < count; j += 1) {
              const si = startSample + offset + j;
              data[j * outputAudioChannels + c] = si < channel.length ? channel[si] : 0;
            }
          }
          const audioData = new AudioData({
            format: "f32", sampleRate: 48000, numberOfFrames: count,
            numberOfChannels: outputAudioChannels,
            timestamp: Math.round((offset / 48000) * 1e6), data
          });
          audioEncoder.encode(audioData);
          audioData.close();
        }
        await audioEncoder.flush();
        audioEncoder.close();
        audioEncoder = null;
      } else if (audioRaw) {
        for (const sample of audioRaw.samples) {
          try { muxer.addAudioChunkRaw(sample.data, "key", Math.round(sample.timestamp * 1e6), Math.round(sample.duration * 1e6)); } catch (e) { encodeError = e; }
        }
      }
      if (state.cancelExport) throw exportCancelledError();
      if (encodeError) throw encodeError;
      muxer.finalize();
      const blob = new Blob([muxer.target.buffer], { type: "video/mp4" });
      return { blob, ext: "mp4", out: { w, h }, dur: duration, hasAudio: audioSupported || !!audioRaw, frames: parsed.samples.length, codec: "avc", fps, mode: "software" };
    } finally {
      try { if (encoder && typeof encoder.delete === "function") encoder.delete(); } catch (e) {}
      try { if (audioEncoder && audioEncoder.state !== "closed") audioEncoder.close(); } catch (e) {}
      if (audioCtx) { try { audioCtx.close().catch(() => {}); } catch (e) {} }
      v.muted = previousMuted;
      v.loop = previousLoop;
      state.videoExporting = false;
      renderSource = null;
    }
  }

  function parseTiff(view, base) {
    const little = view.getUint16(base) === 0x4949;
    const u16 = (o) => view.getUint16(o, little);
    const u32 = (o) => view.getUint32(o, little);
    if (u16(base + 2) !== 42) return null;
    const tags = {};
    const readAscii = (off, count) => {
      let out = "";
      for (let i = 0; i < count; i += 1) {
        const code = view.getUint8(off + i);
        if (!code) break;
        out += String.fromCharCode(code);
      }
      return out.trim();
    };
    const readEntry = (entry) => {
      const tag = u16(entry);
      const type = u16(entry + 2);
      const count = u32(entry + 4);
      let valueOffset = entry + 8;
      if (type === 2) {
        if (count > 4) valueOffset = base + u32(entry + 8);
        tags[tag] = readAscii(valueOffset, count);
      } else if (type === 3) {
        tags[tag] = count >= 2 ? u16(valueOffset) / (u16(valueOffset + 2) || 1) : u16(valueOffset);
      } else if (type === 4) {
        tags[tag] = u32(valueOffset);
      } else if (type === 8) {
        tags[tag] = view.getInt16(valueOffset, little);
      } else if (type === 9) {
        tags[tag] = view.getInt32(valueOffset, little);
      } else if (type === 11) {
        tags[tag] = view.getFloat32(valueOffset, little);
      } else if (type === 12) {
        tags[tag] = view.getFloat64(base + u32(entry + 8), little);
      } else if (type === 5 || type === 10) {
        const offset = base + u32(valueOffset);
        const numerator = u32(offset);
        const denominator = u32(offset + 4);
        tags[tag] = denominator ? numerator / denominator : null;
      }
    };
    const readIfd = (offset) => {
      if (!offset || offset + 2 > view.byteLength) return;
      const start = base + offset;
      if (start + 2 > view.byteLength) return;
      const count = u16(start);
      for (let i = 0; i < count; i += 1) {
        const entry = start + 2 + i * 12;
        if (entry + 12 > view.byteLength) break;
        readEntry(entry);
      }
    };
    const ifd0 = u32(base + 4);
    readIfd(ifd0);
    if (tags[0x8769]) readIfd(tags[0x8769]);
    return tags;
  }

  async function readExif(file, force = false) {
    if (!file || (!force && !/jpe?g$/i.test(file.name || "") && !/jpeg/i.test(file.type || ""))) return null;
    try {
      const buffer = await file.arrayBuffer();
      const view = new DataView(buffer);
      if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return null;
      let offset = 2;
      while (offset + 4 < view.byteLength) {
        if (view.getUint16(offset) !== 0xffe1) {
          const length = view.getUint16(offset + 2);
          if (!length) break;
          offset += 2 + length;
          continue;
        }
        const segmentLength = view.getUint16(offset + 2);
        const start = offset + 4;
        if (start + 6 <= view.byteLength && view.getUint32(start) === 0x45786966) {
          const tags = parseTiff(view, start + 6);
          if (!tags) return null;
          const focal = tags[0x920a] || tags[0xa405] || null;
          let app1 = null;
          try {
            const segEnd = offset + 2 + segmentLength;
            if (segEnd <= view.byteLength) app1 = new Uint8Array(buffer.slice(offset, segEnd));
          } catch (e) { app1 = null; }
          return {
            make: tags[0x010f] || "",
            model: tags[0x0110] || "",
            lens: tags[0xa434] || "",
            date: (tags[0x9003] || tags[0x0132] || "").slice(0, 10).replace(/:/g, "."),
            focal,
            aperture: tags[0x829d] || null,
            shutter: tags[0x829a] || null,
            iso: tags[0x8827] || null,
            app1
          };
        }
        offset += 2 + segmentLength;
      }
    } catch (err) {
      return null;
    }
    return null;
  }

  /* 导出写回 EXIF：成片是重新绘制过的，方向归正（Orientation=1）、移除 GPS、改写像素尺寸 */
  function prepareExifApp1(app1, outW, outH) {
    if (!app1 || app1.length < 24) return null;
    const bytes = new Uint8Array(app1);
    const dv = new DataView(bytes.buffer);
    if (dv.getUint16(0) !== 0xffe1) return null;
    const segLen = dv.getUint16(2);
    if (2 + segLen > bytes.length) return null; // segLen 含长度字段自身：整段 = 2 + segLen
    if (dv.getUint32(4) !== 0x45786966) return null;
    const tiff = 10;
    const le = dv.getUint16(tiff) === 0x4949;
    const u16 = (o) => dv.getUint16(o, le);
    const u32 = (o) => dv.getUint32(o, le);
    const set16 = (o, v) => dv.setUint16(o, v, le);
    const set32 = (o, v) => dv.setUint32(o, v, le);
    if (u16(tiff + 2) !== 0x002a) return null;
    const ifd0 = tiff + u32(tiff + 4);
    if (ifd0 + 2 > bytes.length) return null;

    let exifIfd = 0;
    const n0 = u16(ifd0);
    for (let i = 0; i < n0; i++) {
      const e = ifd0 + 2 + i * 12;
      if (e + 12 > bytes.length) break;
      const tag = u16(e);
      if (tag === 0x0112) {
        if (u16(e + 2) === 4) set32(e + 8, 1); // Orientation → 1（正立）；LONG 类型写 4 字节
        else set16(e + 8, 1);
      } else if (tag === 0x8825) {
        const gps = tiff + u32(e + 8);
        if (gps + 2 <= bytes.length) set16(gps, 0); // GPS IFD 条目清空，不外泄位置
      } else if (tag === 0x8769) {
        exifIfd = tiff + u32(e + 8);
      }
    }
    if (exifIfd > 0 && exifIfd + 2 <= bytes.length) {
      const n1 = u16(exifIfd);
      for (let i = 0; i < n1; i++) {
        const e = exifIfd + 2 + i * 12;
        if (e + 12 > bytes.length) break;
        const tag = u16(e);
        if (tag !== 0xa002 && tag !== 0xa003) continue;
        const val = tag === 0xa002 ? outW : outH;
        const type = u16(e + 2);
        if (type === 3) {
          if (val > 65535) { set16(e + 2, 4); set32(e + 8, val); }
          else set16(e + 8, val);
        } else if (type === 4) {
          set32(e + 8, val);
        }
      }
    }
    return bytes;
  }

  function withJpegExif(blob, app1Bytes) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const buf = new Uint8Array(reader.result);
          if (buf.length < 2 || buf[0] !== 0xff || buf[1] !== 0xd8) { resolve(blob); return; }
          let insertAt = 2;
          // JFIF 规范要求 APP0 紧跟在 SOI 之后；若输出以 APP0 开头则把 APP1 插到它后面
          if (buf.length >= 6 && buf[2] === 0xff && buf[3] === 0xe0) {
            const app0Len = (buf[4] << 8) | buf[5];
            const after = 4 + app0Len;
            if (app0Len >= 2 && after <= buf.length) insertAt = after;
          }
          const out = new Uint8Array(insertAt + app1Bytes.length + (buf.length - insertAt));
          out.set(buf.subarray(0, insertAt), 0);
          out.set(app1Bytes, insertAt);
          out.set(buf.subarray(insertAt), insertAt + app1Bytes.length);
          resolve(new Blob([out], { type: blob.type || "image/jpeg" }));
        } catch (e) {
          resolve(blob);
        }
      };
      reader.onerror = () => resolve(blob);
      reader.readAsArrayBuffer(blob);
    });
  }

  function getExifInfo() {
    const e = state.exif || {};
    const isDemo = state.isDemo;
    const custom = state.customExif || {};
    let camera = custom.camera || e.model || e.make || (isDemo ? "示例照片" : "未读取 EXIF");
    if (!custom.camera && e.make && e.model && !e.model.toLowerCase().startsWith(e.make.toLowerCase())) camera = e.make + " " + e.model;
    const focal = custom.focal || (e.focal ? Math.round(e.focal) + "mm" : "");
    const aperture = custom.aperture || (e.aperture ? "f/" + (Math.round(e.aperture * 10) / 10) : "");
    const shutter = custom.shutter || (e.shutter
      ? e.shutter >= 1
        ? Math.round(e.shutter * 10) / 10 + "s"
        : "1/" + Math.round(1 / e.shutter)
      : "");
    const iso = custom.iso || (e.iso ? "ISO " + e.iso : "");
    const parts = [focal, aperture, shutter, iso].filter(Boolean);
    const demoParts = [];
    const date = custom.date || e.date || "—";
    const dateMatch = /^(\d{4})\.(\d{1,2})\.(\d{1,2})/.exec(date);
    const dateShort = dateMatch ? dateMatch[1] + "." + Number(dateMatch[2]) + "." + Number(dateMatch[3]) : date;
    let brand = (e.make || "").trim();
    let model = (e.model || "").trim();
    const brandWord = /^(canon|nikon|sony|fujifilm|panasonic|lumix|leica|olympus|om system|ricoh|pentax|hasselblad|phase one|dji|apple|samsung|google|xiaomi|huawei|oppo|vivo|sigma|kodak|polaroid|mamiya|contax|yashica|backframe)\b/i.exec(camera);
    if (!brand && brandWord) brand = brandWord[1];
    if (!model) model = camera;
    if (brand && model.toLowerCase().startsWith(brand.toLowerCase())) model = model.slice(brand.length).trim();
    if (!model) model = camera;
    const settingsParts = parts.length ? parts : isDemo ? demoParts : [];
    return {
      camera,
      brand: brand || "",
      model,
      lens: (custom.lens || e.lens || "").trim(),
      date,
      dateShort,
      settings: parts.length ? parts.join(" · ") : isDemo ? demoParts.join(" · ") : "未读取参数",
      settingsParts,
      demo: isDemo || !state.exif
    };
  }

  function exifStackLines(info) {
    return [info.camera, info.lens, info.settings, info.dateShort]
      .filter((line) => line && line !== "—")
      .join("\n");
  }

  function exifInlineLine(info) {
    return [info.model, info.lens, info.settings, info.dateShort]
      .filter((line) => line && line !== "—")
      .join("  ·  ");
  }

  function exifOverlayHtml(layer) {
    const info = getExifInfo();
    if (layer.style === "editorial") {
      const specs = info.settingsParts.map((part) => '<span>' + escapeHtml(part) + "</span>").join("");
      return (
        '<span class="exif-brand">' + escapeHtml((info.brand || "").toUpperCase()) + "</span>" +
        '<span class="exif-model">' + escapeHtml(info.model || info.camera) + "</span>" +
        (specs ? '<span class="exif-specs">' + specs + "</span>" : "") +
        '<span class="exif-date">' + escapeHtml(info.dateShort || "") + "</span>"
      );
    }
    if (layer.style === "inline") {
      return '<span class="exif-inline">' + escapeHtml(exifInlineLine(info)) + "</span>";
    }
    return '<span class="exif-stack">' + escapeHtml(exifStackLines(info)) + "</span>";
  }


  function resetTextLayers() {
    state.textLayers = [makeTextLayer({ text: DEFAULTS.text })];
    state.activeTextId = state.textLayers[0].id;
  }

  function getActiveTextLayer() {
    return state.textLayers.find((layer) => layer.id === state.activeTextId) || state.textLayers[0] || null;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function drawTextBox(ctx, W, H, layer) {
    const content = String(layer.text || "").trim();
    if (!content) return;
    const size = Math.max(6, Number(layer.size) * (W / 1600));
    const maxW = Math.max(20, Number(layer.w) * W);
    const x = Number(layer.x) * W;
    const y = Number(layer.y) * H;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, Number(layer.opacity ?? 1)));
    ctx.fillStyle = layer.color;
    ctx.font = layer.weight + " " + size.toFixed(2) + "px " + resolveFontFamily(layer.font);
    ctx.textBaseline = "top";
    ctx.textAlign = layer.align;
    const lineHeight = size * 1.3;
    let cursorY = y;
    const originX = layer.align === "center" ? x + maxW / 2 : layer.align === "right" ? x + maxW : x;
    for (const paragraph of content.split("\n")) {
      const lines = wrapCanvasText(ctx, paragraph, maxW);
      for (const line of lines) {
        ctx.fillText(line, originX, cursorY);
        cursorY += lineHeight;
      }
    }
    ctx.restore();
  }

  function exifBaseAlpha(layer) {
    return Math.max(0, Math.min(1, Number(layer.opacity ?? 1)));
  }

  function measureTracked(ctx, text, tracking) {
    const chars = Array.from(text);
    let total = 0;
    chars.forEach((char, index) => {
      total += ctx.measureText(char).width + (index < chars.length - 1 ? tracking : 0);
    });
    return total;
  }

  function fillTrackedText(ctx, text, x, y, tracking) {
    let cursor = x;
    for (const char of Array.from(text)) {
      ctx.fillText(char, cursor, y);
      cursor += ctx.measureText(char).width + tracking;
    }
  }

  function drawExifStack(ctx, W, H, layer, info) {
    const content = exifStackLines(info).trim();
    if (!content) return;
    const size = Math.max(2, Number(layer.size) * (W / 1600));
    const maxW = Math.max(20, Number(layer.w) * W);
    const x = Number(layer.x) * W;
    const y = Number(layer.y) * H;
    ctx.save();
    ctx.globalAlpha = exifBaseAlpha(layer);
    ctx.fillStyle = layer.color;
    ctx.font = layer.weight + " " + size.toFixed(2) + "px " + resolveFontFamily(layer.font);
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    const lineHeight = size * 1.3;
    let cursorY = y;
    for (const paragraph of content.split("\n")) {
      for (const line of wrapCanvasText(ctx, paragraph, maxW)) {
        ctx.fillText(line, x, cursorY);
        cursorY += lineHeight;
      }
    }
    ctx.restore();
  }

  function drawExifInline(ctx, W, H, layer, info) {
    const content = exifInlineLine(info).trim();
    if (!content) return;
    const size = Math.max(2, Number(layer.size) * (W / 1600));
    const maxW = Math.max(20, Number(layer.w) * W);
    const x = Number(layer.x) * W;
    const y = Number(layer.y) * H;
    ctx.save();
    ctx.globalAlpha = exifBaseAlpha(layer);
    ctx.fillStyle = layer.color;
    ctx.font = layer.weight + " " + size.toFixed(2) + "px " + resolveFontFamily(layer.font);
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    const lineHeight = size * 1.45;
    let cursorY = y;
    for (const line of wrapCanvasText(ctx, content, maxW)) {
      ctx.fillText(line, x, cursorY);
      cursorY += lineHeight;
    }
    ctx.restore();
  }

  function drawExifEditorial(ctx, W, H, layer, info) {
    const alpha = exifBaseAlpha(layer);
    const base = Math.max(2, Number(layer.size) * (W / 1600));
    const maxW = Math.max(20, Number(layer.w) * W);
    const x = Number(layer.x) * W;
    const y = Number(layer.y) * H;
    const font = resolveFontFamily(layer.font);
    const brand = (info.brand || "").toUpperCase();
    const model = info.model || info.camera;
    const specs = info.settingsParts || [];
    const weight = Number(layer.weight) || 400;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = layer.color;
    ctx.textBaseline = "top";
    ctx.textAlign = "left";

    let brandSize = Math.max(4, base * 0.62);
    let tracking = brandSize * 0.3;
    ctx.font = "600 " + brandSize.toFixed(2) + "px " + font;
    let brandW = brand ? measureTracked(ctx, brand, tracking) : 0;
    while (brandW > maxW && brandSize > 3) {
      brandSize *= 0.92;
      tracking = brandSize * 0.3;
      ctx.font = "600 " + brandSize.toFixed(2) + "px " + font;
      brandW = measureTracked(ctx, brand, tracking);
    }

    let modelSize = Math.max(6, base * 2.05);
    let modelWeight = weight >= 600 ? 600 : 500;
    ctx.font = modelWeight + " " + modelSize.toFixed(2) + "px " + font;
    while (modelSize > Math.max(6, base * 0.85) && ctx.measureText(model).width > maxW) {
      modelSize *= 0.94;
      ctx.font = modelWeight + " " + modelSize.toFixed(2) + "px " + font;
    }

    const specsSize = Math.max(4, base * 0.92);
    let cursorY = y;
    const blockTop = cursorY;

    if (brand) {
      ctx.globalAlpha = alpha * 0.72;
      ctx.font = "600 " + brandSize.toFixed(2) + "px " + font;
      fillTrackedText(ctx, brand, x, cursorY, tracking);
      cursorY += brandSize * 1.28;
      ctx.globalAlpha = alpha;
    }

    ctx.font = modelWeight + " " + modelSize.toFixed(2) + "px " + font;
    ctx.fillText(model, x, cursorY, maxW);
    cursorY += modelSize * 1.1;

    if (specs.length) {
      cursorY += base * 0.6;
      ctx.font = "500 " + specsSize.toFixed(2) + "px " + font;
      const gap = specsSize * 0.95;
      let cursorX = x;
      for (const part of specs) {
        const partW = ctx.measureText(part).width;
        if (cursorX > x && cursorX + partW > x + maxW) {
          cursorX = x;
          cursorY += specsSize * 1.5;
        }
        ctx.fillText(part, cursorX, cursorY);
        cursorX += partW + gap;
      }
      cursorY += specsSize * 1.5;
    }

    if (info.dateShort && info.dateShort !== "—") {
      cursorY += base * 0.45;
      ctx.globalAlpha = alpha * 0.55;
      ctx.font = "400 " + Math.max(4, base * 0.6).toFixed(2) + "px " + font;
      ctx.fillText(info.dateShort, x, cursorY);
      cursorY += Math.max(4, base * 0.6) * 1.25;
      ctx.globalAlpha = alpha;
    }

    const ruleHeight = cursorY - blockTop - base * 0.35;
    if (ruleHeight > base * 0.6) {
      ctx.globalAlpha = alpha * 0.32;
      const ruleW = Math.max(1, W * 0.0007);
      ctx.fillRect(x - base * 0.9, blockTop + base * 0.1, ruleW, ruleHeight);
    }
    ctx.restore();
  }

  function drawExifLayer(ctx, W, H, layer) {
    if (!layer) return;
    const info = getExifInfo();
    if (!info.camera) return;
    if (layer.style === "editorial") drawExifEditorial(ctx, W, H, layer, info);
    else if (layer.style === "inline") drawExifInline(ctx, W, H, layer, info);
    else drawExifStack(ctx, W, H, layer, info);
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    if (!text) return [""];
    const chars = Array.from(text);
    const lines = [];
    let line = "";
    for (const char of chars) {
      const test = line + char;
      if (line && ctx.measureText(test).width > maxWidth) {
        lines.push(line);
        line = char;
      } else {
        line = test;
      }
    }
    lines.push(line);
    return lines;
  }

  function drawTextOverlays(ctx, W, H, s, withExif = true) {
    if (s.showText) {
      for (const layer of state.textLayers) drawTextBox(ctx, W, H, layer);
    }
    if (withExif && s.showExif) {
      for (const layer of state.exifLayers) drawExifLayer(ctx, W, H, layer);
    }
  }

  function renderTextLayerList() {
    if (!els.textLayerList) return;
    els.textLayerList.innerHTML = state.textLayers.map((layer, index) => {
      const active = layer.id === state.activeTextId ? " is-active" : "";
      const label = escapeHtml((layer.text || "空白文字").replace(/\s+/g, " ").slice(0, 18));
      return '<div class="text-layer-row' + active + '">' +
        '<button type="button" class="text-layer-select" data-text-id="' + layer.id + '">' +
        '<span>文字 ' + (index + 1) + "</span><small>" + label + "</small></button>" +
        '<button type="button" class="text-layer-delete" data-delete-text="' + layer.id + '" aria-label="删除这段文字">×</button>' +
        "</div>";
    }).join("");
  }

  function renderExifLayerList() {
    if (!els.exifLayerList) return;
    els.exifLayerList.innerHTML = state.exifLayers.map((layer, index) => {
      const active = layer.id === state.activeExifId ? " is-active" : "";
      const style = EXIF_STYLES[layer.style] || EXIF_STYLES.stack;
      const where = layer.y > 0.5 ? "下方" : "上方";
      return '<div class="text-layer-row' + active + '">' +
        '<button type="button" class="text-layer-select" data-exif-id="' + layer.id + '">' +
        '<span>EXIF ' + (index + 1) + "</span><small>" + style + " · " + where + "</small></button>" +
        '<button type="button" class="text-layer-delete" data-delete-exif="' + layer.id + '" aria-label="删除这块 EXIF">×</button>' +
        "</div>";
    }).join("");
  }

  function syncExifControls() {
    if (!els.exifToggle) return;
    const s = state.settings;
    const layer = getActiveExifLayer();
    els.exifToggle.checked = !!s.showExif;
    els.exifConfig.hidden = !s.showExif;
    const custom = state.customExif || {};
    const e = state.exif || {};
    const setCustom = (id, value) => { const el = $('#' + id); if (el) el.value = value || ""; };
    setCustom("exifCamera", custom.camera);
    if (els.exifLens) els.exifLens.value = custom.lens || "";
    setCustom("exifFocal", custom.focal);
    setCustom("exifAperture", custom.aperture);
    setCustom("exifShutter", custom.shutter);
    setCustom("exifIso", custom.iso);
    setCustom("exifDate", custom.date);
    const camEl = $("#exifCamera"); if (camEl) camEl.placeholder = (e.make && e.model && !e.model.toLowerCase().startsWith(e.make.toLowerCase())) ? e.make + " " + e.model : (e.model || e.make || "例如 Canon EOS R5");
    if (layer) {
      els.exifFont.value = layer.font;
      els.exifWeight.value = String(layer.weight);
      els.exifSize.value = layer.size;
      els.exifSizeOut.textContent = Math.round(layer.size);
      els.exifColor.value = layer.color;
      $$("[data-exif-style]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.exifStyle === layer.style);
      });
    }
    renderExifLayerList();
    syncBrandControls();
    const hasCustomExif = Object.values(custom).some((value) => String(value || "").trim());
    els.exifStatus.textContent = hasCustomExif
      ? "正在使用自定义 EXIF 信息"
      : s.showExif
      ? state.isDemo
        ? "示例照片：原片不含 EXIF，可在「自定义 EXIF」里填写镜头与参数"
        : state.exif
          ? "已读取当前照片的 EXIF"
          : "未读取到 EXIF，显示占位信息"
      : "上传 JPEG 后可读取 EXIF。";
  }

  function syncTextControls() {
    const s = state.settings;
    if (!els.textToggle) return;
    const layer = getActiveTextLayer();
    els.textToggle.checked = !!s.showText;
    els.textConfig.hidden = !s.showText;
    if (layer) {
      els.textInput.value = layer.text;
      els.textInput.style.fontFamily = resolveFontFamily(layer.font);
      els.textInput.style.fontWeight = layer.weight;
      els.textFont.value = resolveFontFamily(layer.font);
      els.textWeight.value = String(layer.weight);
      els.textSize.value = layer.size;
      els.textSizeOut.textContent = Math.round(layer.size);
      els.textColor.value = layer.color;
      $$("[data-text-align]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.textAlign === layer.align);
      });
    }
    renderTextLayerList();
    syncExifControls();
    syncMarkControls();
  }

  function ensureTextOverlayNode(layer) {
    if (!els.textOverlays) return null;
    let node = els.textOverlays.querySelector('[data-text-id="' + layer.id + '"]');
    if (node) return node;
    node = document.createElement("div");
    node.className = "text-overlay";
    node.dataset.textId = layer.id;
    node.dataset.kind = "text";
    node.tabIndex = 0;
    node.setAttribute("role", "group");
    node.setAttribute("aria-label", "自定义文字，可拖动");
    node.innerHTML = '<span class="overlay-content"></span><span class="text-resize" role="button" tabindex="-1" aria-label="调整文字大小"></span>';
    els.textOverlays.appendChild(node);
    bindTextOverlay(node, layer);
    return node;
  }

  function ensureExifOverlayNode(layer) {
    if (!els.exifOverlays) return null;
    let node = els.exifOverlays.querySelector('[data-exif-id="' + layer.id + '"]');
    if (node) return node;
    node = document.createElement("div");
    node.className = "text-overlay text-overlay-exif";
    node.dataset.exifId = layer.id;
    node.dataset.kind = "exif";
    node.tabIndex = 0;
    node.setAttribute("role", "group");
    node.setAttribute("aria-label", "EXIF 信息，可拖动，可复制多份");
    node.innerHTML = '<span class="overlay-content"></span><span class="text-resize" role="button" tabindex="-1" aria-label="调整 EXIF 大小"></span>';
    els.exifOverlays.appendChild(node);
    bindExifOverlay(node, layer);
    return node;
  }

  function syncOverlays() {
    if (!els.overlayLayer || !els.previewCanvas) return;
    if (effectiveLayout() === "cutout") {
      els.overlayLayer.hidden = true;
      return;
    }
    const s = state.settings;
    const fullW = els.previewCanvas.clientWidth;
    const fullH = els.previewCanvas.clientHeight;
    const geo = frameMetrics(fullW, fullH);
    const box = geo
      ? { x: geo.x, y: geo.y, w: geo.innerW, h: geo.innerH }
      : { x: 0, y: 0, w: fullW, h: fullH };
    if (geo) {
      els.overlayLayer.style.left = box.x + "px";
      els.overlayLayer.style.top = box.y + "px";
      els.overlayLayer.style.width = box.w + "px";
      els.overlayLayer.style.height = box.h + "px";
    } else {
      els.overlayLayer.style.left = "";
      els.overlayLayer.style.top = "";
      els.overlayLayer.style.width = "";
      els.overlayLayer.style.height = "";
    }
    const cw = box.w;
    const ch = box.h;
    const hasImage = !!state.img;
    const hasBrand = !!state.brandBadge;
    els.overlayLayer.hidden = !hasImage || (!s.showText && !s.showExif && !hasBrand) || cw < 10 || ch < 10;
    if (els.overlayLayer.hidden) return;
    syncBrandOverlay(cw, ch);

    const ids = new Set(state.textLayers.map((layer) => layer.id));
    if (els.textOverlays) {
      for (const node of Array.from(els.textOverlays.children)) {
        if (!ids.has(node.dataset.textId)) node.remove();
      }
    }
    for (const layer of state.textLayers) {
      const el = ensureTextOverlayNode(layer);
      if (!el) continue;
      el.hidden = !s.showText;
      el.classList.toggle("is-selected", layer.id === state.activeTextId);
      const size = Math.max(6, Number(layer.size) * (cw / 1600));
      el.style.left = Number(layer.x) * cw + "px";
      el.style.top = Number(layer.y) * ch + "px";
      el.style.width = Math.max(20, Number(layer.w) * cw) + "px";
      el.style.fontFamily = resolveFontFamily(layer.font);
      el.style.fontSize = size.toFixed(2) + "px";
      el.style.fontWeight = layer.weight;
      el.style.color = layer.color;
      el.style.opacity = String(layer.opacity ?? 1);
      el.style.textAlign = layer.align;
      el.querySelector(".overlay-content").textContent = layer.text;
    }

    const exifIds = new Set(state.exifLayers.map((layer) => layer.id));
    if (els.exifOverlays) {
      for (const node of Array.from(els.exifOverlays.children)) {
        if (!exifIds.has(node.dataset.exifId)) node.remove();
      }
    }
    for (const layer of state.exifLayers) {
      const el = ensureExifOverlayNode(layer);
      if (!el) continue;
      el.hidden = !s.showExif;
      if (!s.showExif) continue;
      el.dataset.style = layer.style;
      el.classList.toggle("is-selected", layer.id === state.activeExifId);
      const size = Math.max(2, Number(layer.size) * (cw / 1600));
      el.style.left = Number(layer.x) * cw + "px";
      el.style.top = Number(layer.y) * ch + "px";
      el.style.width = "auto";
      el.style.maxWidth = Math.max(20, Number(layer.w) * cw) + "px";
      el.style.fontFamily = resolveFontFamily(layer.font);
      el.style.fontSize = size.toFixed(2) + "px";
      el.style.fontWeight = layer.weight;
      el.style.color = layer.color;
      el.style.opacity = String(layer.opacity ?? 1);
      el.querySelector(".overlay-content").innerHTML = exifOverlayHtml(layer);
    }
  }

  let brandOverlayNode = null;
  function ensureBrandOverlay() {
    if (brandOverlayNode && brandOverlayNode.isConnected) return brandOverlayNode;
    if (!els.overlayLayer) return null;
    const node = document.createElement("div");
    node.id = "brandOverlay";
    node.className = "brand-overlay";
    node.tabIndex = 0;
    node.setAttribute("role", "group");
    node.setAttribute("aria-label", "品牌 Logo 和机型，可拖动");
    node.innerHTML = '<img class="brand-logo-img" alt=""><span class="brand-logo"></span><span class="brand-model"></span><span class="text-resize" role="button" tabindex="-1" aria-label="调整品牌标识大小"></span>';
    els.overlayLayer.appendChild(node);
    const read = () => {
      const cw = els.previewCanvas.clientWidth || 1;
      const width = node.getBoundingClientRect().width / cw;
      return { x: state.brandBadge ? state.brandBadge.x : 0.5, y: state.brandBadge ? state.brandBadge.y : 0.44, w: clamp(width || 0.3, 0.05, 0.95), size: state.brandBadge ? state.brandBadge.size : 46 };
    };
    bindOverlayDrag(node, read, (patch) => {
      if (!state.brandBadge) return;
      if (patch.x !== undefined) state.brandBadge.x = patch.x;
      if (patch.y !== undefined) state.brandBadge.y = patch.y;
      if (patch.size !== undefined) state.brandBadge.size = patch.size;
      const sizeInput = $("#brandSize");
      if (sizeInput) sizeInput.value = state.brandBadge.size;
      const sizeOut = $("#brandSizeOut");
      if (sizeOut) sizeOut.textContent = Math.round(state.brandBadge.size);
      syncBrandOverlay(els.previewCanvas.clientWidth, els.previewCanvas.clientHeight);
    }, null, {
      onResize: (start, dx) => {
        const cw = els.previewCanvas ? els.previewCanvas.clientWidth : 600;
        return { size: clamp(start.size * (1 + dx / (cw * 0.45)), 20, 100) };
      }
    });
    brandOverlayNode = node;
    return node;
  }

  function syncBrandOverlay(cw, ch) {
    const node = ensureBrandOverlay();
    if (!node) return;
    const b = state.brandBadge;
    if (!b) { node.hidden = true; return; }
    node.hidden = false;
    const info = deviceBrandInfo(currentDevice());
    const style = info.style;
    const size = Number(b.size) * (cw / 1600);
    const color = b.color === "black" ? "#111111" : "#ffffff";
    const logoColor = b.color === "black" ? "#111111" : b.color === "white" ? "#ffffff" : style.color;
    node.style.left = b.x * cw + "px";
    node.style.top = b.y * ch + "px";
    const logo = node.querySelector(".brand-logo");
    const logoImg = node.querySelector(".brand-logo-img");
    const model = node.querySelector(".brand-model");
    const meta = brandLogoMeta(info.brand);
    const img = meta ? getBrandLogoImage(info.brand) : null;
    if (meta && img) {
      logo.hidden = true;
      logo.textContent = "";
      logoImg.hidden = false;
      if (logoImg.getAttribute("src") !== meta.src) logoImg.src = meta.src;
      logoImg.style.height = Math.max(7, size * 0.9).toFixed(2) + "px";
      logoImg.style.width = "auto";
      logoImg.style.filter = meta.mono && b.color !== "black" ? "brightness(0) invert(1)" : "none";
    } else {
      logoImg.hidden = true;
      logo.hidden = false;
      logo.textContent = info.word;
      logo.style.fontFamily = style.family;
      logo.style.fontWeight = style.weight;
      logo.style.fontStyle = style.style;
      logo.style.fontSize = Math.max(6, size).toFixed(2) + "px";
      logo.style.color = logoColor;
    }
    model.textContent = info.model;
    model.style.fontSize = Math.max(5, size * 0.72).toFixed(2) + "px";
    model.style.color = color;
  }

  function syncBrandControls() {
    const btn = $("#addBrandBtn");
    const config = $("#brandConfig");
    const has = !!state.brandBadge;
    if (btn) {
      btn.textContent = has ? "移除品牌 Logo + 机型" : "＋ 添加品牌 Logo + 机型";
      btn.classList.toggle("is-added", has);
    }
    if (config) config.hidden = !has;
    if (!has) {
      const size = $("#brandSize"), out = $("#brandSizeOut");
      if (size) size.value = 46;
      if (out) out.textContent = "46";
      $$("#brandConfig [data-brand-color]").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.brandColor === "auto");
      });
      return;
    }
    const size = $("#brandSize"), out = $("#brandSizeOut");
    if (size) size.value = state.brandBadge.size;
    if (out) out.textContent = Math.round(state.brandBadge.size);
    $$("#brandConfig [data-brand-color]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.brandColor === (state.brandBadge.color || "auto"));
    });
  }

  function syncMarkControls() {
    const s = state.settings;
    if (els.markToggle) els.markToggle.checked = !!s.showMark;
    if (els.markConfig) els.markConfig.hidden = !s.showMark || isFrameStyle(s.wmStyle);
    if (els.frameConfig) els.frameConfig.hidden = !isFrameStyle(s.wmStyle);
    if (els.wmStyle && els.wmStyle.value !== (s.wmStyle || "none")) els.wmStyle.value = s.wmStyle || "none";
    if (els.markSize) els.markSize.value = s.markSize;
    if (els.markSizeOut) els.markSizeOut.textContent = Math.round(s.markSize);
    if (els.markSpecs) els.markSpecs.checked = !!s.markSpecs;
    if (els.markDate) els.markDate.checked = !!s.markDate;
    if (els.framePad) els.framePad.value = s.framePad;
    if (els.framePadOut) els.framePadOut.textContent = Math.round(s.framePad);
    if (els.frameAuthor && document.activeElement !== els.frameAuthor) els.frameAuthor.value = s.frameAuthor || "";
    $$("#frameConfig [data-frame-tone]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.frameTone === (s.frameTone || "white"));
    });
    $$("#markConfig [data-mark-pos]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.markPos === s.markPos);
    });
    $$("#markConfig [data-mark-color]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.markColor === s.markColor);
    });
  }

  function releaseCaptureVideo() {
    const current = state.captureVideo;
    if (!current) return;
    state.captureVideo = null;
    try { current.el.pause(); } catch (e) {}
    try { current.el.removeAttribute("src"); current.el.load(); } catch (e) {}
    try { current.el.remove(); } catch (e) {}
    if (current.url) { try { URL.revokeObjectURL(current.url); } catch (e) {} }
  }

  function primeCaptureVideo(file) {
    releaseCaptureVideo();
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.src = url;
    video.preload = "auto";
    video.playsInline = true;
    video.muted = false;
    video.volume = 1;
    video.loop = false;
    video.setAttribute("playsinline", "");
    video.style.cssText = "position:fixed;left:0;top:0;width:240px;height:135px;opacity:0.001;pointer-events:none;z-index:-1";
    document.body.appendChild(video);
    try { video.load(); } catch (e) {}
    state.captureVideo = { el: video, url, file };
    if (!state.outKind || state.outKind === "photo") state.outKind = "photo";
    return video;
  }

  function warmCaptureVideo(video) {
    if (!video) return Promise.resolve();
    if (video.readyState >= 2 && video.videoWidth) return Promise.resolve();
    return new Promise((resolve) => {
      let settled = false;
      const wasMuted = video.muted;
      const finish = () => {
        if (settled) return;
        settled = true;
        try { video.pause(); } catch (e) {}
        video.muted = wasMuted;
        window.clearTimeout(timer);
        resolve();
      };
      const timer = window.setTimeout(finish, 6000);
      video.addEventListener("loadeddata", finish, { once: true });
      video.muted = true;
      try {
        const p = video.play();
        if (p && p.then) p.then(() => { setTimeout(finish, 60); }).catch(finish);
      } catch (e) { finish(); }
    });
  }

  async function readFileHead(file, length = 128) {
    try {
      const slice = file.slice(0, length);
      if (slice.arrayBuffer) return new Uint8Array(await slice.arrayBuffer());
      return await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(new Uint8Array(reader.result || []));
        reader.onerror = () => resolve(new Uint8Array(0));
        reader.readAsArrayBuffer(slice);
      });
    } catch (e) { return new Uint8Array(0); }
  }

  // 以文件头魔数为准识别图片容器：扩展名被改错（例如 WebP 改名 .heic）也能正确走浏览器原生解码
  function sniffImageContainer(head) {
    if (!head || head.length < 4) return "unknown";
    const ascii = (s, e) => {
      let out = "";
      for (let i = s; i < e && i < head.length; i++) out += String.fromCharCode(head[i]);
      return out;
    };
    if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return "jpeg";
    if (head[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
    if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
    if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return "gif";
    if (ascii(0, 2) === "BM") return "bmp";
    if (head.length >= 12 && ascii(4, 8) === "ftyp") {
      const boxSize = ((head[0] << 24) | (head[1] << 16) | (head[2] << 8) | head[3]) >>> 0;
      const end = Math.min(head.length, boxSize >= 16 ? boxSize : head.length);
      const brands = [ascii(8, 12)];
      for (let p = 16; p + 4 <= end; p += 4) brands.push(ascii(p, p + 4));
      if (brands.some((b) => b === "avif" || b === "avis")) return "avif";
      if (brands.some((b) => /^(heic|heix|hevc|hevx|heim|heis|hevm|hevs|mif1|msf1)$/.test(b))) return "heif";
    }
    return "unknown";
  }

  const IMAGE_CONTAINER_MIME = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", bmp: "image/bmp", avif: "image/avif", heif: "image/heic" };

  let heifModulePromise = null;
  async function decodeHeifImageToCanvas(image, maxSide) {
    const width = image.get_width();
    const height = image.get_height();
    if (!width || !height) throw new Error("HEIC 图像尺寸无效");
    const scale = Math.min(1, maxSide / Math.max(width, height));
    const outW = Math.max(1, Math.round(width * scale));
    const outH = Math.max(1, Math.round(height * scale));
    // libheif 的 display() 总是按原始尺寸输出 RGBA；先按原尺寸接收，再缩到目标画布
    const srcCanvas = document.createElement("canvas");
    srcCanvas.width = width;
    srcCanvas.height = height;
    const srcCtx = srcCanvas.getContext("2d");
    if (!srcCtx) throw new Error("无法创建画布");
    const imageData = srcCtx.createImageData(width, height);
    await new Promise((resolve, reject) => {
      image.display(imageData, (displayData) => {
        if (!displayData) { reject(new Error("HEIC 解码失败")); return; }
        resolve();
      });
    });
    srcCtx.putImageData(imageData, 0, 0);
    let canvas = srcCanvas;
    if (scale < 1) {
      canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const dstCtx = canvas.getContext("2d");
      if (!dstCtx) throw new Error("无法创建画布");
      dstCtx.imageSmoothingEnabled = true;
      dstCtx.imageSmoothingQuality = "high";
      dstCtx.drawImage(srcCanvas, 0, 0, outW, outH);
    }
    return { canvas, width: outW, height: outH, naturalWidth: width, naturalHeight: height };
  }

  // 多帧 HEIC（连拍 / 序列）转成内存 GIF 动图源，复用现有 GIF 导出与重采样流程
  function encodeHeicFramesToGif(canvases, fps = 10) {
    if (!canvases || !canvases.length) return null;
    const W = canvases[0].width;
    const H = canvases[0].height;
    const readRgba = (canvas) => {
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.clearRect(0, 0, W, H);
      x.drawImage(canvas, 0, 0, W, H);
      return x.getImageData(0, 0, W, H).data;
    };
    const first = readRgba(canvases[0]);
    let hasAlpha = false;
    const stride = Math.max(1, Math.ceil((W * H) / 6000));
    const sampleRows = [];
    for (let i = 0; i < canvases.length; i += 1) {
      const rgba = i === 0 ? first : readRgba(canvases[i]);
      for (let p = 0; p < W * H; p += stride) {
        const j = p * 4;
        if (rgba[j + 3] < 250) hasAlpha = true;
        sampleRows.push(rgba[j], rgba[j + 1], rgba[j + 2], rgba[j + 3]);
      }
    }
    const maxColors = hasAlpha ? 255 : 256;
    const p = buildGifPalette(new Uint8ClampedArray(sampleRows), maxColors, hasAlpha);
    const map = makeGifMapper(p.palette, p.size);
    const delay = Math.max(2, Math.round(100 / Math.max(2, fps)));
    const chunks = [new Uint8Array(gifHeader(W, H, p.palette))];
    for (let i = 0; i < canvases.length; i += 1) {
      const rgba = i === 0 ? first : readRgba(canvases[i]);
      chunks.push(new Uint8Array(gifFrame(W, H, indexPixels(rgba, map, hasAlpha), delay, hasAlpha)));
    }
    chunks.push(new Uint8Array([0x3b]));
    return new Blob(chunks, { type: "image/gif" });
  }

  async function decodeHeifFile(file) {
    const factory = window.libheif;
    if (typeof factory !== "function") throw new Error("HEIC 解码组件未加载");
    if (!heifModulePromise) heifModulePromise = factory();
    const libheif = await heifModulePromise;
    const buffer = await file.arrayBuffer();
    const decoder = new libheif.HeifDecoder();
    const images = decoder.decode(new Uint8Array(buffer));
    if (!images || !images.length) throw new Error("HEIC 中没有可解码的图像");
    const image = images.find((im) => { try { return typeof im.is_primary === "function" && im.is_primary(); } catch (e) { return false; } }) || images[0];
    const cleanup = () => {
      images.forEach((im) => { try { if (im && typeof im.free === "function") im.free(); } catch (e) {} });
    };
    try {
      const primary = await decodeHeifImageToCanvas(image, 12000);
      const blob = await new Promise((resolve) => {
        try { primary.canvas.toBlob((b) => resolve(b || null), "image/jpeg", 0.95); } catch (e) { resolve(null); }
      });
      if (!blob) throw new Error("HEIC 转换失败");
      const url = URL.createObjectURL(blob);
      try {
        const img = await loadImage(url);
        let gifFile = null;
        let frameCount = 1;
        const others = images.filter((im) => im !== image).slice(0, 239);
        if (others.length > 0) {
          try {
            const ordered = [image, ...others];
            const gifCanvases = [];
            for (const im of ordered) {
              const frame = await decodeHeifImageToCanvas(im, 1280);
              gifCanvases.push(frame.canvas);
            }
            const gifBlob = encodeHeicFramesToGif(gifCanvases, 10);
            if (gifBlob) {
              const baseName = (file.name || "photo").replace(/\.[^.]+$/, "");
              gifFile = new File([gifBlob], baseName + ".gif", { type: "image/gif" });
              frameCount = gifCanvases.length;
            }
          } catch (e) {
            if (window.console && console.warn) console.warn("multi-frame HEIC fallback to primary only:", e);
          }
        }
        return { img, url, width: primary.width, height: primary.height, gifFile, frameCount };
      } catch (e) {
        URL.revokeObjectURL(url);
        throw e;
      }
    } finally {
      cleanup();
    }
  }

  function isVideoFile(file) {
    if (!file) return false;
    if (file.type && file.type.startsWith("video/")) return true;
    return /\.(mov|mp4|m4v|webm)$/i.test(file.name || "");
  }

  function extractVideoPoster(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      let settled = false;
      const finish = (fn, arg) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        video.removeAttribute("src");
        video.load();
        URL.revokeObjectURL(url);
        fn(arg);
      };
      const timer = window.setTimeout(() => finish(reject, new Error("video timeout")), 12000);
      video.preload = "auto";
      video.muted = true;
      video.playsInline = true;
      video.src = url;
      video.onloadedmetadata = () => {
        const t = Math.min(0.1, Math.max(0, (video.duration || 0) / 3));
        try { video.currentTime = t; } catch (e) { finish(reject, e); }
      };
      video.onseeked = () => {
        try {
          const w = video.videoWidth;
          const h = video.videoHeight;
          if (!w || !h) throw new Error("empty video");
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => {
            if (!blob) return finish(reject, new Error("no frame"));
            finish(resolve, { url: URL.createObjectURL(blob), name: (file.name || "video").replace(/\.[^.]+$/, "") + ".jpg" });
          }, "image/jpeg", 0.95);
        } catch (e) { finish(reject, e); }
      };
      video.onerror = () => finish(reject, new Error("video decode"));
    });
  }

  function isLivpFile(file) {
    return !!file && (/\.livp$/i.test(file.name || "") || /livp/i.test(file.type || ""));
  }

  // Live Photo 包（.livp）本质是 ZIP，内含 HEIC 静帧 + MOV 动态帧；用浏览器内置 DecompressionStream 本地解包
  async function extractLivp(file) {
    if (typeof DecompressionStream === "undefined") throw new Error("当前浏览器不支持解压 Live Photo 包");
    const buffer = await file.arrayBuffer();
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    const decoder = new TextDecoder();
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i -= 1) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("不是有效的 Live Photo 包");
    const count = view.getUint16(eocd + 10, true);
    let offset = view.getUint32(eocd + 16, true);
    const result = { mov: null, heic: null };
    for (let i = 0; i < count; i += 1) {
      if (offset + 46 > bytes.length || view.getUint32(offset, true) !== 0x02014b50) break;
      const method = view.getUint16(offset + 10, true);
      const compSize = view.getUint32(offset + 20, true);
      const nameLen = view.getUint16(offset + 28, true);
      const extraLen = view.getUint16(offset + 30, true);
      const commentLen = view.getUint16(offset + 32, true);
      const localOffset = view.getUint32(offset + 42, true);
      const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLen));
      offset += 46 + nameLen + extraLen + commentLen;
      if (!name || name.endsWith("/")) continue;
      const lower = name.toLowerCase();
      if (!/\.(mov|mp4|heic|heif)$/.test(lower)) continue;
      if (localOffset + 30 > bytes.length || view.getUint32(localOffset, true) !== 0x04034b50) continue;
      const localNameLen = view.getUint16(localOffset + 26, true);
      const localExtraLen = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + localNameLen + localExtraLen;
      if (dataStart + compSize > bytes.length) continue;
      const compressed = bytes.subarray(dataStart, dataStart + compSize);
      let data = null;
      try {
        if (method === 0) data = compressed;
        else if (method === 8 && typeof DecompressionStream !== "undefined") {
          const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
          data = new Uint8Array(await new Response(stream).arrayBuffer());
        }
      } catch (e) { data = null; }
      if (!data) continue;
      const baseName = name.split("/").pop();
      if (/\.(mov|mp4)$/.test(lower)) {
        if (!result.mov) result.mov = new File([data], baseName, { type: lower.endsWith(".mp4") ? "video/mp4" : "video/quicktime" });
      } else if (!result.heic) {
        result.heic = new File([data], baseName, { type: "image/heic" });
      }
    }
    return result;
  }

  function livePhotoBase(name) {
    return String(name || "")
      .replace(/\.[^.]+$/, "")
      .replace(/[_\-\s]*(photo|live|edited|motion)$/i, "")
      .toLowerCase();
  }

  function pickLivePair(files) {
    const list = Array.from(files || []).filter(Boolean);
    if (list.length < 2) return null;
    const heic = list.find((f) => /\.(heic|heif)$/i.test(f.name || ""));
    const mov = list.find((f) => /\.(mov|mp4)$/i.test(f.name || ""));
    if (!heic || !mov) return null;
    if (livePhotoBase(heic.name) !== livePhotoBase(mov.name)) return null;
    return { heic, mov };
  }

  async function loadLivePair(pair) {
    try {
      await useVideo(pair.mov);
      showToast("Live Photo 已按动态视频加载（" + pair.mov.name + "）· 可拖选片段，也可切到 GIF");
    } catch (e) {
      showFileError("Live Photo 的 MOV 无法读取，已尝试加载 HEIC 静态图。");
      await loadFile(pair.heic);
    }
  }

  async function loadFiles(files) {
    const list = Array.from(files || []).filter(Boolean);
    if (!list.length) return;
    const livp = list.find((f) => isLivpFile(f));
    if (livp) { await loadFile(livp); return; }
    const pair = pickLivePair(list);
    if (pair) { await loadLivePair(pair); return; }
    await loadFile(list[0]);
  }

  async function loadFile(file) {
    els.fieldError.hidden = true;
    if (!file) return;
    if (isLivpFile(file)) {
      showToast("正在读取 Live Photo 包…");
      try {
        const pair = await extractLivp(file);
        if (pair.mov) {
          await useVideo(pair.mov);
          showToast("Live Photo 已按动态视频加载（" + pair.mov.name + "）· 可拖选片段导出 MP4 / GIF");
        } else if (pair.heic) {
          await loadFile(pair.heic);
          showToast("Live Photo 包中只找到 HEIC 静帧，已按静态图加载。");
        } else {
          throw new Error("empty livp");
        }
      } catch (err) {
        showFileError("无法读取 Live Photo 包。请确认 .livp 文件完整，或分别放入同名 HEIC 与 MOV。");
      }
      return;
    }

    const head = await readFileHead(file, 128);
    const container = sniffImageContainer(head);
    const nameHeic = /\.(heic|heif)$/i.test(file.name || "");
    const mimeHeic = /^image\/hei[cf]/i.test(file.type || "");
    const knownImageContainer = container === "jpeg" || container === "png" || container === "webp" || container === "gif" || container === "bmp" || container === "avif";
    const isHeif = container === "heif" || ((nameHeic || mimeHeic) && !knownImageContainer);

    if (isHeif) {
      showToast("正在本机解码 HEIC / HEIF…");
      try {
        const decoded = await decodeHeifFile(file);
        await useImage(decoded.img, {
          name: file.name || "photo.heic",
          exif: null,
          bytes: file.size,
          isDemo: false,
          objectUrl: decoded.url
        });
        if (decoded.gifFile) {
          state.gifFile = decoded.gifFile;
          updateExportMeta();
          showToast("多帧 HEIC 已在本机解码 · " + decoded.frameCount + " 帧 · 主图 " + numberFmt.format(decoded.width) + " × " + numberFmt.format(decoded.height) + " · 可导出 GIF 动图");
        } else {
          showToast("HEIC / HEIF 已在本机解码 · " + numberFmt.format(decoded.width) + " × " + numberFmt.format(decoded.height));
        }
      } catch (err) {
        showFileError("HEIC / HEIF 解析失败。请确认文件未损坏，或换一张原图再试。");
      }
      return;
    }

    if (isVideoFile(file)) {
      try {
        await useVideo(file);
        showToast("视频已放入 · 可拖滑块选取片段（默认整段），可导出带音频的 MP4，也可切到 GIF 动图");
      } catch (err) {
        showFileError("无法读取视频。请换一个 MP4 / MOV / WebM 再试。");
      }
      return;
    }

    let sourceFile = file;
    const normalizedMime = IMAGE_CONTAINER_MIME[container];
    if (normalizedMime && normalizedMime !== "image/heic" && file.type !== normalizedMime && (/hei[cf]/i.test(file.type || "") || nameHeic)) {
      try { sourceFile = new File([file], file.name || "photo", { type: normalizedMime }); } catch (e) { sourceFile = file; }
    }
    const declaredImage = file.type ? file.type.startsWith("image/") : false;
    const isImage = !!normalizedMime || declaredImage || /\.(jpe?g|png|webp|avif|gif|bmp|heic|heif)$/i.test(file.name || "");
    if (!isImage) {
      showFileError("这不是图片或视频文件。请选择图片（JPG / PNG / WebP / AVIF / GIF / HEIC）或视频（MP4 / MOV / WebM）。");
      return;
    }

    const url = URL.createObjectURL(sourceFile);
    try {
      const exif = await readExif(sourceFile, container === "jpeg");
      const img = await loadImage(url);
      await useImage(img, {
        name: file.name || "photo",
        exif,
        bytes: file.size,
        isDemo: false,
        objectUrl: url
      });
      if (normalizedMime === "image/gif" || /\.gif$/i.test(file.name || "") || sourceFile.type === "image/gif" || file.type === "image/gif") {
        state.gifFile = sourceFile;
        updateExportMeta();
        window.setTimeout(() => showToast("动图已放入 · 可以出静态成片，也可以出带边框的 GIF"), 500);
      }
    } catch (err) {
      URL.revokeObjectURL(url);
      showFileError("这张图片无法读取。可能是格式不受支持，或文件已损坏。");
    }
  }

  function showFileError(message) {
    els.fieldError.textContent = message;
    els.fieldError.hidden = false;
    showToast(message, true);
  }

  async function loadDemo() {
    try {
      const img = await loadImage(window.BACKFRAME_DEMO_URI);
      if (state.img) return;
      await useImage(img, {
        name: "DSC00103.jpg",
        exif: { model: "示例照片", lens: "", focal: null, aperture: null, shutter: null, iso: null, date: "" },
        bytes: 0,
        isDemo: true,
        objectUrl: ""
      });
    } catch (err) {
      els.emptyState.hidden = false;
      els.canvasHolder.hidden = true;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Device geometry                                                     */
  /* ------------------------------------------------------------------ */

  function getDeviceRect(dev, W, H, s) {
    const topH = H / 2;
    let w;
    let h;
    if (dev.type === "phone") {
      h = topH * 0.57 * (s.deviceSize / 100);
      w = h * dev.aspect;
    } else {
      w = W * dev.baseWidth * (s.deviceSize / 100);
      h = w / dev.bodyAspect;
    }
    return {
      x: (W - w) / 2 + (W * (Number(s.camX) || 0)) / 100,
      y: (H * s.camY) / 100 - h / 2,
      w,
      h
    };
  }

  function photoScreenRect(dev, rect) {
    const s = dev.screen;
    return {
      x: rect.x + rect.w * s.x,
      y: rect.y + rect.h * s.y,
      w: rect.w * s.w,
      h: rect.h * s.h,
      r: rect.w * (s.r || 0.007)
    };
  }

  function cameraScreenRect(dev, rect) {
    const s = dev.screen;
    return {
      x: rect.x + rect.w * s.x,
      y: rect.y + rect.h * s.y,
      w: rect.w * s.w,
      h: rect.h * s.h,
      r: rect.w * (s.r || 0.007)
    };
  }

  function phoneScreenRect(dev, rect) {
    const inset = rect.w * 0.032;
    return {
      x: rect.x + inset,
      y: rect.y + inset * 0.72,
      w: rect.w - inset * 2,
      h: rect.h - inset * 1.44,
      r: rect.w * (dev.screenR || 0.08)
    };
  }

  function getScreenRect(dev, rect) {
    if (dev.kind === "photo") return photoScreenRect(rect);
    if (dev.type === "phone") return phoneScreenRect(dev, rect);
    return cameraScreenRect(dev, rect);
  }

  /* ------------------------------------------------------------------ */
  /* Screen painting                                                    */
  /* ------------------------------------------------------------------ */

  function drawScreenPhoto(ctx, rect, s) {
    const img = previewSource();
    if (!img) return;
    const { x, y, w, h, r } = rect;
    const zoom = Math.max(1, Number(state.cropZoom) / 100);
    const anchor = CROP_ANCHORS[state.cropPos] || CROP_ANCHORS.center;

    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();

    if (s.screenMode === "contain") {
      ctx.filter = "blur(" + Math.max(4, w * 0.055).toFixed(1) + "px) brightness(1.0) saturate(1.0)";
      drawImageCover(ctx, img, x, y, w, h, 1.22);
      ctx.filter = "none";

      const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight) * zoom;
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const px = dw > w ? x - (dw - w) * anchor[0] : x + (w - dw) / 2;
      const py = dh > h ? y - (dh - h) * anchor[1] : y + (h - dh) / 2;
      ctx.filter = "saturate(1.07) contrast(1.03) brightness(0.985)";
      ctx.drawImage(img, px, py, dw, dh);
    } else {
      ctx.filter = "saturate(1.07) contrast(1.03) brightness(0.985)";
      drawImageCoverAnchor(ctx, img, x, y, w, h, zoom, anchor);
    }

    ctx.filter = "none";
    ctx.restore();
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function drawThumbScreen(ctx, rect, dev) {
    const { x, y, w, h, r } = rect;
    const colors = dev.thumb || ["#b9966a", "#1d1813"];
    const rand = makeRandom(hashString(dev.id));

    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();

    const g = ctx.createLinearGradient(x, y, x + w * 0.95, y + h);
    g.addColorStop(0, colors[0]);
    g.addColorStop(0.42, colors[1]);
    g.addColorStop(0.7, "#6d5136");
    g.addColorStop(1, "#0b0a09");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    if (state.img) {
      const zoom = 1.02 + (hashString(dev.id) % 5) * 0.045;
      ctx.filter = "saturate(1.06) contrast(1.03) brightness(0.96)";
      drawImageCover(ctx, state.img, x, y, w, h, zoom);
      ctx.filter = "none";
    } else {
      for (let i = 0; i < 3; i++) {
        const px = x + w * (0.16 + rand() * 0.7);
        const py = y + h * (0.14 + rand() * 0.58);
        const rad = w * (0.22 + rand() * 0.36);
        const glow = ctx.createRadialGradient(px, py, 0, px, py, rad);
        glow.addColorStop(0, rgba(colors[i % 2], i === 1 ? 0.5 : 0.32));
        glow.addColorStop(0.5, rgba(colors[i % 2], 0.1));
        glow.addColorStop(1, rgba(colors[i % 2], 0));
        ctx.fillStyle = glow;
        ctx.fillRect(x, y, w, h);
      }
    }

    const bottom = ctx.createLinearGradient(0, y + h * 0.56, 0, y + h);
    bottom.addColorStop(0, "rgba(0,0,0,0)");
    bottom.addColorStop(1, "rgba(0,0,0,0.5)");
    ctx.fillStyle = bottom;
    ctx.fillRect(x, y + h * 0.56, w, h * 0.44);

    const sheen = ctx.createLinearGradient(x, y, x + w, y + h);
    sheen.addColorStop(0, "rgba(255,255,255,0.16)");
    sheen.addColorStop(0.35, "rgba(255,255,255,0.02)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function drawGlass(ctx, rect) {
    const { x, y, w, h, r } = rect;
    const lw = Math.max(1, w * 0.0034);

    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();

    const sheen = ctx.createLinearGradient(x, y, x + w * 0.82, y + h * 0.92);
    sheen.addColorStop(0, "rgba(255,255,255,0.15)");
    sheen.addColorStop(0.18, "rgba(255,255,255,0.045)");
    sheen.addColorStop(0.48, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(255,255,255,0.012)");
    ctx.fillStyle = sheen;
    ctx.fillRect(x, y, w, h);

    ctx.save();
    ctx.translate(x + w * 0.5, y + h * 0.5);
    ctx.rotate(-0.56);
    const band = ctx.createLinearGradient(0, -h * 0.2, 0, h * 0.2);
    band.addColorStop(0, "rgba(255,255,255,0)");
    band.addColorStop(0.5, "rgba(255,255,255,0.035)");
    band.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = band;
    ctx.fillRect(-w * 0.9, -h * 0.18, w * 1.8, h * 0.36);
    ctx.restore();

    const topSize = h * 0.07;
    let g = ctx.createLinearGradient(0, y, 0, y + topSize);
    g.addColorStop(0, "rgba(0,0,0,0.28)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, topSize);

    const bottomSize = h * 0.055;
    g = ctx.createLinearGradient(0, y + h, 0, y + h - bottomSize);
    g.addColorStop(0, "rgba(0,0,0,0.2)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y + h - bottomSize, w, bottomSize);

    const sideSize = Math.min(w * 0.035, h * 0.04);
    g = ctx.createLinearGradient(x, 0, x + sideSize, 0);
    g.addColorStop(0, "rgba(0,0,0,0.2)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, sideSize, h);

    g = ctx.createLinearGradient(x + w, 0, x + w - sideSize, 0);
    g.addColorStop(0, "rgba(0,0,0,0.2)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x + w - sideSize, y, sideSize, h);

    ctx.strokeStyle = "rgba(0,0,0,0.56)";
    ctx.lineWidth = lw;
    roundRectPath(ctx, x + lw / 2, y + lw / 2, w - lw, h - lw, Math.max(0.5, r - lw / 2));
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = lw;
    roundRectPath(ctx, x + lw * 1.8, y + lw * 1.8, w - lw * 3.6, h - lw * 3.6, Math.max(0.5, r - lw));
    ctx.stroke();

    ctx.restore();
  }

  function drawPhotoBezel(ctx, rect) {
    const lw = Math.max(1, rect.w * 0.003);
    ctx.save();
    ctx.strokeStyle = "rgba(0,0,0,0.9)";
    ctx.lineWidth = lw;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, rect.r);
    ctx.stroke();
    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* Device painting                                                    */
  /* ------------------------------------------------------------------ */

  function drawPhotoDevice(ctx, dev, rect, s, paintScreen) {
    const img = (s && s._img) || photoImages.get(dev.id) || deviceThumbImages.get(dev.id);
    if (!img) return null;
    ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h);
    const scr = photoScreenRect(dev, rect);
    paintScreen(ctx, scr, dev);
    drawPhotoBezel(ctx, scr);
    if (s.glass) drawGlass(ctx, scr);
    return scr;
  }

  function drawGrip(ctx, dev, rect) {
    if (dev.noGrip || dev.gripA === undefined) return;
    const { x, y, w, h } = rect;
    const deep = dev.shape === "dslr" || dev.shape === "rugged";
    const gx = x + w * (deep ? 0.695 : 0.725);
    const gy = y + h * (deep ? 0.18 : 0.24);
    const gw = w * (deep ? 0.285 : 0.25);
    const gh = h * (deep ? 0.76 : 0.64);
    const r = w * 0.035;

    const g = ctx.createLinearGradient(gx, gy, gx + gw, gy + gh);
    g.addColorStop(0, dev.gripA);
    g.addColorStop(0.55, dev.gripB);
    g.addColorStop(1, dev.gripA);
    fillRR(ctx, gx, gy, gw, gh, r, g);
    strokeRR(ctx, gx, gy, gw, gh, r, "rgba(255,255,255,0.075)", Math.max(1, w * 0.0015));

    ctx.save();
    roundRectPath(ctx, gx, gy, gw, gh, r);
    ctx.clip();
    const rand = makeRandom(dev.id.length * 977 + 31);
    ctx.fillStyle = "rgba(255,255,255,0.035)";
    for (let i = 0; i < 120; i++) {
      const px = gx + rand() * gw;
      const py = gy + rand() * gh;
      circle(ctx, px, py, Math.max(0.4, w * 0.0017));
      ctx.fill();
    }
    const rim = ctx.createLinearGradient(gx, 0, gx + gw, 0);
    rim.addColorStop(0, "rgba(255,255,255,0.09)");
    rim.addColorStop(0.3, "rgba(255,255,255,0)");
    rim.addColorStop(1, "rgba(0,0,0,0.2)");
    ctx.fillStyle = rim;
    ctx.fillRect(gx, gy, gw, gh);
    ctx.restore();
  }

  function drawKnurledDial(ctx, cx, cy, r, dev) {
    fillCircle(ctx, cx, cy, r, "#080808");
    strokeCircle(ctx, cx, cy, r, "rgba(255,255,255,0.18)", Math.max(1, r * 0.07));
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * TAU;
      const x1 = cx + Math.cos(a) * r * 0.78;
      const y1 = cy + Math.sin(a) * r * 0.78;
      const x2 = cx + Math.cos(a) * r * 0.98;
      const y2 = cy + Math.sin(a) * r * 0.98;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = Math.max(0.6, r * 0.035);
      ctx.stroke();
    }
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.05, cx, cy, r * 0.66);
    g.addColorStop(0, dev.topA || "#2c2c2e");
    g.addColorStop(1, "#0a0a0b");
    fillCircle(ctx, cx, cy, r * 0.61, g);
    strokeCircle(ctx, cx, cy, r * 0.61, "rgba(0,0,0,0.5)", Math.max(0.8, r * 0.06));
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.37, Math.PI * 1.1, Math.PI * 1.9);
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = Math.max(0.6, r * 0.05);
    ctx.stroke();
  }

  function drawJoystick(ctx, cx, cy, r) {
    fillCircle(ctx, cx, cy, r, "#0b0b0c");
    strokeCircle(ctx, cx, cy, r, "rgba(255,255,255,0.14)", Math.max(0.8, r * 0.1));
    const g = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.3, 0, cx, cy, r * 0.7);
    g.addColorStop(0, "#3b3b3d");
    g.addColorStop(1, "#111112");
    fillCircle(ctx, cx, cy, r * 0.55, g);
    strokeCircle(ctx, cx, cy, r * 0.55, "rgba(0,0,0,0.5)", Math.max(0.7, r * 0.08));
  }

  function drawDPad(ctx, cx, cy, r, labelColor, centerLabel) {
    fillCircle(ctx, cx, cy, r, "#111112");
    strokeCircle(ctx, cx, cy, r, "rgba(255,255,255,0.13)", Math.max(1, r * 0.045));
    const points = [
      [0, -1], [1, 0], [0, 1], [-1, 0]
    ];
    for (const [dx, dy] of points) {
      const bx = cx + dx * r * 0.58;
      const by = cy + dy * r * 0.58;
      fillCircle(ctx, bx, by, r * 0.17, "#252527");
      strokeCircle(ctx, bx, by, r * 0.17, "rgba(255,255,255,0.08)", Math.max(0.6, r * 0.025));
    }
    fillCircle(ctx, cx, cy, r * 0.25, "#1b1b1d");
    strokeCircle(ctx, cx, cy, r * 0.25, "rgba(255,255,255,0.12)", Math.max(0.7, r * 0.035));
    ctx.fillStyle = labelColor;
    ctx.font = "500 " + Math.max(3.5, r * 0.18) + "px " + getComputedStyle(document.body).fontFamily;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(centerLabel || "OK", cx, cy + r * 0.01);
  }

  function drawControlLabel(ctx, text, x, y, color, size, align = "center") {
    if (!text) return;
    ctx.fillStyle = color;
    ctx.font = "600 " + Math.max(3.5, size) + "px " + getComputedStyle(document.body).fontFamily;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  }

  function drawButtonIcon(ctx, label, cx, cy, r, color) {
    const text = (label || "").toUpperCase();
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(0.7, r * 0.16);
    ctx.lineCap = "round";
    if (text.indexOf("PLAY") >= 0) {
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.28, cy - r * 0.42);
      ctx.lineTo(cx + r * 0.42, cy);
      ctx.lineTo(cx - r * 0.28, cy + r * 0.42);
      ctx.closePath();
      ctx.fill();
    } else if (text.indexOf("DISP") >= 0 || text.indexOf("INFO") >= 0) {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + i * r * 0.28);
        ctx.lineTo(cx + r * 0.42, cy + i * r * 0.28);
        ctx.stroke();
      }
    } else if (text.indexOf("TRASH") >= 0) {
      ctx.strokeRect(cx - r * 0.3, cy - r * 0.24, r * 0.6, r * 0.64);
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.42, cy - r * 0.38);
      ctx.lineTo(cx + r * 0.42, cy - r * 0.38);
      ctx.stroke();
    } else if (text.indexOf("C2") >= 0 || text.indexOf("FN") >= 0) {
      ctx.font = "600 " + Math.max(3.5, r * 0.72) + "px " + getComputedStyle(document.body).fontFamily;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text.indexOf("C2") >= 0 ? "C2" : "Fn", cx, cy + r * 0.02);
    }
    ctx.restore();
  }

  function drawCameraControls(ctx, dev, rect, scr) {
    const { x, y, w, h } = rect;
    const cx = x + w * 0.865;
    const ui = DEVICE_UI[dev.id] || {};
    const textColor = dev.darkText ? "rgba(20,18,15,0.6)" : "rgba(240,235,225,0.56)";
    const labelSize = w * 0.0092;
    const minimal = dev.shape === "minimal" || dev.shape === "medium";

    const dialY = y + h * 0.078;
    const dialR = w * 0.048;
    drawKnurledDial(ctx, cx, dialY, dialR, dev);
    drawControlLabel(ctx, ui.dial || "MODE", cx, dialY + dialR * 1.42, textColor, labelSize);

    const joyY = y + h * 0.245;
    const joyR = w * 0.028;
    drawJoystick(ctx, cx, joyY, joyR);
    drawControlLabel(ctx, ui.af || "AF", cx, joyY + joyR * 1.9, textColor, labelSize);

    const padY = y + h * (minimal ? 0.45 : 0.5);
    const padR = w * (minimal ? 0.06 : 0.085);
    if (!minimal) {
      drawDPad(ctx, cx, padY, padR, textColor, ui.center || "OK");
    } else {
      fillCircle(ctx, cx, padY, padR, "#111112");
      strokeCircle(ctx, cx, padY, padR, "rgba(255,255,255,0.12)", Math.max(1, w * 0.0015));
      fillCircle(ctx, cx, padY, w * 0.025, "#29292b");
      drawControlLabel(ctx, ui.center || "SET", cx, padY, textColor, labelSize);
    }

    drawControlLabel(ctx, ui.dpad ? ui.dpad[3] : "WB", cx - padR * 1.35, padY, textColor, labelSize, "right");
    drawControlLabel(ctx, ui.dpad ? ui.dpad[1] : "ISO", cx + padR * 1.35, padY, textColor, labelSize, "left");
    drawControlLabel(ctx, ui.menu || "MENU", cx, padY + padR * 1.35, textColor, labelSize);

    const by1 = y + h * (minimal ? 0.64 : 0.745);
    const by2 = y + h * (minimal ? 0.77 : 0.84);
    const btnR = w * 0.028;
    fillCircle(ctx, cx, by1, btnR, "#0c0c0d");
    strokeCircle(ctx, cx, by1, btnR, "rgba(255,255,255,0.15)", Math.max(0.8, w * 0.0018));
    drawButtonIcon(ctx, ui.btns ? ui.btns[0] : "PLAY", cx, by1, btnR, textColor);

    fillCircle(ctx, cx, by2, btnR, "#0c0c0d");
    strokeCircle(ctx, cx, by2, btnR, "rgba(255,255,255,0.15)", Math.max(0.8, w * 0.0018));
    drawButtonIcon(ctx, ui.btns ? ui.btns[1] : "DISP", cx, by2, btnR, textColor);

    drawControlLabel(ctx, ui.btns ? ui.btns[0] : "PLAY", cx - btnR * 1.55, by1, textColor, labelSize, "right");
    drawControlLabel(ctx, ui.btns ? ui.btns[1] : "DISP", cx - btnR * 1.55, by2, textColor, labelSize, "right");
  }

  function drawCameraTop(ctx, dev, rect) {
    const { x, y, w, h } = rect;
    const shape = dev.shape;

    // hot shoe (the DSLR hump draws its own)
    if (shape !== "dslr") {
      fillRR(ctx, x + w * 0.43, y + h * 0.008, w * 0.17, h * 0.032, w * 0.006, "#09090a");
      strokeRR(ctx, x + w * 0.43, y + h * 0.008, w * 0.17, h * 0.032, w * 0.006, "rgba(255,255,255,0.22)", 1);
      fillRR(ctx, x + w * 0.46, y + h * 0.014, w * 0.11, h * 0.011, w * 0.004, "#232325");
    }

    // mode dial
    fillCircle(ctx, x + w * 0.66, y + h * 0.042, w * 0.034, "#0b0b0c");
    strokeCircle(ctx, x + w * 0.66, y + h * 0.042, w * 0.034, "rgba(255,255,255,0.17)", Math.max(1, w * 0.0014));
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * TAU;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.66 + Math.cos(a) * w * 0.025, y + h * 0.042 + Math.sin(a) * w * 0.025);
      ctx.lineTo(x + w * 0.66 + Math.cos(a) * w * 0.033, y + h * 0.042 + Math.sin(a) * w * 0.033);
      ctx.strokeStyle = "rgba(255,255,255,0.15)";
      ctx.lineWidth = Math.max(0.6, w * 0.0012);
      ctx.stroke();
    }
    fillCircle(ctx, x + w * 0.66, y + h * 0.042, w * 0.021, "#161618");

    // shutter
    fillCircle(ctx, x + w * 0.79, y + h * 0.04, w * 0.026, "#171719");
    strokeCircle(ctx, x + w * 0.79, y + h * 0.04, w * 0.026, "rgba(255,255,255,0.28)", Math.max(1, w * 0.0016));
    fillCircle(ctx, x + w * 0.79, y + h * 0.04, w * 0.017, dev.topA || "#2b2b2d");

    if (shape === "rangefinder" || shape === "retro") {
      fillRR(ctx, x + w * 0.062, y + h * 0.026, w * 0.135, h * 0.045, w * 0.006, "#070708");
      strokeRR(ctx, x + w * 0.062, y + h * 0.026, w * 0.135, h * 0.045, w * 0.006, "rgba(255,255,255,0.26)", Math.max(1, w * 0.0014));
      const glass = ctx.createLinearGradient(x + w * 0.062, y + h * 0.026, x + w * 0.197, y + h * 0.071);
      glass.addColorStop(0, "#1a2530");
      glass.addColorStop(0.5, "#080b0e");
      glass.addColorStop(1, "#202a33");
      fillRR(ctx, x + w * 0.069, y + h * 0.032, w * 0.121, h * 0.032, w * 0.003, glass);

      fillCircle(ctx, x + w * 0.13, y + h * 0.108, w * 0.027, "#080809");
      strokeCircle(ctx, x + w * 0.13, y + h * 0.108, w * 0.027, "rgba(255,255,255,0.24)", Math.max(1, w * 0.0018));
      fillCircle(ctx, x + w * 0.13, y + h * 0.108, w * 0.014, "#171b20");
    }

    if (shape === "rugged") {
      fillCircle(ctx, x + w * 0.12, y + h * 0.052, w * 0.008, "#0a0a0b");
      fillCircle(ctx, x + w * 0.37, y + h * 0.052, w * 0.008, "#0a0a0b");
      fillRR(ctx, x + w * 0.16, y + h * 0.116, w * 0.10, h * 0.008, w * 0.003, "rgba(180,200,225,0.3)");
    }
  }

  function drawLugs(ctx, rect) {
    const { x, y, w, h } = rect;
    const g = ctx.createLinearGradient(0, y + h * 0.11, 0, y + h * 0.18);
    g.addColorStop(0, "#3a3a3c");
    g.addColorStop(0.55, "#111112");
    g.addColorStop(1, "#050506");
    fillRR(ctx, x - w * 0.009, y + h * 0.11, w * 0.024, h * 0.062, w * 0.008, g);
    strokeRR(ctx, x - w * 0.009, y + h * 0.11, w * 0.024, h * 0.062, w * 0.008, "rgba(255,255,255,0.16)", Math.max(0.8, w * 0.001));
    fillRR(ctx, x + w * 0.985, y + h * 0.11, w * 0.024, h * 0.062, w * 0.008, g);
    strokeRR(ctx, x + w * 0.985, y + h * 0.11, w * 0.024, h * 0.062, w * 0.008, "rgba(255,255,255,0.16)", Math.max(0.8, w * 0.001));
    fillCircle(ctx, x - w * 0.001, y + h * 0.141, w * 0.005, "#050506");
    fillCircle(ctx, x + w * 0.993, y + h * 0.141, w * 0.005, "#050506");
  }

  function drawDeviceAccent(ctx, dev, rect) {
    const style = DEVICE_ACCENT[dev.id];
    if (!style) return;
    const color = DEVICE_ACCENT_COLOR[dev.id] || dev.accent;
    const { x, y, w, h } = rect;
    if (style === "line") {
      fillRR(ctx, x + w * 0.708, y + h * 0.29, w * 0.006, h * 0.36, w * 0.003, rgba(color, 0.86));
    } else if (style === "dot") {
      fillCircle(ctx, x + w * 0.082, y + h * 0.074, w * 0.013, color);
      strokeCircle(ctx, x + w * 0.082, y + h * 0.074, w * 0.013, "rgba(0,0,0,0.35)", 1);
    } else if (style === "square") {
      fillRR(ctx, x + w * 0.062, y + h * 0.052, w * 0.025, w * 0.025, w * 0.004, color);
    }
  }

  function drawVectorCamera(ctx, dev, rect, s, paintScreen) {
    const { x, y, w, h } = rect;
    const r = Math.min(w, h) * (SHAPE_CORNER[dev.shape] || 0.035);
    const shape = dev.shape;

    ctx.save();

    // body
    const bodyGrad = ctx.createLinearGradient(x, y, x + w * 0.22, y + h);
    bodyGrad.addColorStop(0, dev.bodyA);
    bodyGrad.addColorStop(0.52, dev.bodyB);
    bodyGrad.addColorStop(1, dev.bodyA);
    fillRR(ctx, x, y, w, h, r, bodyGrad);
    strokeRR(ctx, x, y, w, h, r, "rgba(255,255,255,0.14)", Math.max(1, w * 0.0014));

    // leather / magnesium texture
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();
    ctx.globalAlpha = 0.07;
    ctx.fillStyle = getLeatherPattern(ctx);
    ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 1;
    const bodyLight = ctx.createLinearGradient(x, y, x + w * 0.42, y + h * 0.5);
    bodyLight.addColorStop(0, "rgba(255,255,255,0.07)");
    bodyLight.addColorStop(0.45, "rgba(255,255,255,0)");
    ctx.fillStyle = bodyLight;
    ctx.fillRect(x, y, w, h);
    const bodyShade = ctx.createLinearGradient(0, y + h * 0.7, 0, y + h);
    bodyShade.addColorStop(0, "rgba(0,0,0,0)");
    bodyShade.addColorStop(1, "rgba(0,0,0,0.28)");
    ctx.fillStyle = bodyShade;
    ctx.fillRect(x, y + h * 0.7, w, h * 0.3);
    ctx.restore();

    // fine brushed texture
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();
    const rand = makeRandom(dev.id.length * 181 + 7);
    ctx.strokeStyle = "rgba(255,255,255,0.018)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 24; i++) {
      const py = y + rand() * h;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.02, py);
      ctx.lineTo(x + w * 0.98, py);
      ctx.stroke();
    }
    ctx.restore();

    // DSLR prism hump, deliberately above the body silhouette
    if (shape === "dslr") {
      const hw = w * 0.24;
      const hh = h * 0.09;
      const hx = x + w * 0.37;
      const hy = y - hh * 0.58;
      const hg = ctx.createLinearGradient(0, hy, 0, hy + hh);
      hg.addColorStop(0, dev.topA || dev.bodyA);
      hg.addColorStop(0.6, dev.topB || dev.bodyB);
      hg.addColorStop(1, dev.bodyB);
      fillRR(ctx, hx, hy, hw, hh, r * 0.8, hg);
      strokeRR(ctx, hx, hy, hw, hh, r * 0.8, "rgba(255,255,255,0.16)", Math.max(1, w * 0.0014));
      fillRR(ctx, hx + hw * 0.16, hy + hh * 0.08, hw * 0.68, hh * 0.24, hh * 0.06, "#080809");
      strokeRR(ctx, hx + hw * 0.16, hy + hh * 0.08, hw * 0.68, hh * 0.24, hh * 0.06, "rgba(255,255,255,0.24)", 1);
      fillRR(ctx, hx + hw * 0.26, hy + hh * 0.14, hw * 0.48, hh * 0.1, hh * 0.04, "#262628");
    }

    // top plate
    const plateH = h * (shape === "dslr" ? 0.155 : 0.145);
    ctx.save();
    roundRectPath(ctx, x + 1, y + 1, w - 2, plateH, r * 0.82);
    ctx.clip();
    const topGrad = ctx.createLinearGradient(0, y, 0, y + plateH);
    topGrad.addColorStop(0, dev.topA || dev.bodyA);
    topGrad.addColorStop(0.55, dev.topB || dev.bodyB);
    topGrad.addColorStop(1, dev.topA || dev.bodyA);
    ctx.fillStyle = topGrad;
    ctx.fillRect(x, y, w, plateH);
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    for (let i = 0; i < 10; i++) {
      const py = y + (i / 10) * plateH;
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x + 2, y + plateH + 0.5);
    ctx.lineTo(x + w - 2, y + plateH + 0.5);
    ctx.strokeStyle = "rgba(0,0,0,0.45)";
    ctx.lineWidth = Math.max(1, h * 0.004);
    ctx.stroke();

    // bottom plate
    if (shape === "retro" || shape === "medium") {
      ctx.save();
      roundRectPath(ctx, x + 1, y + h - h * 0.055, w - 2, h * 0.055, r * 0.7);
      ctx.clip();
      const bg = ctx.createLinearGradient(0, y + h - h * 0.055, 0, y + h);
      bg.addColorStop(0, dev.topA || "#2b2b2d");
      bg.addColorStop(1, dev.topB || "#0b0b0c");
      ctx.fillStyle = bg;
      ctx.fillRect(x, y + h - h * 0.055, w, h * 0.055);
      ctx.restore();
    }

    // grip
    drawGrip(ctx, dev, rect);

    // screen bezel
    const scr = cameraScreenRect(dev, rect);
    const pad = w * 0.013;
    fillRR(ctx, scr.x - pad, scr.y - pad, scr.w + pad * 2, scr.h + pad * 2, scr.r + pad * 0.55, "#050505");
    const bezelEdge = ctx.createLinearGradient(0, scr.y - pad, 0, scr.y + scr.h + pad);
    bezelEdge.addColorStop(0, "rgba(120,120,122,0.38)");
    bezelEdge.addColorStop(0.18, "rgba(40,40,42,0.2)");
    bezelEdge.addColorStop(0.72, "rgba(0,0,0,0.2)");
    bezelEdge.addColorStop(1, "rgba(105,105,108,0.24)");
    strokeRR(ctx, scr.x - pad, scr.y - pad, scr.w + pad * 2, scr.h + pad * 2, scr.r + pad * 0.55, bezelEdge, Math.max(1, w * 0.0022));

    paintScreen(ctx, scr, dev);
    strokeRR(ctx, scr.x, scr.y, scr.w, scr.h, scr.r, "rgba(0,0,0,0.72)", Math.max(1, w * 0.0016));

    drawCameraControls(ctx, dev, rect, scr);
    drawCameraTop(ctx, dev, rect);
    drawDeviceAccent(ctx, dev, rect);
    drawLugs(ctx, rect);

    // bottom details: battery door seam, thumb rest, screws
    if (shape === "retro" || shape === "medium") {
      ctx.strokeStyle = "rgba(0,0,0,0.3)";
      ctx.lineWidth = Math.max(1, w * 0.0012);
      ctx.beginPath();
      ctx.moveTo(x + w * 0.06, y + h * 0.885);
      ctx.lineTo(x + w * 0.34, y + h * 0.885);
      ctx.stroke();
      fillCircle(ctx, x + w * 0.08, y + h * 0.91, w * 0.006, "#111112");
      fillCircle(ctx, x + w * 0.32, y + h * 0.91, w * 0.006, "#111112");
    } else {
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = Math.max(1, w * 0.0012);
      ctx.beginPath();
      ctx.moveTo(x + w * 0.055, y + h * 0.925);
      ctx.lineTo(x + w * 0.35, y + h * 0.925);
      ctx.stroke();
      fillRR(ctx, x + w * 0.045, y + h * 0.938, w * 0.035, h * 0.012, w * 0.004, "rgba(0,0,0,0.28)");

      const rest = ctx.createLinearGradient(0, y + h * 0.86, 0, y + h * 0.93);
      rest.addColorStop(0, "rgba(255,255,255,0.055)");
      rest.addColorStop(1, "rgba(0,0,0,0.22)");
      fillRR(ctx, x + w * 0.72, y + h * 0.875, w * 0.18, h * 0.045, w * 0.01, rest);
      strokeRR(ctx, x + w * 0.72, y + h * 0.875, w * 0.18, h * 0.045, w * 0.01, "rgba(255,255,255,0.06)", Math.max(0.8, w * 0.001));
    }

    // brand / model engraving
    const ui = DEVICE_UI[dev.id] || {};
    const brand = ui.logo || DEVICE_BRAND[dev.id];
    const hasBottomPlate = shape === "retro" || shape === "medium";
    const brandY = hasBottomPlate ? 0.872 : 0.9;
    const markY = hasBottomPlate ? 0.922 : 0.95;
    const brandColor = dev.darkText ? "rgba(20,18,15,0.64)" : "rgba(240,235,225,0.58)";
    const markColor = dev.darkText ? "rgba(20,18,15,0.78)" : "rgba(240,235,225,0.72)";
    const sans = getComputedStyle(document.body).fontFamily;
    const brandFont = ui.font === "serif"
      ? '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Songti SC", Georgia, serif'
      : sans;

    fillRR(ctx, x + w * 0.052, y + h * (brandY - 0.018), w * 0.004, h * 0.036, w * 0.002, rgba(ui.accent || dev.accent || "#dfa55f", 0.9));

    if (brand) {
      ctx.fillStyle = brandColor;
      ctx.font = "600 " + Math.max(4.5, w * 0.014) + "px " + brandFont;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(brand, x + w * 0.062, y + h * brandY);
    }
    ctx.fillStyle = markColor;
    ctx.font = "500 " + Math.max(5.5, w * 0.019) + "px " + sans;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(ui.model || dev.mark || "", x + w * 0.062, y + h * markY);

    // edge light
    ctx.beginPath();
    ctx.moveTo(x + w * 0.08, y + 1.2);
    ctx.lineTo(x + w * 0.92, y + 1.2);
    const edge = ctx.createLinearGradient(x, 0, x + w, 0);
    edge.addColorStop(0, "rgba(255,255,255,0)");
    edge.addColorStop(0.25, "rgba(255,255,255,0.25)");
    edge.addColorStop(0.7, "rgba(255,255,255,0.14)");
    edge.addColorStop(1, "rgba(255,255,255,0)");
    ctx.strokeStyle = edge;
    ctx.lineWidth = Math.max(1, w * 0.0015);
    ctx.stroke();

    ctx.restore();

    if (s.glass) drawGlass(ctx, scr);
    return scr;
  }

  function drawPhone(ctx, dev, rect, s, paintScreen) {
    const { x, y, w, h } = rect;
    const r = w * 0.125;
    const scr = phoneScreenRect(dev, rect);

    ctx.save();

    // frame
    const frame = ctx.createLinearGradient(x, y, x + w, y + h);
    frame.addColorStop(0, dev.frameA);
    frame.addColorStop(0.28, dev.frameB);
    frame.addColorStop(0.55, dev.frameA);
    frame.addColorStop(0.8, dev.frameB);
    frame.addColorStop(1, dev.frameA);
    fillRR(ctx, x, y, w, h, r, frame);
    strokeRR(ctx, x, y, w, h, r, "rgba(255,255,255,0.25)", Math.max(1, w * 0.0022));

    // inner black rim
    const inset = w * 0.012;
    fillRR(ctx, x + inset, y + inset, w - inset * 2, h - inset * 2, r * 0.94, "#040404");

    // screen
    paintScreen(ctx, scr, dev);

    // Dynamic Island / punch hole
    if (dev.island === "island") {
      const iw = scr.w * 0.30;
      const ih = scr.w * 0.076;
      const ix = scr.x + (scr.w - iw) / 2;
      const iy = scr.y + scr.h * 0.014;
      fillRR(ctx, ix, iy, iw, ih, ih / 2, "#010101");
      fillCircle(ctx, ix + iw * 0.83, iy + ih / 2, ih * 0.18, "#0b0d10");
      strokeCircle(ctx, ix + iw * 0.83, iy + ih / 2, ih * 0.18, "rgba(100,150,210,0.16)", Math.max(0.7, ih * 0.04));
    } else {
      const pr = scr.w * 0.028;
      fillCircle(ctx, scr.x + scr.w / 2, scr.y + scr.h * 0.028, pr, "#020202");
      strokeCircle(ctx, scr.x + scr.w / 2, scr.y + scr.h * 0.028, pr, "rgba(255,255,255,0.08)", Math.max(0.7, w * 0.002));
      fillCircle(ctx, scr.x + scr.w / 2 - pr * 0.18, scr.y + scr.h * 0.028 - pr * 0.18, pr * 0.28, "#141a24");
    }

    // speaker slit
    fillRR(ctx, x + w * 0.42, y + inset * 0.42, w * 0.16, Math.max(1, inset * 0.28), inset * 0.14, "rgba(0,0,0,0.45)");

    // side buttons
    const btn = dev.button;
    fillRR(ctx, x - w * 0.004, y + h * 0.22, w * 0.009, h * 0.065, w * 0.004, btn);
    fillRR(ctx, x - w * 0.004, y + h * 0.30, w * 0.009, h * 0.045, w * 0.004, btn);
    fillRR(ctx, x + w - w * 0.005, y + h * 0.25, w * 0.009, h * 0.075, w * 0.004, btn);

    // screen border
    strokeRR(ctx, scr.x, scr.y, scr.w, scr.h, scr.r, "rgba(0,0,0,0.55)", Math.max(1, w * 0.003));

    // frame highlight
    ctx.beginPath();
    ctx.moveTo(x + w * 0.22, y + w * 0.006);
    ctx.lineTo(x + w * 0.78, y + w * 0.006);
    ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.lineWidth = Math.max(0.8, w * 0.0022);
    ctx.stroke();

    ctx.restore();

    if (s.glass) drawGlass(ctx, scr);
    return scr;
  }

  function drawDevice(ctx, dev, rect, s, paintScreen) {
    if (dev.kind === "photo") return drawPhotoDevice(ctx, dev, rect, s, paintScreen);
    if (dev.type === "phone") return drawPhone(ctx, dev, rect, s, paintScreen);
    return drawVectorCamera(ctx, dev, rect, s, paintScreen);
  }

  /* ------------------------------------------------------------------ */
  /* Scene composition                                                  */
  /* ------------------------------------------------------------------ */

  const BG_COLORS = {
    ivory: "#e9dfcf",
    sand: "#cbb79a",
    clay: "#9a6a50",
    sage: "#7d8775",
    stone: "#6f6a62",
    slate: "#5b6a70"
  };

  const TEMPLATE_LABELS = {
    blur: "虚化照片",
    custom: "自定义颜色",
    ivory: "米白",
    sand: "沙色",
    clay: "陶土",
    sage: "鼠尾草",
    stone: "暖灰",
    slate: "雾蓝"
  };

  function drawTopBackground(ctx, W, topH, s) {
    if (s.template === "blur") {
      drawBlurBackground(ctx, W, topH, s);
      drawVignette(ctx, W, topH, s);
      return;
    }
    const color = s.template === "custom" ? (s.customBgColor || "#41574b") : (BG_COLORS[s.template] || BG_COLORS.ivory);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, W, topH);
    drawVignette(ctx, W, topH, s);
  }

  function drawVignette(ctx, W, topH, s) {
    const v = s.vignette / 100;
    if (v <= 0.001) return;
    const cx = W / 2;
    const cy = topH * 0.48;
    const inner = Math.min(W, topH) * 0.18;
    const outer = Math.hypot(W, topH) * 0.66;
    const g = ctx.createRadialGradient(cx, cy, inner, cx, cy, outer);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(0.55, "rgba(0,0,0," + (0.08 * v).toFixed(3) + ")");
    g.addColorStop(1, "rgba(0,0,0," + (0.84 * v).toFixed(3) + ")");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, topH);
  }

  let canvasFilterSupportCache = null;
  const FORCE_BLUR_FALLBACK = /[?&]nofilter=1(?:&|$)/.test(location.search);

  // Safari on macOS supports the property but can ignore CanvasRenderingContext2D.filter.
  // Probe actual pixels instead of only checking for the property.
  function canvasFilterSupported() {
    if (FORCE_BLUR_FALLBACK) return false;
    if (canvasFilterSupportCache !== null) return canvasFilterSupportCache;
    try {
      const c = document.createElement("canvas");
      c.width = 8;
      c.height = 8;
      const x = c.getContext("2d");
      x.fillStyle = "#ffffff";
      x.fillRect(0, 0, 8, 8);
      x.filter = "blur(3px)";
      x.fillStyle = "#ff0000";
      x.fillRect(2, 2, 4, 4);
      x.filter = "none";
      const d = x.getImageData(0, 0, 1, 1).data;
      canvasFilterSupportCache = d[0] > 2 && d[1] < 250;
    } catch (e) {
      canvasFilterSupportCache = false;
    }
    return canvasFilterSupportCache;
  }

  function boxBlurPass(src, dst, w, h, radius, horizontal) {
    const r = Math.max(1, Math.round(radius));
    const diameter = r * 2 + 1;
    const maxX = w - 1;
    const maxY = h - 1;
    if (horizontal) {
      for (let y = 0; y < h; y++) {
        const row = y * w;
        for (let ch = 0; ch < 4; ch++) {
          let sum = 0;
          for (let i = -r; i <= r; i++) sum += src[((row + Math.max(0, Math.min(maxX, i))) << 2) + ch];
          for (let x = 0; x < w; x++) {
            dst[((row + x) << 2) + ch] = sum / diameter;
            const addX = Math.min(maxX, x + r + 1);
            const subX = Math.max(0, x - r);
            sum += src[((row + addX) << 2) + ch] - src[((row + subX) << 2) + ch];
          }
        }
      }
    } else {
      for (let x = 0; x < w; x++) {
        for (let ch = 0; ch < 4; ch++) {
          let sum = 0;
          for (let i = -r; i <= r; i++) sum += src[((Math.max(0, Math.min(maxY, i)) * w + x) << 2) + ch];
          for (let y = 0; y < h; y++) {
            dst[((y * w + x) << 2) + ch] = sum / diameter;
            const addY = Math.min(maxY, y + r + 1);
            const subY = Math.max(0, y - r);
            sum += src[((addY * w + x) << 2) + ch] - src[((subY * w + x) << 2) + ch];
          }
        }
      }
    }
  }

  function stackBlurPixels(data, w, h, radius) {
    if (!(radius > 0.5) || w < 2 || h < 2) return;
    let src = data;
    let dst = new Uint8ClampedArray(data.length);
    for (let pass = 0; pass < 3; pass++) {
      boxBlurPass(src, dst, w, h, radius, true);
      const t = src; src = dst; dst = t;
      boxBlurPass(src, dst, w, h, radius, false);
      const t2 = src; src = dst; dst = t2;
    }
    if (src !== data) data.set(src);
  }

  function applyBackgroundColorAdjust(data, brightness, saturation, contrast) {
    for (let i = 0; i < data.length; i += 4) {
      let r = data[i] * brightness;
      let g = data[i + 1] * brightness;
      let b = data[i + 2] * brightness;
      const gray = r * 0.2126 + g * 0.7152 + b * 0.0722;
      r = gray + (r - gray) * saturation;
      g = gray + (g - gray) * saturation;
      b = gray + (b - gray) * saturation;
      data[i] = Math.max(0, Math.min(255, (r - 128) * contrast + 128));
      data[i + 1] = Math.max(0, Math.min(255, (g - 128) * contrast + 128));
      data[i + 2] = Math.max(0, Math.min(255, (b - 128) * contrast + 128));
    }
  }

  function drawBlurBackground(ctx, W, topH, s) {
    const targetW = Math.min(1400, Math.max(560, W * 0.62));
    const scale = targetW / W;
    const targetH = Math.max(1, Math.round(topH * scale));

    if (scratchCanvas.width !== targetW || scratchCanvas.height !== targetH) {
      scratchCanvas.width = targetW;
      scratchCanvas.height = targetH;
      scratchCtx = scratchCanvas.getContext("2d");
    } else {
      scratchCtx.clearRect(0, 0, targetW, targetH);
    }

    const blurPx = W * (s.blur / 100) * 0.09 * scale;
    const nativeFilter = canvasFilterSupported();
    scratchCtx.save();
    scratchCtx.imageSmoothingEnabled = true;
    scratchCtx.imageSmoothingQuality = "high";
    if (nativeFilter) {
      scratchCtx.filter =
        "blur(" + blurPx.toFixed(2) + "px) " +
        "brightness(" + (s.bgBright / 100).toFixed(3) + ") " +
        "saturate(1.1) contrast(1.03)";
    } else {
      scratchCtx.filter = "none";
    }
    const zoom = s.bgZoom / 100;
    const src = previewSource();
    const cover = Math.max(targetW / src.naturalWidth, targetH / src.naturalHeight) * zoom;
    const dw = src.naturalWidth * cover;
    const dh = src.naturalHeight * cover;
    scratchCtx.drawImage(src, (targetW - dw) / 2, (targetH - dh) / 2, dw, dh);
    scratchCtx.restore();

    if (!nativeFilter) {
      try {
        const imageData = scratchCtx.getImageData(0, 0, targetW, targetH);
        stackBlurPixels(imageData.data, targetW, targetH, blurPx);
        applyBackgroundColorAdjust(imageData.data, s.bgBright / 100, 1.1, 1.03);
        scratchCtx.putImageData(imageData, 0, 0);
      } catch (e) {}
    }

    ctx.drawImage(scratchCanvas, 0, 0, W, topH);

    const v = s.vignette / 100;
    if (v > 0.001) {
      const cx = W / 2;
      const cy = topH * 0.48;
      const inner = Math.min(W, topH) * 0.18;
      const outer = Math.hypot(W, topH) * 0.66;
      const g = ctx.createRadialGradient(cx, cy, inner, cx, cy, outer);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(0.55, "rgba(0,0,0," + (0.08 * v).toFixed(3) + ")");
      g.addColorStop(1, "rgba(0,0,0," + (0.84 * v).toFixed(3) + ")");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, topH);
    }
  }

  function sceneCover(ctx, img, x, y, w, h) {
    const cover = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * cover;
    const dh = img.naturalHeight * cover;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function sceneExifLines(ctx, info, x, y, maxW, color, size) {
    ctx.fillStyle = color;
    ctx.font = "500 " + Math.max(8, size) + "px 'Helvetica Neue', 'PingFang SC', sans-serif";
    ctx.fillText(info.camera, x, y, maxW);
    ctx.fillStyle = color;
    ctx.globalAlpha *= 0.68;
    ctx.font = "400 " + Math.max(7, size * 0.7) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText(info.settings, x, y + size * 1.75, maxW);
    if (info.lens) ctx.fillText(info.lens, x, y + size * 3.1, maxW);
    ctx.globalAlpha /= 0.68;
  }

  function drawWabiBackground(ctx, W, H, key, dark) {
    const img = wabiImages.get(key);
    if (img) {
      const cover = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const dw = img.naturalWidth * cover;
      const dh = img.naturalHeight * cover;
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
    } else {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#34261a");
      g.addColorStop(0.6, "#1a130d");
      g.addColorStop(1, "#0a0806");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    const shade = ctx.createLinearGradient(0, 0, 0, H);
    shade.addColorStop(0, "rgba(11, 9, 6, " + (dark * 0.55).toFixed(2) + ")");
    shade.addColorStop(0.55, "rgba(11, 9, 6, " + (dark * 0.2).toFixed(2) + ")");
    shade.addColorStop(1, "rgba(11, 9, 6, " + dark.toFixed(2) + ")");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, W, H);
    const light = ctx.createRadialGradient(W * 0.72, H * 0.08, 0, W * 0.72, H * 0.08, W * 0.6);
    light.addColorStop(0, "rgba(240, 189, 125, 0.12)");
    light.addColorStop(1, "rgba(240, 189, 125, 0)");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W, H);
  }

  function drawGenImage(ctx, key, x, y, w, h, mode = "contain", alpha = 1) {
    const img = wabiGenImages.get(key);
    if (!img) return false;
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (mode === "cover") {
      const cover = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * cover;
      const dh = img.naturalHeight * cover;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    }
    ctx.restore();
    return true;
  }

  function drawWabiStill(ctx, W, H, options = {}) {
    const hasPlaster = drawGenImage(ctx, "plaster", 0, 0, W, H, "cover", 0.94);
    if (!hasPlaster) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#cbb89b");
      g.addColorStop(0.62, "#9b8162");
      g.addColorStop(1, "#55412f");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    const light = ctx.createLinearGradient(0, 0, W, H);
    light.addColorStop(0, "rgba(255, 239, 208, 0.22)");
    light.addColorStop(0.6, "rgba(255, 239, 208, 0.02)");
    light.addColorStop(1, "rgba(25, 17, 10, 0.36)");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W, H);

    if (options.linen !== false) {
      drawGenImage(ctx, "linen", 0, H * 0.56, W, H * 0.44, "cover", 0.96);
    }
    if (options.table !== false) {
      drawGenImage(ctx, "table", W * 0.01, H * 0.56, W * 0.98, H * 0.42, "cover", 1);
    }
    if (options.lamp) drawGenImage(ctx, "lamp", W * 0.795, H * 0.10, W * 0.19, H * 0.44, "contain", 0.98);
    if (options.vase) drawGenImage(ctx, "vase", W * 0.795, H * 0.54, W * 0.18, H * 0.38, "contain", 0.94);
    if (options.tray) drawGenImage(ctx, "tray", W * 0.785, H * 0.84, W * 0.20, H * 0.14, "contain", 0.9);

    const shade = ctx.createLinearGradient(0, 0, 0, H);
    shade.addColorStop(0, "rgba(12, 9, 6, 0.06)");
    shade.addColorStop(0.72, "rgba(12, 9, 6, 0.02)");
    shade.addColorStop(1, "rgba(12, 9, 6, 0.38)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, W, H);
  }

  function drawDeskScene(ctx, W, H, s) {
    drawWabiStill(ctx, W, H, { lamp: true, vase: false, tray: false, table: true });

    const info = getExifInfo();
    const cw = W * 0.190;
    const ch = H * 0.50;
    const cx = W * 0.012;
    const cy = H * 0.10;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = W * 0.025;
    ctx.shadowOffsetY = H * 0.025;
    fillRR(ctx, cx, cy, cw, ch, W * 0.006, "#ecdfc9");
    ctx.restore();

    const photoH = ch * 0.36;
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx + cw * 0.06, cy + ch * 0.055, cw * 0.88, photoH);
    ctx.clip();
    sceneCover(ctx, state.img, cx + cw * 0.06, cy + ch * 0.055, cw * 0.88, photoH);
    ctx.fillStyle = "rgba(24, 17, 11, 0.18)";
    ctx.fillRect(cx + cw * 0.06, cy + ch * 0.055, cw * 0.88, photoH);
    ctx.restore();
    ctx.strokeStyle = "rgba(80, 58, 39, 0.28)";
    ctx.lineWidth = Math.max(1, W * 0.0008);
    ctx.strokeRect(cx + cw * 0.06, cy + ch * 0.055, cw * 0.88, photoH);

    ctx.fillStyle = "#3a2c20";
    ctx.font = "500 " + Math.max(8, W * 0.008) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("FRAME 01 / " + (info.demo ? "SAMPLE" : "EXIF"), cx + cw * 0.06, cy + ch * 0.08 + photoH);

    const dayMatch = /^\d{4}\.\d{2}\.(\d{2})/.exec(info.date || "");
    const day = dayMatch ? dayMatch[1] : "—";
    ctx.fillStyle = "#231a12";
    ctx.font = "400 " + Math.max(30, W * 0.052) + "px 'Iowan Old Style', Baskerville, Georgia, serif";
    ctx.fillText(day, cx + cw * 0.06, cy + ch * 0.68);
    ctx.fillStyle = "#6f5a44";
    ctx.font = "500 " + Math.max(7, W * 0.008) + "px 'Helvetica Neue', 'PingFang SC', sans-serif";
    ctx.fillText(info.date.replace(/\./g, " / "), cx + cw * 0.06, cy + ch * 0.73);
    ctx.textAlign = "left";
    sceneExifLines(ctx, info, cx + cw * 0.06, cy + ch * 0.82, cw * 0.88, "#4b3a2b", W * 0.0085);

    // lens cap and coffee ring
    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.strokeStyle = "rgba(198, 160, 112, 0.28)";
    ctx.lineWidth = Math.max(2, W * 0.004);
    ctx.beginPath();
    ctx.arc(W * 0.86, H * 0.82, W * 0.055, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(W * 0.86, H * 0.82, W * 0.046, 0.2, TAU - 0.35);
    ctx.stroke();
    ctx.restore();
    fillCircle(ctx, W * 0.86, H * 0.82, W * 0.014, "rgba(41, 31, 22, 0.8)");
  }

  function drawLightboxScene(ctx, W, H, s) {
    drawWabiBackground(ctx, W, H, "room", 0.88);

    const glow = ctx.createRadialGradient(W * 0.5, H * 0.46, 0, W * 0.5, H * 0.46, W * 0.55);
    glow.addColorStop(0, "rgba(223, 165, 95, 0.3)");
    glow.addColorStop(0.6, "rgba(223, 165, 95, 0.06)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    fillRR(ctx, W * 0.2, H * 0.1, W * 0.6, H * 0.72, W * 0.012, "rgba(255, 238, 211, 0.035)");
    ctx.strokeStyle = "rgba(240, 189, 125, 0.18)";
    ctx.lineWidth = Math.max(1, W * 0.0007);
    ctx.strokeRect(W * 0.2, H * 0.1, W * 0.6, H * 0.72);

    ctx.save();
    ctx.translate(W * 0.02, H * 0.035);
    ctx.rotate(-0.06);
    const fw = W * 0.28;
    const fh = H * 0.15;
    ctx.fillStyle = "#0c0a08";
    ctx.fillRect(0, 0, fw, fh);
    ctx.fillStyle = "rgba(240, 189, 125, 0.45)";
    for (let i = 0; i < 5; i += 1) {
      const x = fw * (0.06 + i * 0.19);
      for (let j = 0; j < 2; j += 1) {
        ctx.fillRect(x, fh * (j ? 0.86 : 0.03), fw * 0.055, fh * 0.1);
      }
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(fw * 0.04, fh * 0.16, fw * 0.92, fh * 0.68);
    ctx.clip();
    sceneCover(ctx, state.img, fw * 0.04, fh * 0.16, fw * 0.92, fh * 0.68);
    ctx.restore();
    ctx.strokeStyle = "rgba(255, 226, 186, 0.2)";
    ctx.strokeRect(fw * 0.04, fh * 0.16, fw * 0.92, fh * 0.68);
    ctx.fillStyle = "rgba(240, 189, 125, 0.8)";
    ctx.font = "400 " + Math.max(7, W * 0.007) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("35MM / FRAME 01", fw * 0.04, fh * 0.99);
    ctx.restore();

    const info = getExifInfo();
    const cw = W * 0.190;
    const ch = H * 0.21;
    const cx = W * 0.790;
    const cy = H * 0.34;
    fillRR(ctx, cx, cy, cw, ch, W * 0.006, "rgba(18, 14, 10, 0.88)");
    ctx.strokeStyle = "rgba(223, 165, 95, 0.28)";
    ctx.lineWidth = Math.max(1, W * 0.0008);
    ctx.strokeRect(cx, cy, cw, ch);
    ctx.fillStyle = "rgba(240, 189, 125, 0.86)";
    ctx.font = "400 " + Math.max(7, W * 0.0075) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("EXIF / " + info.date, cx + cw * 0.08, cy + ch * 0.18);
    sceneExifLines(ctx, info, cx + cw * 0.08, cy + ch * 0.38, cw * 0.84, "rgba(242, 233, 220, 0.9)", W * 0.0095);
  }

  function drawMagazineScene(ctx, W, H, s) {
    drawWabiBackground(ctx, W, H, "desk", 0.58);

    const info = getExifInfo();
    const mw = W * 0.21;
    const mh = H * 0.62;
    const mx = W * 0.012;
    const my = H * 0.12;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = W * 0.04;
    ctx.shadowOffsetY = H * 0.02;
    fillRR(ctx, mx, my, mw, mh, W * 0.004, "#ece0ca");
    ctx.restore();
    ctx.strokeStyle = "rgba(80, 60, 40, 0.28)";
    ctx.lineWidth = Math.max(1, W * 0.0007);
    ctx.beginPath();
    ctx.moveTo(mx + mw * 0.92, my);
    ctx.lineTo(mx + mw * 0.92, my + mh);
    ctx.stroke();

    const ix = mx + mw * 0.08;
    const iy = my + mh * 0.07;
    const iw = mw * 0.84;
    const ih = mh * 0.48;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ix, iy, iw, ih);
    ctx.clip();
    sceneCover(ctx, state.img, ix, iy, iw, ih);
    ctx.restore();
    ctx.strokeStyle = "rgba(60, 44, 30, 0.35)";
    ctx.strokeRect(ix, iy, iw, ih);

    ctx.fillStyle = "#2b2118";
    ctx.font = "400 " + Math.max(20, W * 0.032) + "px 'Iowan Old Style', Baskerville, Georgia, serif";
    ctx.fillText("FRAME", ix, iy + ih + H * 0.075);
    ctx.fillStyle = "#8d7354";
    ctx.font = "400 " + Math.max(7, W * 0.008) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("ISSUE 01 / " + info.date, ix, iy + ih + H * 0.105, mw * 0.84);
    sceneExifLines(ctx, info, ix, iy + ih + H * 0.135, mw * 0.84, "#4a3828", W * 0.008);

    const ew = W * 0.190;
    const eh = H * 0.27;
    const ex = W * 0.790;
    const ey = H * 0.28;
    fillRR(ctx, ex, ey, ew, eh, W * 0.004, "rgba(20, 16, 11, 0.84)");
    ctx.strokeStyle = "rgba(223, 165, 95, 0.28)";
    ctx.strokeRect(ex, ey, ew, eh);
    ctx.fillStyle = "rgba(240, 189, 125, 0.86)";
    ctx.font = "400 " + Math.max(7, W * 0.0075) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("EXIF", ex + ew * 0.08, ey + eh * 0.18);
    sceneExifLines(ctx, info, ex + ew * 0.08, ey + eh * 0.36, ew * 0.84, "rgba(242, 233, 220, 0.9)", W * 0.0085);
    ctx.fillStyle = "rgba(242, 233, 220, 0.5)";
    ctx.font = "400 " + Math.max(7, W * 0.007) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("FRAME 01", ex + ew * 0.08, ey + eh * 0.9);
  }

  function drawWindowScene(ctx, W, H, s) {
    drawWabiBackground(ctx, W, H, "room", 0.48);

    const beam = ctx.createLinearGradient(W * 0.55, 0, W * 0.18, H);
    beam.addColorStop(0, "rgba(255, 238, 207, 0.34)");
    beam.addColorStop(0.55, "rgba(255, 238, 207, 0.1)");
    beam.addColorStop(1, "rgba(255, 238, 207, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(W * 0.56, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, H * 0.72);
    ctx.lineTo(W * 0.24, H);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.2;
    for (let i = 0; i < 3; i += 1) {
      ctx.fillStyle = "rgba(46, 36, 27, 0.8)";
      ctx.save();
      ctx.translate(W * (0.78 + i * 0.06), 0);
      ctx.rotate(0.1);
      ctx.fillRect(0, -H * 0.1, W * 0.012, H * 1.3);
      ctx.restore();
    }
    ctx.restore();

    const info = getExifInfo();
    const px = W * 0.012;
    const py = H * 0.12;
    const pw = W * 0.190;
    const ph = H * 0.28;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = W * 0.014;
    ctx.shadowOffsetY = H * 0.014;
    ctx.fillStyle = "#f2e6d2";
    ctx.fillRect(px, py, pw, ph);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.rect(px + pw * 0.06, py + ph * 0.07, pw * 0.88, ph * 0.7);
    ctx.clip();
    sceneCover(ctx, state.img, px + pw * 0.06, py + ph * 0.07, pw * 0.88, ph * 0.7);
    ctx.restore();
    ctx.fillStyle = "#5d4b38";
    ctx.font = "400 " + Math.max(7, W * 0.007) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("FRAME 01 / " + info.date, px + pw * 0.06, py + ph * 0.9);
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#d8c7ab";
    ctx.fillRect(px + pw * 0.38, py - ph * 0.035, pw * 0.22, ph * 0.07);
    ctx.restore();

    const cw = W * 0.190;
    const ch = H * 0.20;
    const cx = W * 0.790;
    const cy = H * 0.62;
    fillRR(ctx, cx, cy, cw, ch, W * 0.005, "rgba(35, 28, 21, 0.82)");
    ctx.fillStyle = "rgba(242, 233, 218, 0.92)";
    ctx.font = "400 " + Math.max(7, W * 0.007) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("EXIF", cx + cw * 0.08, cy + ch * 0.18);
    sceneExifLines(ctx, info, cx + cw * 0.08, cy + ch * 0.4, cw * 0.84, "rgba(242, 233, 218, 0.86)", W * 0.0085);
  }

  function drawStudioScene(ctx, W, H, s) {
    drawWabiStill(ctx, W, H, { lamp: true, vase: true, tray: true, table: true });

    const info = getExifInfo();
    const cw = W * 0.190;
    const ch = H * 0.18;
    const cx = W * 0.028;
    const cy = H * 0.70;
    ctx.fillStyle = "rgba(34, 25, 17, 0.72)";
    ctx.fillRect(cx, cy, cw, ch);
    sceneExifLines(ctx, info, cx + cw * 0.07, cy + ch * 0.27, cw * 0.86, "rgba(245, 235, 218, 0.9)", W * 0.0085);
    ctx.fillStyle = "rgba(245, 235, 218, 0.55)";
    ctx.font = "400 " + Math.max(7, W * 0.007) + "px 'SFMono-Regular', Consolas, monospace";
    ctx.fillText("STUDIO / 01", cx + cw * 0.07, cy + ch * 0.88);
  }

  function drawDeviceHalo(ctx, W, topH, rect) {
    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h * 0.48;
    const r = Math.max(rect.w * 0.82, rect.h * 0.82);
    const g = ctx.createRadialGradient(cx, cy, rect.w * 0.28, cx, cy, r);
    g.addColorStop(0, "rgba(8, 6, 4, 0.32)");
    g.addColorStop(0.58, "rgba(8, 6, 4, 0.16)");
    g.addColorStop(1, "rgba(8, 6, 4, 0)");
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, topH);
    ctx.clip();
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, topH);
    ctx.restore();
  }

  function drawDeviceShadow(ctx, W, topH, rect, dev) {
    if (dev.noShadow) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, topH);
    ctx.clip();

    const isPhone = dev.type === "phone";
    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h * 0.9;
    const rx = rect.w * (isPhone ? 0.58 : 0.46);
    const ry = rect.h * (isPhone ? 0.08 : 0.19);
    const blur = Math.max(4, rect.w * (isPhone ? 0.05 : 0.032));

    ctx.filter = "blur(" + blur.toFixed(1) + "px)";
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
    g.addColorStop(0, "rgba(0,0,0,0.58)");
    g.addColorStop(0.5, "rgba(0,0,0,0.28)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    ctx.fill();

    ctx.filter = "blur(" + Math.max(2, rect.w * 0.007).toFixed(1) + "px)";
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.beginPath();
    ctx.ellipse(cx, rect.y + rect.h * 0.965, rect.w * 0.34, rect.h * 0.035, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawBottomPhoto(ctx, W, topH, bottomH) {
    const img = previewSource();
    if (!img || bottomH <= 0) return;
    const zoom = Math.max(1, Number(state.cropZoom) / 100);
    const cover = Math.max(W / img.naturalWidth, bottomH / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * cover;
    const dh = img.naturalHeight * cover;
    const anchor = CROP_ANCHORS[state.cropPos] || CROP_ANCHORS.center;
    const x = -(dw - W) * anchor[0];
    const y = topH - (dh - bottomH) * anchor[1];

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, topH, W, bottomH);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, x, y, dw, dh);
    ctx.restore();
  }

  function isPortraitPhoto() {
    return !!(state.img && state.img.naturalHeight > state.img.naturalWidth * 1.02);
  }

  const FILM_META = {
    instaxMini: {
      label: "拍立得 Mini", short: "Mini", desc: "Instax Mini 相纸 · 白边",
      aspect: 54 / 86,
      photo: { x: 4 / 54, y: 4 / 86, w: 46 / 54, h: 62 / 86 },
      thumb: [120, 191]
    },
    instaxWide: {
      label: "拍立得 Wide", short: "Wide", desc: "Instax Wide 相纸 · 宽幅",
      aspect: 86 / 108,
      photo: { x: 12 / 86, y: 4.5 / 108, w: 62 / 86, h: 99 / 108 },
      thumb: [160, 201]
    }
  };

  // 机型卡片版式（借鉴 Qing-Frame-Shadow）：固定画幅，不受「画面比例」下拉影响
  const CARD_LAYOUT_ASPECT = { stack: 4 / 5, stackAside: 4 / 5, side: 4 / 3 };

  const LAYOUT_META = {
    split: { label: "分栏原版", desc: "相机 + 照片左右分栏" },
    splitRot: { label: "分栏旋转", desc: "相机顺时针 90°" },
    blurFull: { label: "模糊全屏", desc: "模糊背景 + 清晰屏幕" },
    cutout: { label: "单机抠图", desc: "透明底 · 照片/动图/视频" },
    instaxMini: { label: "拍立得 Mini", desc: "Instax Mini 白边相纸" },
    instaxWide: { label: "拍立得 Wide", desc: "Instax Wide 宽幅相纸" },
    stack: { label: "上下拼", desc: "机身上半 · 整张照片在下" },
    stackAside: { label: "左机右文", desc: "机身在左 · 参数文案在右" },
    side: { label: "左右拼", desc: "机身卡片左 · 完整照片右" }
  };

  function availableLayouts() {
    if (!state.img) return [{ id: "split" }];
    const base = isPortraitPhoto()
      ? [{ id: "split" }, { id: "splitRot" }, { id: "blurFull" }, { id: "stack" }, { id: "stackAside" }, { id: "side" }, { id: "cutout" }]
      : [{ id: "split" }, { id: "blurFull" }, { id: "stack" }, { id: "stackAside" }, { id: "side" }, { id: "cutout" }];
    return base.concat([{ id: "instaxMini" }, { id: "instaxWide" }]);
  }

  function filmForLayout(layoutId) {
    return FILM_META[layoutId] || null;
  }

  function effectiveLayout() {
    const ids = availableLayouts().map((item) => item.id);
    return ids.includes(state.settings.layout) ? state.settings.layout : "split";
  }

  // Draw a camera rotated 90° clockwise, then paint the photo upright inside
  // its rotated screen. Returns the screen rectangle in page coordinates.
  function drawRotatedDevice(ctx, dev, s, cx, cy, pageHeight) {
    const aspect = dev.type === "phone" ? (dev.aspect || dev.bodyAspect || 1) : (dev.bodyAspect || 1);
    const localRect = { x: -pageHeight / 2, y: -pageHeight / aspect / 2, w: pageHeight, h: pageHeight / aspect };
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 2);
    drawDevice(ctx, dev, localRect, s, () => {});
    ctx.restore();

    // 手机没有 screen 定义，按其机身内边距换算出屏幕比例
    let sc = dev.screen;
    if (dev.type === "phone") {
      const sr = phoneScreenRect(dev, localRect);
      sc = {
        x: (sr.x - localRect.x) / localRect.w,
        y: (sr.y - localRect.y) / localRect.h,
        w: sr.w / localRect.w,
        h: sr.h / localRect.h
      };
    }
    const lx = localRect.x + sc.x * localRect.w;
    const ly = localRect.y + sc.y * localRect.h;
    const lw = sc.w * localRect.w;
    const lh = sc.h * localRect.h;
    return {
      x: cx - ly - lh,
      y: cy + lx,
      w: lh,
      h: lw,
      r: Math.min(lh, lw) * 0.02
    };
  }

  function drawFullBackground(ctx, W, H, s) {
    if (s.template === "blur") {
      drawBlurBackground(ctx, W, H, s);
      drawVignette(ctx, W, H, s);
    } else {
      ctx.fillStyle = s.template === "custom" ? (s.customBgColor || "#41574b") : (BG_COLORS[s.template] || BG_COLORS.ivory);
      ctx.fillRect(0, 0, W, H);
      drawVignette(ctx, W, H, s);
    }
  }

  function drawPortraitBlurComposite(ctx, W, H, s, withText = true) {
    const img = previewSource();
    if (!img) return;
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    drawFullBackground(ctx, W, H, s);

    const dev = currentDevice();
    const aspect = dev.bodyAspect || 1;
    let pageH = H * 0.62 * (Number(s.verticalScale) / 100) * (Number(s.deviceSize) / 100);
    pageH = Math.min(pageH, W * 0.88 * aspect);
    const sideOffset = s.verticalSide === "right" ? W * 0.08 : 0;
    const cx = W / 2 + sideOffset + W * ((Number(s.verticalX) + Number(s.camX || 0)) / 100);
    const cy = H * 0.36 + H * ((Number(s.verticalY) + (Number(s.camY || 24.7) - 24.7)) / 100);
    const screenRect = drawRotatedDevice(ctx, dev, s, cx, cy, pageH);
    drawScreenPhoto(ctx, screenRect, s);
    drawPhotoBezel(ctx, screenRect);
    if (s.glass) drawGlass(ctx, screenRect);

    if (withText) drawTextOverlays(ctx, W, H, s);
  }

  function drawLandscapeBlurComposite(ctx, W, H, s, withText = true) {
    const img = previewSource();
    if (!img) return;
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    drawFullBackground(ctx, W, H, s);

    const dev = currentDevice();
    let width = W * 0.46 * (Number(s.deviceSize) / 100);
    let height = width / (dev.bodyAspect || 1);
    const maxH = H * 0.62;
    if (height > maxH) {
      height = maxH;
      width = height * (dev.bodyAspect || 1);
    }
    const rect = {
      x: (W - width) / 2 + W * ((Number(s.camX) || 0) / 100),
      y: H * 0.32 - height / 2 + H * ((Number(s.camY || 24.7) - 24.7) / 100),
      w: width,
      h: height
    };
    drawDevice(ctx, dev, rect, s, (c, r) => drawScreenPhoto(c, r, s));

    if (withText) drawTextOverlays(ctx, W, H, s);
  }

  function drawCheckerboard(ctx, W, H, cell = 12) {
    const size = Math.max(4, Math.round(cell));
    ctx.save();
    ctx.fillStyle = "#191919";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#262626";
    for (let y = 0; y < H; y += size) {
      for (let x = 0; x < W; x += size) {
        if (((x / size) + (y / size)) % 2 === 0) ctx.fillRect(x, y, size, size);
      }
    }
    ctx.restore();
  }

  // 单机抠图：只画一台设备（含屏幕画面），背景透明；静态导出透明 PNG，动图导出透明 GIF，视频导出透明 WebM
  const CUTOUT_VIDEO_BG = {
    transparent: { label: "透明底", color: null },
    black: { label: "纯黑底", color: "#000000" },
    white: { label: "纯白底", color: "#ffffff" },
    green: { label: "绿幕底", color: "#00b140" }
  };

  function drawCutoutComposite(ctx, W, H, s) {
    const img = previewSource();
    if (!img) return;
    const dev = currentDevice();
    // 手机保持竖机身；相机在竖屏模板里转 90°，横屏保持原生横机身
    const rotate = dev.type !== "phone" && isPortraitPhoto();

    ctx.clearRect(0, 0, W, H);
    // 抠图视频选择纯色底导出 MP4 时，仅在导出阶段填充背景；预览 / PNG / GIF 仍保持透明
    if (state.videoBgFill) {
      ctx.fillStyle = state.videoBgFill;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    if (rotate) {
      const rect = drawRotatedDevice(ctx, dev, s, W / 2, H / 2, H);
      drawScreenPhoto(ctx, rect, s);
      drawPhotoBezel(ctx, rect);
      if (s.glass) drawGlass(ctx, rect);
      return;
    }
    drawDevice(ctx, dev, { x: 0, y: 0, w: W, h: H }, s, (c, r) => drawScreenPhoto(c, r, s));
  }

  /* ------------------------------------------------------------------ */
  /* 机型卡片版式：上下拼 / 左机右文 / 左右拼                              */
  /* （借鉴 Qing-Frame-Shadow 的机型卡片 v2：文案行绑定 EXIF、品牌色）       */
  /* ------------------------------------------------------------------ */

  const CARD_ROW_KEYS = ["brand", "model", "lens", "spec", "date"];
  const CARD_ROW_SIZE = { brand: 0.047, model: 0.031, lens: 0.019, spec: 0.019, date: 0.018 };
  const CARD_ROW_GAP = { brand: 0.022, model: 0.030, lens: 0.019, spec: 0.019, date: 0 };
  const SIDE_UPRIGHT_BRANDS = ["DJI", "Insta360", "GoPro"];

  const CARD_BRAND_INK = [
    [/CANON|佳能/i, "#FF5A4E"], [/NIKON|尼康/i, "#FFD84A"], [/SONY|索尼/i, "#FF9B42"],
    [/FUJI|富士/i, "#5EE08A"], [/PANASONIC|LUMIX|松下/i, "#58A6FF"],
    [/OM SYSTEM|OLYMPUS|奥林巴斯/i, "#4CC9F0"], [/HASSELBLAD|哈苏/i, "#D6DEE8"],
    [/LEICA|徕卡/i, "#FF4136"], [/INSTA360|影石/i, "#FFB020"], [/GOPRO/i, "#38BDF8"],
    [/DJI|大疆/i, "#7DD3FC"], [/XIAOMI|小米/i, "#FF8A2A"], [/APPLE|苹果/i, "#E5E7EB"],
    [/RICOH|理光/i, "#A7F3D0"], [/PENTAX/i, "#C4B5FD"], [/SIGMA|适马/i, "#93C5FD"]
  ];

  function cardBrandInk(name) {
    const t = String(name || "");
    for (const pair of CARD_BRAND_INK) if (pair[0].test(t)) return pair[1];
    return "#EFEADF";
  }

  // 文案行的取值：品牌 / 型号来自当前机型，镜头 / 参数 / 日期来自 EXIF（含自定义 EXIF）
  function cardRowValues() {
    const dev = currentDevice();
    const brand = deviceBrandInfo(dev);
    const info = getExifInfo();
    return {
      brand: String(brand.word || brand.brand || ""),
      model: String(brand.model || ""),
      lens: String(info.lens || ""),
      spec: (info.settingsParts || []).join(" · "),
      date: info.dateShort && info.dateShort !== "—" ? info.dateShort : ""
    };
  }

  function cardRowList() {
    const rows = state.settings.cardRows || {};
    const vals = cardRowValues();
    return CARD_ROW_KEYS.filter((k) => rows[k] !== false && vals[k]).map((k) => ({ key: k, text: vals[k] }));
  }

  function cardRowFont(key, W, scale = 1) {
    const size = (W * (CARD_ROW_SIZE[key] || 0.019) * scale).toFixed(1);
    if (key === "brand") return "600 " + size + "px 'Times New Roman', Times, Georgia, 'Songti SC', serif";
    if (key === "model") return "500 " + size + "px Consolas, 'SF Mono', 'Cascadia Mono', Menlo, monospace";
    return "400 " + size + "px 'Helvetica Neue', 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif";
  }

  function cardRowsHeight(W, rows, scale = 1) {
    let h = 0;
    rows.forEach((r, i) => {
      h += W * (CARD_ROW_SIZE[r.key] || 0.019) * scale;
      if (i < rows.length - 1) h += W * (CARD_ROW_GAP[r.key] || 0) * scale;
    });
    return h;
  }

  function drawCardRows(ctx, cx, topY, W, rows, scale = 1, maxW = W * 0.4) {
    const dev = deviceBrandInfo(currentDevice());
    const colors = {
      brand: cardBrandInk(dev.brand), model: "#FFFFFF", lens: "#DCD6C8",
      spec: "#F5F1E8", date: "#CFC9BC"
    };
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    let y = topY;
    for (const r of rows) {
      const size = W * (CARD_ROW_SIZE[r.key] || 0.019) * scale;
      ctx.font = cardRowFont(r.key, W, scale);
      ctx.fillStyle = colors[r.key] || "#F5F1E8";
      ctx.fillText(r.text, cx, y + size * 0.82, maxW);
      y += size + W * (CARD_ROW_GAP[r.key] || 0) * scale;
    }
    ctx.restore();
    return y - topY;
  }

  // 把设备按比例塞进一个盒子（居中），deviceSize / camX / camY 继续有效
  function fitDeviceInBox(dev, box, s, fillW = 0.9, fillH = 0.9) {
    const aspect = dev.type === "phone" ? (dev.aspect || 0.46) : (dev.bodyAspect || 1);
    let w = box.w * fillW;
    let h = w / aspect;
    if (h > box.h * fillH) {
      h = box.h * fillH;
      w = h * aspect;
    }
    const k = Math.max(0.35, Number(s.deviceSize || 100) / 100);
    w *= k;
    h *= k;
    const cx = box.x + box.w / 2 + (box.w * (Number(s.camX) || 0)) / 100;
    const cy = box.y + box.h / 2 + (box.h * ((Number(s.camY) || 24.7) - 24.7)) / 100;
    return { x: cx - w / 2, y: cy - h / 2, w, h };
  }

  function drawContainPhoto(ctx, img, x, y, w, h) {
    if (!img) return;
    const zoom = Math.max(1, Number(state.cropZoom) / 100);
    const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const anchor = CROP_ANCHORS[state.cropPos] || CROP_ANCHORS.center;
    const px = dw > w ? x - (dw - w) * anchor[0] : x + (w - dw) / 2;
    const py = dh > h ? y - (dh - h) * anchor[1] : y + (h - dh) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, px, py, dw, dh);
    ctx.restore();
  }

  // 上下拼：上半 = 虚化照片 + 暗罩 + 机身（照片进屏幕）；下半 = 整张照片
  function drawStackComposite(ctx, W, H, s, withText = true) {
    const img = previewSource();
    if (!img) return;
    const dev = currentDevice();
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    const topH = Math.round(H * 0.5);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, topH);
    ctx.clip();
    drawBlurBackground(ctx, W, topH, s);
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.30)";
    ctx.fillRect(0, 0, W, topH);

    const padX = W * 0.05;
    const padY = topH * 0.06;
    const box = { x: padX, y: padY, w: W - padX * 2, h: topH - padY * 2 };
    const rect = fitDeviceInBox(dev, box, s, 0.72, 0.92);
    drawDeviceShadow(ctx, W, topH, rect, dev);
    drawDevice(ctx, dev, rect, s, (c, r) => drawScreenPhoto(c, r, s));

    drawBottomPhoto(ctx, W, topH, H - topH);
    if (withText) drawTextOverlays(ctx, W, H, s);
  }

  // 上下拼 · 左机右文：上半左侧机身、右侧「品牌 / 型号 / 镜头 / 参数 / 日期」文案列；
  // 文案行与 EXIF 绑定、可逐行开关，品牌行自动上品牌色。
  function drawStackAsideComposite(ctx, W, H, s, withText = true) {
    const img = previewSource();
    if (!img) return;
    const dev = currentDevice();
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    const topH = Math.round(H * 0.5);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, topH);
    ctx.clip();
    drawBlurBackground(ctx, W, topH, s);
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.36)";
    ctx.fillRect(0, 0, W, topH);

    const box = { x: W * 0.05, y: topH * 0.09, w: W * 0.44, h: topH * 0.82 };
    const rect = fitDeviceInBox(dev, box, s, 1, 1);
    drawDeviceShadow(ctx, W, topH, rect, dev);
    drawDevice(ctx, dev, rect, s, (c, r) => drawScreenPhoto(c, r, s));

    const rows = cardRowList();
    if (rows.length) {
      const blockH = cardRowsHeight(W, rows, 1);
      const cx = W * 0.745;
      const topY = topH / 2 - blockH / 2;
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = Math.max(1, W * 0.0016);
      ctx.beginPath();
      ctx.moveTo(W * 0.545, topY - W * 0.014);
      ctx.lineTo(W * 0.545, topY + blockH + W * 0.014);
      ctx.stroke();
      ctx.restore();
      drawCardRows(ctx, cx, topY, W, rows, 1, W * 0.40);
    }

    drawBottomPhoto(ctx, W, topH, H - topH);
    if (withText) drawTextOverlays(ctx, W, H, s);
  }

  // 左半卡片上的机身：逆时针放倒 90°，屏幕里的照片正立（运动相机/手机保持正立）
  function drawSideDeviceRotated(ctx, dev, box, s) {
    const cx = box.x + box.w / 2;
    const cy = box.y + box.h / 2;
    const lw = box.h;
    const lh = box.w;
    const localRect = { x: -lw / 2, y: -lh / 2, w: lw, h: lh };
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 2);
    drawDevice(ctx, dev, localRect, s, () => {});
    ctx.restore();

    let sc = dev.screen;
    if (dev.type === "phone") {
      const sr = phoneScreenRect(dev, localRect);
      sc = {
        x: (sr.x - localRect.x) / localRect.w,
        y: (sr.y - localRect.y) / localRect.h,
        w: sr.w / localRect.w,
        h: sr.h / localRect.h
      };
    }
    const lx = localRect.x + sc.x * localRect.w;
    const ly = localRect.y + sc.y * localRect.h;
    const scrW = sc.w * localRect.w; // 本地宽（旋转 −90° 后成为页面高度）
    const scrH = sc.h * localRect.h; // 本地高（旋转 −90° 后成为页面宽度）
    // rotate(-90°)：页面 x = cx + ly，页面 y = cy − lx；宽高互换
    const rect = {
      x: cx + ly,
      y: cy - lx - scrW,
      w: scrH,
      h: scrW,
      r: Math.min(scrW, scrH) * 0.02
    };
    drawScreenPhoto(ctx, rect, s);
    drawPhotoBezel(ctx, rect);
    if (s.glass) drawGlass(ctx, rect);
    return rect;
  }

  // 左右拼：4:3 画布；左半 = 虚化照片 + 暗罩 + 机身卡片 + 文案；右半 = 整张照片（完整、不裁切）
  function drawSideComposite(ctx, W, H, s, withText = true) {
    const img = previewSource();
    if (!img) return;
    const dev = currentDevice();
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    const half = Math.round(W / 2);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, half, H);
    ctx.clip();
    drawBlurBackground(ctx, half, H, s);
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.26)";
    ctx.fillRect(0, 0, half, H);

    ctx.save();
    ctx.beginPath();
    ctx.rect(half, 0, W - half, H);
    ctx.clip();
    ctx.translate(half, 0);
    drawBlurBackground(ctx, W - half, H, s);
    ctx.restore();
    drawContainPhoto(ctx, img, half, 0, W - half, H);

    const rows = cardRowList();
    const upright = dev.type === "phone" || SIDE_UPRIGHT_BRANDS.indexOf(deviceBrand(dev.name)) >= 0;
    const bodyAspect = dev.type === "phone" ? (dev.aspect || 0.46) : (dev.bodyAspect || 1);
    const boxAspect = upright ? bodyAspect : 1 / bodyAspect;
    const maxW = W * 0.44;
    const maxH = H * 0.52;
    let iw = maxW;
    let ih = iw / boxAspect;
    if (ih > maxH) {
      ih = maxH;
      iw = ih * boxAspect;
    }
    const k = Math.max(0.35, Number(s.deviceSize || 100) / 100);
    iw *= k;
    ih *= k;

    const textH = rows.length ? cardRowsHeight(W, rows, 0.9) + W * 0.030 : 0;
    const blockH = ih + textH;
    const top = Math.max(H * 0.03, (H - blockH) / 2);
    const cx = half / 2;
    const ix = cx - iw / 2;

    if (upright) {
      drawDevice(ctx, dev, { x: ix, y: top, w: iw, h: ih }, s, (c, r) => drawScreenPhoto(c, r, s));
    } else {
      drawSideDeviceRotated(ctx, dev, { x: ix, y: top, w: iw, h: ih }, s);
    }

    if (rows.length) {
      const ty = top + ih + W * 0.030;
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.34)";
      ctx.lineWidth = Math.max(1, W * 0.0014);
      ctx.beginPath();
      ctx.moveTo(cx - W * 0.12, ty - W * 0.016);
      ctx.lineTo(cx + W * 0.12, ty - W * 0.016);
      ctx.stroke();
      ctx.restore();
      drawCardRows(ctx, cx, ty, W, rows, 0.9, W * 0.42);
    }

    if (withText) drawTextOverlays(ctx, W, H, s);
  }

  function drawVerticalPhoto(ctx, img, x, y, w, h) {
    if (!img) return;
    img = img || previewSource();
    const zoom = Math.max(1, Number(state.cropZoom) / 100);
    const cover = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * cover;
    const dh = img.naturalHeight * cover;
    const anchor = CROP_ANCHORS[state.cropPos] || CROP_ANCHORS.center;
    const px = x - (dw - w) * anchor[0];
    const py = y - (dh - h) * anchor[1];
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, px, py, dw, dh);
    ctx.restore();
  }

  function drawVerticalComposite(ctx, W, H, s, withText = true, rotated = false) {
    const img = previewSource();
    if (!img) return;
    const dev = currentDevice();
    const half = Math.floor(W / 2);

    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    ctx.fillStyle = s.template === "custom" ? (s.customBgColor || "#41574b") : (BG_COLORS[s.template] || "#41574b");
    ctx.fillRect(0, 0, W, H);

    const cameraLeft = s.verticalSide !== "right";
    const photoX = cameraLeft ? half : 0;
    const cameraX = cameraLeft ? 0 : half;

    ctx.save();
    ctx.beginPath();
    ctx.rect(cameraX, 0, half, H);
    ctx.clip();
    ctx.translate(cameraX, 0);
    if (s.template === "blur") {
      drawBlurBackground(ctx, half, H, s);
    } else {
      ctx.fillStyle = s.template === "custom" ? (s.customBgColor || "#41574b") : (BG_COLORS[s.template] || "#41574b");
      ctx.fillRect(0, 0, half, H);
    }
    drawVignette(ctx, half, H, s);
    ctx.restore();

    drawVerticalPhoto(ctx, img, photoX, 0, half, H);

    const targetW = half * 0.74 * (Number(s.verticalScale) / 100) * (Number(s.deviceSize) / 100);
    let cw = targetW;
    let ch = cw / (dev.bodyAspect || 1);
    if (ch > H * 0.60) {
      ch = H * 0.60;
      cw = ch * (dev.bodyAspect || 1);
    }
    const cameraCx = cameraX + (half - cw) / 2 + half * ((Number(s.verticalX) + Number(s.camX || 0)) / 100);
    const cameraCy = H * 0.34 - ch / 2 + H * ((Number(s.verticalY) + (Number(s.camY || 24.7) - 24.7)) / 100);

    if (rotated) {
      const aspect = dev.bodyAspect || 1;
      let pageH = Math.min(H * 0.60, half * 0.92 * aspect) * (Number(s.verticalScale) / 100) * (Number(s.deviceSize) / 100);
      const screenRect = drawRotatedDevice(ctx, dev, s, cameraX + half / 2 + half * ((Number(s.verticalX) + Number(s.camX || 0)) / 100), H * 0.34 + H * ((Number(s.verticalY) + (Number(s.camY || 24.7) - 24.7)) / 100), pageH);
      drawScreenPhoto(ctx, screenRect, s);
      drawPhotoBezel(ctx, screenRect);
      if (s.glass) drawGlass(ctx, screenRect);
    } else {
      const rect = { x: cameraCx, y: cameraCy, w: cw, h: ch };
      drawDevice(ctx, dev, rect, s, (c, r) => drawScreenPhoto(c, r, s));
    }

    if (withText) drawTextOverlays(ctx, W, H, s);

  }

  /* ------------------------------------------------------------------ */
  /* 画框水印：照片外留白 + 底栏信息                                        */
  /* ------------------------------------------------------------------ */

  const FRAME_STYLES = {
    mat: { pad: 0.062, bar: 0 },
    fujiMat: { pad: 0.05, bar: 0.076 },
    fujiCard: { pad: 0.034, bar: 0.2 },
    fujiBar: { pad: 0.032, bar: 0.092 },
    leicaBar: { pad: 0.024, bar: 0.075 }
  };

  const FRAME_TONES = {
    white: { bg: "#ffffff", ink: "#141210", sub: "rgba(20,18,16,.55)", line: "rgba(20,18,16,.32)", hair: "rgba(20,18,16,.12)", shadow: "rgba(20,14,6,.18)", red: "#e60012" },
    cream: { bg: "#f5efe3", ink: "#191611", sub: "rgba(25,22,17,.54)", line: "rgba(25,22,17,.3)", hair: "rgba(25,22,17,.12)", shadow: "rgba(48,34,16,.2)", red: "#c8102e" },
    black: { bg: "#0d0c0b", ink: "#f3ede1", sub: "rgba(243,237,225,.56)", line: "rgba(243,237,225,.4)", hair: "rgba(243,237,225,.16)", shadow: "rgba(0,0,0,.55)", red: "#e60012" }
  };

  function isFrameStyle(key) {
    return !!FRAME_STYLES[key || state.settings.wmStyle];
  }

  function framePadScale() {
    return Math.max(0.6, Math.min(1.8, Number(state.settings.framePad || 100) / 100));
  }

  function frameMetrics(W, H) {
    const spec = FRAME_STYLES[state.settings.wmStyle];
    if (!spec) return null;
    if (effectiveLayout() === "cutout") return null;
    const pad = spec.pad * framePadScale();
    const innerW = W / (1 + pad * 2);
    const px = innerW * pad;
    const bar = innerW * spec.bar;
    const innerH = H - px * 2 - bar;
    if (innerW < 24 || innerH < 24) return null;
    return { key: state.settings.wmStyle, spec, innerW, innerH, pad: px, bar, x: px, y: px };
  }

  let frameScratch = null;
  function frameScratchFor(w, h) {
    if (!frameScratch) frameScratch = document.createElement("canvas");
    if (frameScratch.width !== w || frameScratch.height !== h) {
      frameScratch.width = w;
      frameScratch.height = h;
    }
    return frameScratch;
  }

  /* ── 胶片颗粒（借鉴 Qing-Frame-Shadow）：固定盐 LCG 噪声砖 + overlay 混合 ──
   * 颗粒砖由固定种子生成，同一尺寸永远得到同一张噪声图，预览不会逐帧闪烁，
   * 且预览与导出「每张画布几颗颗粒」一致。砖按尺寸缓存最近 8 块。 */
  const GRAIN_TILE_CACHE = new Map();
  const GRAIN_TILE_MAX = 8;
  const GRAIN_SALT = 20240816;
  function grainTile(size) {
    const hit = GRAIN_TILE_CACHE.get(size);
    if (hit) return hit;
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const g = c.getContext("2d");
    const img = g.createImageData(size, size);
    const d = img.data;
    let seed = ((Math.imul(size, 2654435761) ^ GRAIN_SALT) >>> 0) || 1;
    for (let i = 0; i < d.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const v = 58 + ((seed >>> 16) & 255) * (140 / 255); // 58..198，均值约 128
      d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    GRAIN_TILE_CACHE.set(size, c);
    if (GRAIN_TILE_CACHE.size > GRAIN_TILE_MAX) {
      const oldest = GRAIN_TILE_CACHE.keys().next().value;
      GRAIN_TILE_CACHE.delete(oldest);
    }
    return c;
  }
  function applyFilmGrain(ctx, W, H, s) {
    const amt = Math.max(0, Math.min(1, (Number(s && s.grain) || 0) / 100));
    if (amt <= 0) return;
    const size = Math.max(96, Math.min(1408, Math.round(Math.min(W, H) / 3.2)));
    const tile = grainTile(size);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = Math.pow(amt, 1.5);
    const pat = ctx.createPattern(tile, "repeat");
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  function drawComposite(ctx, W, H, s, withText = true) {
    const geo = frameMetrics(W, H);
    if (!geo) {
      drawCompositeInner(ctx, W, H, s, withText);
      applyFilmGrain(ctx, W, H, s);
      return;
    }
    const scratch = frameScratchFor(Math.max(1, Math.round(geo.innerW)), Math.max(1, Math.round(geo.innerH)));
    const sctx = scratch.getContext("2d");
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.clearRect(0, 0, scratch.width, scratch.height);
    drawCompositeInner(sctx, scratch.width, scratch.height, s, withText);
    paintFrame(ctx, W, H, geo, scratch);
    applyFilmGrain(ctx, W, H, s);
  }

  function paintFrame(ctx, W, H, geo, scratch) {
    const tone = FRAME_TONES[state.settings.frameTone] || FRAME_TONES.white;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = tone.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.shadowColor = tone.shadow;
    ctx.shadowBlur = Math.max(3, geo.innerW * 0.018);
    ctx.shadowOffsetY = Math.max(2, geo.innerW * 0.004);
    ctx.drawImage(scratch, geo.x, geo.y, geo.innerW, geo.innerH);
    ctx.restore();

    ctx.strokeStyle = tone.hair;
    ctx.lineWidth = Math.max(1, W * 0.0008);
    ctx.strokeRect(geo.x, geo.y, geo.innerW, geo.innerH);

    drawFrameInfo(ctx, W, H, geo, tone);
    ctx.restore();
  }

  function frameMeta() {
    const dev = deviceBrandInfo(currentDevice());
    const info = getExifInfo();
    const e = state.exif || {};
    const brandWord = String(dev.word || dev.brand || "").toUpperCase();
    const model = String(dev.model || info.model || "").toUpperCase();
    const num = (v) => (v ? String(Math.round(v * 10) / 10) : "");
    const exifMake = String((state.exif && state.exif.make) || "").toLowerCase().split(/[\s\/]+/)[0];
    const brandKey = String(dev.brand || "").toLowerCase().split(/[\s\/]+/)[0];
    const lensOk = !exifMake || !brandKey || exifMake.indexOf(brandKey) >= 0 || brandKey.indexOf(exifMake) >= 0;
    return {
      dev,
      info,
      brand: String(dev.brand || ""),
      brandWord,
      model,
      lens: lensOk ? String(info.lens || "").toUpperCase() : "",
      specs: (info.settingsParts || []).slice(0, 4),
      shutter: e.shutter ? (e.shutter >= 1 ? String(Math.round(e.shutter * 10) / 10) : "1/" + Math.round(1 / e.shutter)) : "",
      iso: e.iso ? String(e.iso) : "",
      focal: num(e.focal),
      aperture: num(e.aperture),
      author: String(state.settings.frameAuthor || "").trim(),
      date: info.dateShort && info.dateShort !== "—" ? info.dateShort : ""
    };
  }

  /* 品牌字标：I 中带一个红块（富士样式），其它品牌只画字 */
  function drawBrandWordmark(ctx, word, cx, baseline, tracking, size, color, accent) {
    const font = "800 " + size.toFixed(1) + "px 'Arial Narrow','Helvetica Neue',Arial,sans-serif";
    ctx.save();
    ctx.font = font;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    const total = measureTracked(ctx, word, tracking);
    let cursor = cx - total / 2;
    const addAccent = !!accent;
    for (const ch of Array.from(word)) {
      ctx.fillStyle = color;
      ctx.fillText(ch, cursor, baseline);
      const w = ctx.measureText(ch).width;
      if (addAccent && ch === "I") {
        const nw = Math.max(1, w * 0.62);
        const nh = size * 0.36;
        ctx.fillStyle = accent;
        ctx.fillRect(cursor + w / 2 - nw / 2, baseline - size * 0.52, nw, nh);
      }
      cursor += w + tracking;
    }
    ctx.restore();
  }

  function drawFrameInfo(ctx, W, H, geo, tone) {
    if (!geo.bar || geo.key === "mat") return;
    const m = frameMeta();
    const top = geo.y + geo.innerH;
    const cx = W / 2;
    const padX = geo.x + geo.innerW * 0.012;
    ctx.save();
    ctx.textBaseline = "alphabetic";
    ctx.strokeStyle = tone.hair;
    ctx.lineWidth = Math.max(1, W * 0.0007);
    ctx.beginPath();
    ctx.moveTo(geo.x, top + 0.5);
    ctx.lineTo(geo.x + geo.innerW, top + 0.5);
    ctx.stroke();

    if (geo.key === "fujiMat") {
      const size = geo.innerW * 0.031;
      drawBrandWordmark(
        ctx,
        m.brandWord || "FUJIFILM",
        cx,
        top + geo.bar * 0.63,
        size * 0.15,
        size,
        tone.ink,
        m.brand.toLowerCase().indexOf("fuji") >= 0 ? tone.red : ""
      );
      ctx.restore();
      return;
    }

    if (geo.key === "fujiCard") {
      const modelSize = geo.innerW * 0.029;
      const brandSize = geo.innerW * 0.033;
      const cells = [
        { v: m.shutter, l: "S" },
        { v: m.iso, l: "ISO" },
        { v: m.focal, l: "mm" },
        { v: m.aperture, l: "F" }
      ].filter((c) => c.v);
      const line1 = top + geo.bar * (cells.length ? 0.26 : 0.6);
      const modelFont = "500 " + modelSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
      const brandFont = "800 " + brandSize.toFixed(1) + "px 'Arial Narrow','Helvetica Neue',Arial,sans-serif";
      ctx.font = modelFont;
      const modelW = measureTracked(ctx, m.model, modelSize * 0.08);
      ctx.font = brandFont;
      const brandW = measureTracked(ctx, m.brandWord || "FUJIFILM", brandSize * 0.06);
      const gap = brandSize * 0.9;
      const startX = cx - (modelW + gap * 2 + 1 + brandW) / 2;
      ctx.fillStyle = tone.ink;
      ctx.font = modelFont;
      fillTrackedText(ctx, m.model, startX, line1, modelSize * 0.08);
      ctx.strokeStyle = tone.line;
      ctx.lineWidth = Math.max(1, geo.innerW * 0.0012);
      const divX = startX + modelW + gap;
      ctx.beginPath();
      ctx.moveTo(divX, line1 - brandSize * 0.74);
      ctx.lineTo(divX, line1 + brandSize * 0.1);
      ctx.stroke();
      drawBrandWordmark(
        ctx,
        m.brandWord || "FUJIFILM",
        divX + gap + brandW / 2,
        line1,
        brandSize * 0.06,
        brandSize,
        tone.ink,
        m.brand.toLowerCase().indexOf("fuji") >= 0 ? tone.red : ""
      );

      if (cells.length) {
        const boxW = geo.innerW * 0.079;
        const boxH = boxW * 0.6;
        const gapX = geo.innerW * 0.048;
        const totalW = cells.length * boxW + (cells.length - 1) * gapX;
        let bx = cx - totalW / 2;
        const by = top + geo.bar * 0.46;
        const valSize = boxW * 0.36;
        const labSize = boxW * 0.3;
        cells.forEach((cell) => {
          fillRR(ctx, bx, by, boxW, boxH, Math.min(6, boxH * 0.16), "rgba(0,0,0,0)");
          strokeRR(ctx, bx, by, boxW, boxH, Math.min(6, boxH * 0.16), tone.line, Math.max(1, geo.innerW * 0.0009));
          ctx.fillStyle = tone.ink;
          ctx.font = "400 " + valSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(cell.v, bx + boxW / 2, by + boxH * 0.66);
          ctx.fillStyle = tone.sub;
          ctx.font = "400 " + labSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
          ctx.fillText(cell.l, bx + boxW / 2, by + boxH + labSize * 1.55);
          ctx.textAlign = "left";
          bx += boxW + gapX;
        });
      }
      ctx.restore();
      return;
    }

    if (geo.key === "fujiBar") {
      const base = top + geo.bar * 0.58;
      const brandSize = geo.innerW * 0.021;
      const modelSize = geo.innerW * 0.016;
      ctx.font = "800 " + brandSize.toFixed(1) + "px 'Arial Narrow','Helvetica Neue',Arial,sans-serif";
      ctx.fillStyle = tone.ink;
      const brandW = measureTracked(ctx, m.brandWord || "FUJIFILM", brandSize * 0.05);
      fillTrackedText(ctx, m.brandWord || "FUJIFILM", padX, base, brandSize * 0.05);
      const divX = padX + brandW + brandSize * 0.62;
      ctx.strokeStyle = tone.line;
      ctx.lineWidth = Math.max(1, geo.innerW * 0.0012);
      ctx.beginPath();
      ctx.moveTo(divX, base - brandSize * 0.78);
      ctx.lineTo(divX, base + brandSize * 0.14);
      ctx.stroke();
      ctx.fillStyle = tone.sub;
      ctx.font = "400 " + modelSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
      fillTrackedText(ctx, m.model, divX + brandSize * 0.62, base, modelSize * 0.14);
      if (m.author) {
        ctx.fillStyle = tone.sub;
        ctx.font = "400 " + (geo.innerW * 0.015).toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
        ctx.textAlign = "right";
        fillTrackedText(ctx, m.author.toUpperCase(), geo.x + geo.innerW - geo.innerW * 0.012 - measureTracked(ctx, m.author.toUpperCase(), geo.innerW * 0.0032), base, geo.innerW * 0.0032);
        ctx.textAlign = "left";
      }
      ctx.restore();
      return;
    }

    if (geo.key === "leicaBar") {
      const lineSize = geo.innerW * 0.0142;
      const subSize = geo.innerW * 0.012;
      const y1 = top + geo.bar * 0.42;
      const y2 = y1 + geo.bar * 0.28;
      const brandIsLeica = m.brand.toLowerCase().indexOf("leica") >= 0;
      const line1 = brandIsLeica
        ? "LEICA CAMERA AG " + (m.model.indexOf("LEICA") === 0 ? m.model : "LEICA " + m.model)
        : (m.brand.toUpperCase() + " " + m.model).trim();
      let line2 = m.lens;
      if (!line2 && m.focal && m.aperture) {
        line2 = (brandIsLeica ? "SUMMILUX " : "") + "1:" + m.aperture + "/" + m.focal + (brandIsLeica ? " ASPH." : " ASPH.");
      }
      ctx.fillStyle = tone.ink;
      ctx.font = "500 " + lineSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
      fillTrackedText(ctx, line1, padX, y1, lineSize * 0.07);
      if (line2) {
        ctx.fillStyle = tone.sub;
        ctx.font = "400 " + subSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
        fillTrackedText(ctx, line2, padX, y2, subSize * 0.07);
      }

      const r = geo.innerW * 0.0165;
      const cy = top + geo.bar * 0.5;
      ctx.fillStyle = tone.red;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      let fs = r * 0.98;
      ctx.font = "italic 700 " + fs.toFixed(1) + "px Georgia,'Times New Roman',serif";
      const wordW = ctx.measureText("Leica").width;
      if (wordW > r * 1.72) {
        fs = fs * (r * 1.72) / wordW;
        ctx.font = "italic 700 " + fs.toFixed(1) + "px Georgia,'Times New Roman',serif";
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Leica", cx, cy + fs * 0.06);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";

      ctx.textAlign = "right";
      const rightX = geo.x + geo.innerW - geo.innerW * 0.012;
      ctx.fillStyle = tone.ink;
      ctx.font = "400 " + lineSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
      const specLine = m.specs.join(" · ") || [m.focal ? m.focal + "mm" : "", m.aperture ? "f/" + m.aperture : "", m.shutter].filter(Boolean).join(" · ");
      if (specLine) {
        ctx.fillText(specLine, rightX, y1);
      }
      if (m.author) {
        ctx.fillStyle = tone.sub;
        ctx.font = "400 " + subSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
        ctx.fillText(m.author, rightX, y2);
      }
      ctx.textAlign = "left";
      ctx.restore();
      return;
    }

    ctx.restore();
  }

  function drawCompositeInner(ctx, W, H, s, withText = true) {
    const img = state.img;
    if (!img || photoImages.size === 0) return;
    const layout = effectiveLayout();
    const film = filmForLayout(layout);
    if (film) {
      drawInstaxComposite(ctx, W, H, s, withText, film);
      if (withText) drawBrandBadge(ctx, W, H);
      drawModelMark(ctx, W, H);
      return;
    }
    if (layout === "cutout") {
      drawCutoutComposite(ctx, W, H, s);
      return;
    }
    if (CARD_LAYOUT_ASPECT[layout]) {
      if (layout === "stack") drawStackComposite(ctx, W, H, s, withText);
      else if (layout === "stackAside") drawStackAsideComposite(ctx, W, H, s, withText);
      else drawSideComposite(ctx, W, H, s, withText);
      if (withText) drawBrandBadge(ctx, W, H);
      drawModelMark(ctx, W, H);
      return;
    }
    if (isPortraitPhoto()) {
      if (layout === "blurFull") drawPortraitBlurComposite(ctx, W, H, s, withText);
      else drawVerticalComposite(ctx, W, H, s, withText, layout === "splitRot");
      if (withText) drawBrandBadge(ctx, W, H);
      drawModelMark(ctx, W, H);
      return;
    }
    if (layout === "blurFull") {
      drawLandscapeBlurComposite(ctx, W, H, s, withText);
      if (withText) drawBrandBadge(ctx, W, H);
      drawModelMark(ctx, W, H);
      return;
    }

    const dev = currentDevice();
    const topH = Math.floor(H / 2);

    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, topH);
    ctx.clip();
    drawTopBackground(ctx, W, topH, s);
    ctx.restore();

    drawBottomPhoto(ctx, W, topH, H - topH);

    const rect = getDeviceRect(dev, W, H, s);
    drawDeviceShadow(ctx, W, topH, rect, dev);
    drawDevice(ctx, dev, rect, s, (c, r) => drawScreenPhoto(c, r, s));
    if (withText) drawTextOverlays(ctx, W, H, s);
    if (withText) drawBrandBadge(ctx, W, H);
    drawModelMark(ctx, W, H);
  }

  function drawBrandBadge(ctx, W, H) {
    if (!state.brandBadge) return;
    const b = state.brandBadge;
    const info = deviceBrandInfo(currentDevice());
    const style = info.style;
    const size = Number(b.size) * (W / 1600);
    const modelSize = size * 0.72;
    const logoFont = style.style + " " + style.weight + " " + size.toFixed(2) + "px " + style.family;
    const modelFont = "500 " + modelSize.toFixed(2) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
    ctx.save();
    ctx.font = logoFont;
    const textLogoW = ctx.measureText(info.word).width;
    ctx.font = modelFont;
    const modelW = ctx.measureText(info.model).width;
    const meta = brandLogoMeta(info.brand);
    const img = meta ? getBrandLogoImage(info.brand) : null;
    const hasLogoImage = !!(img && img.complete && img.naturalWidth);
    const logoH = size * 0.9;
    let logoW = textLogoW;
    if (hasLogoImage) {
      logoW = logoH * (img.naturalWidth / Math.max(1, img.naturalHeight));
      const maxLogoW = W * 0.28;
      if (logoW > maxLogoW) { logoW = maxLogoW; }
    }
    const gap = size * 0.55;
    const total = logoW + gap + modelW;
    const x = b.x * W - total / 2;
    const y = b.y * H;
    const color = b.color === "black" ? "#111111" : "#ffffff";
    const logoColor = b.color === "black" ? "#111111" : b.color === "white" ? "#ffffff" : style.color;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    if (hasLogoImage) {
      const drawH = logoH;
      const drawW = logoW;
      ctx.save();
      ctx.filter = meta.mono && b.color !== "black" ? "brightness(0) invert(1)" : "none";
      ctx.drawImage(img, x, y - drawH / 2, drawW, drawH);
      ctx.restore();
    } else {
      ctx.fillStyle = logoColor;
      ctx.font = logoFont;
      ctx.fillText(info.word, x, y);
    }
    ctx.fillStyle = color;
    ctx.font = modelFont;
    ctx.fillText(info.model, x + logoW + gap, y + size * 0.04);
    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* 机型水印                                                             */
  /* ------------------------------------------------------------------ */

  function lumaAt(ctx, x, y, w, h) {
    try {
      const ix = Math.max(0, Math.floor(x));
      const iy = Math.max(0, Math.floor(y));
      const iw = Math.max(1, Math.min(ctx.canvas.width - ix, Math.ceil(w)));
      const ih = Math.max(1, Math.min(ctx.canvas.height - iy, Math.ceil(h)));
      const data = ctx.getImageData(ix, iy, iw, ih).data;
      let sum = 0;
      let n = 0;
      for (let i = 0; i < data.length; i += 28) {
        sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        n += 1;
      }
      return n ? sum / n : 140;
    } catch (e) {
      return 140;
    }
  }

  function markColors(ctx, box, pref) {
    let dark;
    if (pref === "black") dark = true;
    else if (pref === "white") dark = false;
    else dark = lumaAt(ctx, box.x, box.y, box.w, box.h) > 142;
    return dark
      ? { text: "rgba(16,15,14,.94)", sub: "rgba(16,15,14,.62)", line: "rgba(16,15,14,.34)", plate: "rgba(255,255,255,.72)", edge: "rgba(0,0,0,.12)" }
      : { text: "rgba(255,255,255,.96)", sub: "rgba(255,255,255,.72)", line: "rgba(255,255,255,.46)", plate: "rgba(0,0,0,.42)", edge: "rgba(255,255,255,.2)" };
  }

  function drawModelMark(ctx, W, H) {
    const s = state.settings;
    if (!s.showMark) return;
    if (isFrameStyle(s.wmStyle)) return;
    if (effectiveLayout() === "cutout") return;

    const brand = deviceBrandInfo(currentDevice());
    const style = brand.style || {};
    const info = getExifInfo();
    const base = Math.max(5, Number(s.markSize || 34) * (W / 1600));
    const modelName = String(brand.model || brand.brand || "").toUpperCase();
    const brandWord = String(brand.word || brand.brand || "");
    const specs = s.markSpecs ? (info.settingsParts || []).join(" · ") : "";
    const date = s.markDate ? (info.dateShort && info.dateShort !== "—" ? info.dateShort : "") : "";
    const subline = [specs, date].filter(Boolean).join("   ·   ");

    const margin = Math.round(W * 0.045);
    const bottom = Math.round(H * 0.045);
    const brandFont = (style.style || "normal") + " " + (style.weight || "800") + " " + base.toFixed(1) + "px " + (style.family || "'Arial Black',Arial,sans-serif");
    const modelSize = base * 0.82;
    const modelFont = "600 " + modelSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
    const subSize = base * 0.54;
    const subFont = "400 " + subSize.toFixed(1) + "px 'Helvetica Neue','PingFang SC',Arial,sans-serif";
    const tracking = modelSize * 0.17;
    const subTracking = subSize * 0.08;

    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    if (s.markStyle === "frame") {
      const inset = Math.max(6, Math.round(W * 0.016));
      const colors = markColors(ctx, { x: inset, y: inset, w: W - inset * 2, h: Math.max(24, H * 0.08) }, s.markColor);
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = Math.max(1, W * 0.0014);
      ctx.strokeRect(inset, inset, W - inset * 2, H - inset * 2);

      const padX = inset + Math.max(12, W * 0.026);
      const padY = inset + Math.max(14, H * 0.045);
      if (s.markColor === "auto") {
        ctx.shadowColor = colors.text.indexOf("255") >= 0 ? "rgba(0,0,0,.32)" : "rgba(255,255,255,.3)";
        ctx.shadowBlur = Math.max(1, W * 0.006);
        ctx.shadowOffsetY = Math.max(0.5, W * 0.0006);
      }
      const specsOnly = s.markSpecs ? specs : "";
      const baseLine = H - padY - (specsOnly ? subSize * 1.7 : 0);
      ctx.font = brandFont;
      const bw = ctx.measureText(brandWord).width;
      ctx.fillStyle = colors.text;
      ctx.fillText(brandWord, padX, baseLine);
      ctx.font = modelFont;
      fillTrackedText(ctx, modelName, padX + bw + base * 0.48, baseLine + modelSize * 0.06, tracking);
      if (specsOnly) {
        ctx.font = subFont;
        ctx.fillStyle = colors.sub;
        fillTrackedText(ctx, specsOnly, padX, H - padY - subSize * 0.2, subTracking);
      }
      if (date) {
        ctx.font = subFont;
        ctx.fillStyle = colors.sub;
        ctx.textAlign = "right";
        ctx.fillText(date, W - padX, baseLine);
        ctx.textAlign = "left";
      }
      ctx.restore();
      return;
    }

    // 机签 / 参数条：先量宽
    ctx.font = brandFont;
    const brandW = ctx.measureText(brandWord).width;
    ctx.font = modelFont;
    const modelW = measureTracked(ctx, modelName, tracking);
    ctx.font = subFont;
    const subW = subline ? measureTracked(ctx, subline, subTracking) : 0;
    const gap = base * 0.5;
    const line1W = brandW + gap + modelW;
    const blockW = Math.max(line1W, subW);
    const line1H = base * 1.02;
    const lineGap = subline ? subSize * 1.7 : 0;
    const blockH = line1H + lineGap + (subline ? subSize : 0);

    let x = margin;
    if (s.markPos === "center") x = (W - blockW) / 2;
    else if (s.markPos === "right" || !s.markPos) x = W - margin - blockW;

    const isPlate = s.markStyle === "plate";
    const padX = isPlate ? base * 0.8 : 0;
    const padY = isPlate ? base * 0.62 : 0;
    const boxX = x - padX;
    const boxY = H - bottom - blockH - padY;
    const boxW = blockW + padX * 2;
    const boxH = blockH + padY * 2;
    const colors = markColors(ctx, { x: boxX, y: boxY, w: boxW, h: boxH }, s.markColor);

    if (isPlate) {
      fillRR(ctx, boxX, boxY, boxW, boxH, base * 0.3, colors.plate);
      strokeRR(ctx, boxX, boxY, boxW, boxH, base * 0.3, colors.edge, Math.max(1, W * 0.0008));
    } else if (s.markColor === "auto") {
      ctx.shadowColor = colors.text.indexOf("255") >= 0 ? "rgba(0,0,0,.34)" : "rgba(255,255,255,.32)";
      ctx.shadowBlur = Math.max(1, base * 0.42);
      ctx.shadowOffsetY = Math.max(0.5, base * 0.05);
    }

    const textX = x;
    const line1Base = boxY + padY + base * 0.92;
    ctx.fillStyle = colors.text;
    ctx.font = brandFont;
    ctx.fillText(brandWord, textX, line1Base);
    ctx.font = modelFont;
    fillTrackedText(ctx, modelName, textX + brandW + gap, line1Base + modelSize * 0.05, tracking);

    if (subline) {
      ctx.font = subFont;
      ctx.fillStyle = colors.sub;
      fillTrackedText(ctx, subline, textX, line1Base + lineGap + subSize * 0.72, subTracking);
    }
    ctx.restore();
  }

  function drawPhotoIntoRect(ctx, rect, s) {
    const img = previewSource();
    if (!img) return;
    const zoom = Math.max(1, Number(state.cropZoom) / 100);
    const cover = Math.max(rect.w / img.naturalWidth, rect.h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * cover;
    const dh = img.naturalHeight * cover;
    const anchor = CROP_ANCHORS[state.cropPos] || CROP_ANCHORS.center;
    const x = rect.x - (dw - rect.w) * anchor[0];
    const y = rect.y - (dh - rect.h) * anchor[1];

    ctx.save();
    ctx.beginPath();
    ctx.rect(rect.x, rect.y, rect.w, rect.h);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, x, y, dw, dh);
    ctx.restore();
  }

  function drawInstaxComposite(ctx, W, H, s, withText, film) {
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.filter = "none";

    // paper base
    ctx.fillStyle = "#fbfaf6";
    ctx.fillRect(0, 0, W, H);
    const paperGrad = ctx.createLinearGradient(0, 0, W, H);
    paperGrad.addColorStop(0, "rgba(255,255,255,.35)");
    paperGrad.addColorStop(0.55, "rgba(0,0,0,0)");
    paperGrad.addColorStop(1, "rgba(0,0,0,.035)");
    ctx.fillStyle = paperGrad;
    ctx.fillRect(0, 0, W, H);

    const p = film.photo;
    const rect = {
      x: W * p.x,
      y: H * p.y,
      w: W * p.w,
      h: H * p.h
    };
    drawPhotoIntoRect(ctx, rect, s);

    // thin print border + subtle paper edge
    ctx.save();
    ctx.strokeStyle = "rgba(0,0,0,.055)";
    ctx.lineWidth = Math.max(1, W * 0.0018);
    ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
    ctx.restore();

    if (withText) drawTextOverlays(ctx, W, H, s);
  }

  function drawLayoutThumb(canvas, layoutId) {
    const portrait = isPortraitPhoto();
    const film = filmForLayout(layoutId);
    // 单机抠图按设备机身比例出图，缩略图用棋盘格示意透明底
    const cutout = layoutId === "cutout";
    const dev = currentDevice();
    const aspect = dev.type === "phone" ? (dev.aspect || 0.46) : (dev.bodyAspect || 1);
    const cutoutAspect = dev.type !== "phone" && portrait ? 1 / aspect : aspect;
    const cardAspect = CARD_LAYOUT_ASPECT[layoutId] || 0;
    const w = film
      ? film.thumb[0]
      : cardAspect
        ? (cardAspect >= 1 ? 160 : 100)
        : (cutout ? (cutoutAspect >= 1 ? 140 : Math.max(40, Math.round(140 * cutoutAspect))) : (portrait ? 120 : 160));
    const h = film
      ? film.thumb[1]
      : cardAspect
        ? (cardAspect >= 1 ? Math.round(160 / cardAspect) : Math.round(100 / cardAspect))
        : (cutout
          ? (cutoutAspect >= 1 ? Math.max(50, Math.round(140 / cutoutAspect)) : 140)
          : (portrait ? 160 : 100));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    const ctx = canvas.getContext("2d");
    const previous = state.settings.layout;
    const previousMark = state.settings.showMark;
    const previousWm = state.settings.wmStyle;
    state.settings.layout = layoutId;
    state.settings.showMark = false;
    state.settings.wmStyle = "none";
    try {
      drawComposite(ctx, w, h, state.settings, false);
      if (cutout) {
        ctx.save();
        ctx.globalCompositeOperation = "destination-over";
        drawCheckerboard(ctx, w, h, 10);
        ctx.restore();
      }
    } finally {
      state.settings.layout = previous;
      state.settings.showMark = previousMark;
      state.settings.wmStyle = previousWm;
    }
  }

  function renderLayoutGrid() {
    if (!els.layoutGrid) return;
    const list = availableLayouts();
    const ids = list.map((item) => item.id);
    if (!ids.includes(state.settings.layout)) state.settings.layout = ids[0];
    const active = state.settings.layout;
    els.layoutGrid.innerHTML = "";
    for (const item of list) {
      const meta = LAYOUT_META[item.id] || LAYOUT_META.split;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "layout-option" + (item.id === active ? " is-active" : "");
      btn.setAttribute("aria-pressed", item.id === active ? "true" : "false");
      const canvas = document.createElement("canvas");
      drawLayoutThumb(canvas, item.id);
      btn.appendChild(canvas);
      const label = document.createElement("b");
      label.textContent = meta.label;
      btn.appendChild(label);
      const desc = document.createElement("small");
      desc.textContent = meta.desc;
      btn.appendChild(desc);
      btn.addEventListener("click", () => {
        state.settings.layout = item.id;
        renderLayoutGrid();
        schedulePreview();
        updateExportMeta();
        syncFramingControls();
      });
      els.layoutGrid.appendChild(btn);
    }
    if (els.layoutNote) {
      els.layoutNote.textContent = (isPortraitPhoto() ? "竖屏" : "横屏") + " · " + list.length + " 种";
    }
  }

  let layoutThumbTimer = 0;
  function scheduleLayoutThumbs() {
    window.clearTimeout(layoutThumbTimer);
    layoutThumbTimer = window.setTimeout(() => renderLayoutGrid(), 220);
  }


  function drawDeviceThumb(canvas, dev, skipLoad) {
    const W = 320;
    const H = 220;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    let rect;
    if (dev.type === "phone") {
      const h = H * 0.86;
      const w = h * dev.aspect;
      rect = { x: (W - w) / 2, y: (H - h) / 2, w, h };
    } else {
      let w = W * 0.82;
      let h = w / dev.bodyAspect;
      if (h > H * 0.82) {
        h = H * 0.82;
        w = h * dev.bodyAspect;
      }
      rect = { x: (W - w) / 2, y: (H - h) / 2 + 5, w, h };
    }

    ctx.save();
    ctx.filter = "blur(12px)";
    ctx.fillStyle = "rgba(0,0,0,0.62)";
    ctx.beginPath();
    ctx.ellipse(W / 2, rect.y + rect.h * 0.97, rect.w * 0.42, rect.h * 0.045, 0, 0, TAU);
    ctx.fill();
    ctx.restore();

    const thumb = deviceThumbImages.get(dev.id) || photoImages.get(dev.id) || null;
    drawDevice(ctx, dev, rect, { glass: true, _img: thumb }, (c, r) => drawThumbScreen(c, r, dev));
    if (!thumb && !skipLoad && dev.kind === "photo") {
      ensureDeviceThumb(dev.id).then((img) => {
        if (!img) return;
        if (canvas.isConnected) drawDeviceThumb(canvas, dev, true);
        if (state.deviceId === dev.id && els.deviceCardCanvas) renderDeviceCard();
        if (!photoImages.has(dev.id) && state.deviceId === dev.id) schedulePreview();
      }).catch(() => {});
    }
  }

  function renderDeviceCard() {
    if (!els.deviceCardCanvas) return;
    drawDeviceThumb(els.deviceCardCanvas, currentDevice());
  }

  /* ------------------------------------------------------------------ */
  /* Preview                                                            */
  /* ------------------------------------------------------------------ */

  function updatePreviewDimensions() {
    if (!state.img) {
      els.canvasDims.textContent = "—";
      return;
    }
    const out = computeOutput();
    state.exportWidth = out.w;
    state.exportHeight = out.h;
    els.canvasDims.textContent = numberFmt.format(out.w) + " × " + numberFmt.format(out.h) + " px";
  }

  function syncFramingControls() {
    if (!els.framingControls || !els.ratioSelect) return;
    const hasImage = !!state.img;
    els.framingControls.hidden = !hasImage;
    if (!hasImage) return;
    els.ratioSelect.value = state.ratio;
    const portrait = state.img.naturalHeight > state.img.naturalWidth * 1.02;
    if (els.verticalPanel) els.verticalPanel.hidden = !portrait;
    if (els.verticalFloatingEyedrop) els.verticalFloatingEyedrop.hidden = !state.img;
    if (els.customRatioRow) els.customRatioRow.hidden = state.ratio !== "custom";
    els.cropPos.value = state.cropPos;
    els.cropZoom.value = state.cropZoom;
    els.cropZoomOut.textContent = Math.round(state.cropZoom) + "%";
    if (els.ratioCustomW) els.ratioCustomW.value = state.settings.customRatioW;
    if (els.ratioCustomH) els.ratioCustomH.value = state.settings.customRatioH;
    if (els.verticalScale) els.verticalScale.value = state.settings.verticalScale;
    if (els.verticalScaleOut) els.verticalScaleOut.textContent = state.settings.verticalScale + "%";
    if (els.verticalX) els.verticalX.value = state.settings.verticalX;
    if (els.verticalXOut) els.verticalXOut.textContent = state.settings.verticalX;
    if (els.verticalY) els.verticalY.value = state.settings.verticalY;
    if (els.verticalYOut) els.verticalYOut.textContent = state.settings.verticalY;
    if (els.customBgColor) els.customBgColor.value = state.settings.customBgColor || "#41574b";
    if (els.customBgHex) els.customBgHex.textContent = String(state.settings.customBgColor || "#41574b").toUpperCase();
    syncVerticalBgUI();
    $$("#verticalSideSeg button").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.verticalSide === (state.settings.verticalSide || "left")));
    let hint;
    const layoutNow = effectiveLayout();
    const film = filmForLayout(layoutNow);
    const cardAspect = CARD_LAYOUT_ASPECT[layoutNow] || 0;
    if (els.cardRowsRow) els.cardRowsRow.hidden = !(layoutNow === "stackAside" || layoutNow === "side");
    if (film) {
      hint = film.label + " 相纸比例；照片会自动裁切并放入相纸画面区域。";
    } else if (layoutNow === "cutout") {
      hint = "单机抠图：只输出相机与屏幕照片，背景透明，请导出 PNG。";
    } else if (cardAspect) {
      const meta = LAYOUT_META[layoutNow] || LAYOUT_META.stack;
      hint = meta.label + "：固定 " + (cardAspect >= 1 ? "4:3" : "4:5") + " 画幅（不受画面比例影响）；" +
        (layoutNow === "stack"
          ? "下半部使用整张照片。"
          : layoutNow === "stackAside"
            ? "右栏文案取自当前机型与 EXIF，可逐行开关。"
            : "右半部使用整张照片，裁切位置只作用于右侧画面。");
    } else if (state.ratio === "auto") {
      hint = portrait
        ? "原图比例会生成较高的竖幅；建议选 3:4，避免画幅过高。"
        : "裁切位置和缩放用于微调下半部构图。";
    } else {
      hint = "整张成片为 " + state.ratio + "；下半部自动裁切，可调整位置和缩放。";
    }
    if (state.cropZoom > 100) hint += " 当前放大 " + Math.round(state.cropZoom) + "%。";
    els.cropHint.textContent = hint;
  }

  function schedulePreview() {
    if (!state.img || !state.cameraReady) return;
    if (previewRaf) cancelAnimationFrame(previewRaf);
    previewRaf = requestAnimationFrame(() => {
      previewRaf = 0;
      renderPreview();
    });
  }

  function renderPreview() {
    if (!state.img || !state.cameraReady) return;
    const shell = els.canvasShell;
    const cs = getComputedStyle(shell);
    const availW = shell.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const availH = shell.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    if (availW < 20 || availH < 20) return;

    const img = state.img;
    const out = computeOutput();
    const ratio = out.w / out.h;
    let cssW = availW;
    let cssH = cssW / ratio;
    if (cssH > availH) {
      cssH = availH;
      cssW = cssH * ratio;
    }
    cssW = Math.max(1, Math.floor(cssW));
    cssH = Math.max(1, Math.floor(cssH));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const maxBack = state.fastPreview ? 380 : 1200;
    let backW = Math.min(maxBack, Math.round(cssW * dpr));
    backW = Math.max(220, backW);
    const backH = Math.max(2, Math.round((backW * out.h) / out.w));

    const canvas = els.previewCanvas;
    if (canvas.width !== backW || canvas.height !== backH) {
      canvas.width = backW;
      canvas.height = backH;
    }
    canvas.style.width = cssW + "px";
    canvas.style.height = cssH + "px";

    state.previewW = backW;
    state.previewH = backH;
    const ctx = canvas.getContext("2d");
    drawComposite(ctx, backW, backH, state.settings, false);
    // 视频播放期间 DOM 覆盖层保持静止，跳过逐帧 DOM 排版，让预览接近源帧率
    if (!state.isVideo) {
      if (!state.fastPreview) syncOverlays();
      scheduleLayoutThumbs();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Export meta                                                        */
  /* ------------------------------------------------------------------ */

  function rebuildSizeOptions() {
    if (!state.img) return;
    const nw = state.img.naturalWidth;
    const first = els.sizeSelect.options[0];
    if (first) first.textContent = "原图宽度 · " + numberFmt.format(nw) + " px";
    Array.from(els.sizeSelect.options).forEach((option, index) => {
      if (index === 0) return;
      const target = Number(option.value);
      const tooBig = target > nw;
      option.disabled = tooBig;
      option.textContent = target + " px 宽" + (tooBig ? " · 不放大" : "");
    });
    if (els.sizeSelect.selectedOptions[0] && els.sizeSelect.selectedOptions[0].disabled) {
      els.sizeSelect.value = "original";
      state.size = "original";
    }
  }

  function outKindAvailable(kind) {
    if (kind === "gif") return !!(state.isVideo || state.gifFile);
    if (kind === "video") return !!state.isVideo;
    return true;
  }

  function syncOutPanels() {
    const kind = state.outKind || "photo";
    if (els.photoConfig) els.photoConfig.hidden = kind !== "photo";
    if (els.gifConfig) els.gifConfig.hidden = kind !== "gif";
    if (els.videoConfig) els.videoConfig.hidden = kind !== "video";
    if (els.gifWidth) els.gifWidth.value = String(state.gifWidth || 640);
    if (els.gifFps) els.gifFps.value = String(state.gifFps || 10);
    if (els.gifSpan) els.gifSpan.value = String(state.gifSpan || 0);
    if (els.videoWidth) els.videoWidth.value = String(state.videoWidth || 0);
    const cutoutLayout = effectiveLayout() === "cutout";
    const cutoutBgKey = state.cutoutVideoBg || "transparent";
    const cutoutBgMeta = CUTOUT_VIDEO_BG[cutoutBgKey] || CUTOUT_VIDEO_BG.transparent;
    const cutoutBgField = document.getElementById("cutoutVideoBgField");
    const cutoutBgSelect = document.getElementById("cutoutVideoBg");
    if (cutoutBgField) cutoutBgField.hidden = !(cutoutLayout && state.isVideo);
    if (cutoutBgSelect) cutoutBgSelect.value = CUTOUT_VIDEO_BG[cutoutBgKey] ? cutoutBgKey : "transparent";
    $$("[data-out]").forEach((btn) => {
      const out = btn.dataset.out;
      const supported = outKindAvailable(out);
      const ok = !!state.img && supported;
      btn.disabled = !ok;
      btn.title = ok ? "" : (out === "video" ? "先放入一段视频" : "先放入视频或动图");
      btn.classList.toggle("is-active", out === kind);
      if (!ok) btn.classList.remove("is-active");
    });
    if (els.gifHint) {
      const subject = state.isVideo ? "把所选视频片段套上边框再出成" : "把动图套上边框再出成";
      els.gifHint.textContent = (cutoutLayout ? "透明底单机抠图：" : "") + subject + (cutoutLayout ? "透明 GIF" : " GIF") + "，可无限循环播放。";
    }
    const videoHint = document.getElementById("videoHint");
    if (videoHint) {
      videoHint.textContent = cutoutLayout
        ? (cutoutBgKey === "transparent"
          ? "单机抠图透明底视频输出为 WebM（VP8 透明通道），保留原声；若播放器不支持透明通道，可在「抠图视频底色」里改选纯色底导出标准 H.264 MP4。"
          : "单机抠图已选择「" + cutoutBgMeta.label + "」：将导出为标准 H.264 MP4（保留原声）；MP4 不支持透明通道，如需透明底请把「抠图视频底色」切回「透明 WebM」。")
        : "按所选片段逐帧合成导出（默认整段、不限时长），保留原声；优先使用 H.264 MP4，环境不支持时自动切换兼容模式。";
    }
    if (els.outKindHint) {
      let hint = "";
      if (state.img) {
        if (cutoutLayout) {
          if (state.isVideo) hint = "当前为单机抠图（透明底）：可导出透明 PNG 照片、透明 GIF 动图；视频可选透明 WebM 或纯色底 MP4。";
          else if (state.gifFile) hint = "当前为单机抠图（透明底）：可导出透明 PNG 照片或透明 GIF 动图；放入视频后可导出透明 WebM / 纯色底 MP4。";
          else hint = "当前为单机抠图（透明底）：照片导出透明 PNG；放入视频或动图后可导出透明 GIF / 透明 WebM 视频（或纯色底 MP4）。";
        }
        else if (state.isVideo) hint = "当前素材是视频：可导出视频、动图，或当前画面的静态照片。";
        else if (state.gifFile) hint = "当前素材是动图：可导出 GIF 动图或静态照片。";
        else hint = "当前素材是静态照片：可导出照片；放入视频或动图后可选动图 / 视频。";
      }
      els.outKindHint.textContent = hint;
      els.outKindHint.hidden = !hint;
    }
  }

  function setOutKind(kind) {
    if (!outKindAvailable(kind)) return;
    state.outKind = kind;
    updateExportMeta();
  }

  function gifOutputSize() {
    const base = computeOutput();
    const ratio = base.w / Math.max(1, base.h);
    const want = Number(state.gifWidth) || 640;
    const w = Math.max(64, Math.min(want, base.w || want));
    const h = Math.max(2, Math.round(w / ratio));
    return { w, h };
  }

  function estimateGifFrames() {
    const fps = Math.max(1, Number(state.gifFps) || 10);
    let seconds = 0;
    if (state.isVideo && state.videoEl) {
      const win = Math.max(0.1, (Number(state.videoEnd) || 0) - (Number(state.videoStart) || 0));
      seconds = Math.min(win, Number(state.gifSpan) || 0 || Infinity);
    } else if (state.gifFile) {
      seconds = Number(state.gifSpan) || 0;
    }
    if (!isFinite(seconds) || !seconds) return 0;
    return Math.max(1, Math.min(240, Math.round(seconds * fps)));
  }

  function updateExportMeta() {
    if (!state.img) {
      els.exportLabel.textContent = "导出";
      els.exportSize.textContent = "—";
      els.bottomBadge.textContent = "底片 1:1";
      els.exportBtn.disabled = true;
      els.stageExportBtn.disabled = true;
      els.stageExportLabel.textContent = "导出";
      syncOutPanels();
      return;
    }
    const out = computeOutput();
    state.exportWidth = out.w;
    state.exportHeight = out.h;
    let kind = state.outKind || "photo";
    const isCutout = effectiveLayout() === "cutout";
    if (!outKindAvailable(kind)) {
      kind = "photo";
      state.outKind = kind;
    }
    syncOutPanels();
    if (isCutout && state.format !== "png") {
      // 进入抠图前记住用户原本选的格式，离开时自动恢复，避免被永久改成 PNG
      if (!state.cutoutForcedPng) state.formatBeforeCutout = state.format;
      state.cutoutForcedPng = true;
      state.format = "png";
    } else if (!isCutout && state.cutoutForcedPng) {
      state.cutoutForcedPng = false;
      state.format = state.formatBeforeCutout || "jpeg";
    }
    $$("[data-format]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.format === state.format);
    });
    if (els.qualityControl) els.qualityControl.hidden = state.format !== "jpeg";
    const exifWriteRowMeta = document.getElementById("exifWriteRow");
    if (exifWriteRowMeta) exifWriteRowMeta.hidden = state.format !== "jpeg";
    const isPng = state.format === "png";
    const freeLeft = Number(authUser && authUser.free_exports_remaining || 0);
    const freeAvailable = PAID_ENABLED && !IS_PRO && freeLeft > 0;
    const locked = PAID_ENABLED && !IS_PRO && !freeAvailable;
    const cutoutBgKey = state.cutoutVideoBg || "transparent";
    const cutoutBgMeta = CUTOUT_VIDEO_BG[cutoutBgKey] || CUTOUT_VIDEO_BG.transparent;
    const cutoutSolidVideo = isCutout && kind === "video" && cutoutBgKey !== "transparent";
    const kindLabel = kind === "gif"
      ? (isCutout ? "导出透明 GIF" : "导出动图")
      : kind === "video"
        ? (isCutout ? (cutoutSolidVideo ? "导出 MP4" : "导出透明 WebM") : "导出视频 MP4")
        : (isPng ? "导出 PNG" : "导出 JPEG");
    const actionLabel = freeAvailable ? "免费导出（剩 " + freeLeft + " 次）" : (locked ? "解锁后导出" : kindLabel);
    els.exportLabel.textContent = actionLabel;
    els.exportSize.textContent = kind === "gif"
      ? numberFmt.format(gifOutputSize().w) + " × " + numberFmt.format(gifOutputSize().h)
      : numberFmt.format(out.w) + " × " + numberFmt.format(out.h);
    els.stageExportLabel.textContent = actionLabel;
    els.exportBtn.disabled = false;
    els.stageExportBtn.disabled = false;
    els.canvasDims.textContent = numberFmt.format(out.w) + " × " + numberFmt.format(out.h) + " px";
    const layoutNowMeta = effectiveLayout();
    const filmMeta = filmForLayout(layoutNowMeta);
    const cardMeta = CARD_LAYOUT_ASPECT[layoutNowMeta] || 0;
    const ratioText = filmMeta
      ? filmMeta.label
      : cardMeta
        ? ((LAYOUT_META[layoutNowMeta] || LAYOUT_META.stack).label + " " + (cardMeta >= 1 ? "4:3" : "4:5"))
        : (isCutout ? "透明底" : (state.ratio === "auto" ? "原图比例" : state.ratio));
    els.bottomBadge.textContent = kind === "video"
      ? (isCutout ? (cutoutSolidVideo ? "视频成片" : "透明视频成片") : "视频成片")
      : kind === "gif"
        ? (isCutout ? "透明动图成片" : "动图成片")
        : "画面 " + ratioText;
    const stageEl = document.querySelector(".stage");
    if (stageEl) stageEl.classList.toggle("is-cutout", isCutout);

    if (locked) {
      els.qualityNote.textContent = "当前为预览模式。支付 ¥2.99 解锁完整版后才能导出成片；填写博主邀请码可免费导出 1 张全尺寸成片。";
      els.qualityNote.style.color = "";
      return;
    }
    if (freeAvailable) {
      els.qualityNote.textContent = "邀请码权益：可免费导出 1 张全尺寸无水印成片，用完后再解锁。";
      els.qualityNote.style.color = "";
      return;
    }

    if (kind === "gif") {
      const frames = estimateGifFrames();
      els.qualityNote.textContent = "动图按 " + state.gifFps + " fps 输出" + (frames ? "，约 " + frames + " 帧" : "") +
        "（单张最多 240 帧）；GIF 只支持 256 色，照片会有一点色阶，适合发朋友圈和聊天。" +
        (isCutout ? " 单机抠图会保留透明通道（1-bit 透明，边缘为硬边）；调色板预留 255 色 + 1 个透明色。" : "") +
        (state.isVideo ? " 时长跟随所选片段。" : " 时长跟随所选时长。");
      els.qualityNote.style.color = "";
      return;
    }
    if (kind === "video") {
      els.qualityNote.textContent = isCutout
        ? (cutoutSolidVideo
          ? "单机抠图已选择「" + cutoutBgMeta.label + "」：导出标准 H.264 MP4（保留原声，不限时长）；MP4 不支持透明通道，如需透明底请把「抠图视频底色」切回「透明 WebM」。"
          : "单机抠图会录制为透明底 WebM 视频（VP8 透明通道，保留原声，不限时长）；若播放器不支持透明通道，可在「抠图视频底色」里改选纯色底导出标准 H.264 MP4。")
        : "视频按所选片段逐帧合成导出（时长不限，默认整段），保留原声；优先使用 H.264 MP4，若浏览器不支持则自动尝试兼容 H.264 软件编码或 MediaRecorder 兜底。";
      els.qualityNote.style.color = "";
      return;
    }


    const notes = [];
    notes.push(
      isPng
        ? "PNG 无损编码，适合存档；文件会更大。"
        : "JPEG 体积更小，iPhone 上更容易直接保存到相册；需要无损时再切到 PNG。"
    );
    if (state.ratio !== "auto") {
      if (!isCutout && !CARD_LAYOUT_ASPECT[effectiveLayout()]) notes.push("整张成片为 " + state.ratio + "；下半部自动裁切。");
    }
    if (state.cropZoom > 100 && !isCutout) {
      notes.push("下半部已放大 " + Math.round(state.cropZoom) + "%。");
    }
    if (state.size !== "original" && Number(state.size) > state.img.naturalWidth) {
      notes.push("原图只有 " + numberFmt.format(state.img.naturalWidth) + " px 宽，已按原图尺寸导出，不做放大。");
    }
    if (out.capped) notes.push("图片过大，已限制在安全导出尺寸内。");
    if (out.w > 4096) notes.push("超过 4096 px 后设备素材会被放大；想让设备部分最锐利，可选 4096 px 宽。");
    if (isCutout) notes.push("单机抠图：背景透明，已固定导出 PNG，可直接贴到任意底图。");
    els.qualityNote.textContent = notes.join(" ");
    els.qualityNote.style.color = out.capped ? "var(--danger)" : "";
  }

  function applyTemplateUI() {
    const template = state.settings.template || "blur";
    const labels = TEMPLATE_LABELS;
    $$("#templateGrid .template-option").forEach((btn) => {
      const active = template !== "custom" && btn.dataset.template === template;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    const note = document.getElementById("templateNote");
    if (note) note.textContent = labels[template] || labels.ivory;
    const isBlur = template === "blur";
    $$(".bg-blur-only").forEach((row) => {
      row.hidden = !isBlur;
      row.querySelectorAll("input").forEach((input) => {
        input.disabled = !isBlur;
      });
    });
    syncVerticalBgUI();
  }

  function syncVerticalBgUI() {
    if (!els.verticalColor) return;
    const s = state.settings || {};
    const tpl = s.template || "blur";
    if (tpl === "blur") {
      els.verticalColor.hidden = true;
      if (els.verticalColorHex) els.verticalColorHex.textContent = "照片虚化";
      if (els.verticalColorHint) els.verticalColorHint.textContent = "当前使用「画面」里的虚化照片背景；点吸管取色会切换为自定义纯色背景。";
      return;
    }
    const actual = tpl === "custom" ? (s.customBgColor || "#41574b") : (BG_COLORS[tpl] || s.customBgColor || "#41574b");
    els.verticalColor.hidden = false;
    els.verticalColor.value = actual;
    if (els.verticalColorHex) els.verticalColorHex.textContent = String(actual).toUpperCase();
    if (els.verticalColorHint) {
      els.verticalColorHint.textContent = tpl === "custom"
        ? "点吸管后，再点上方预览里的照片即可取色。"
        : "当前背景：" + (TEMPLATE_LABELS[tpl] || "模板") + "；改色会切换为自定义纯色背景。";
    }
  }

  function setTemplate(template) {
    state.settings.template = template;
    applyTemplateUI();
    schedulePreview();
  }

  function syncControls() {
    const s = state.settings;
    const values = {
      blur: s.blur,
      bgBright: s.bgBright,
      bgZoom: s.bgZoom,
      vignette: s.vignette,
      grain: s.grain,
      deviceSize: s.deviceSize,
      camX: s.camX,
      camY: s.camY
    };
    Object.keys(values).forEach((key) => {
      const input = document.querySelector('[data-setting="' + key + '"]');
      if (input) {
        input.value = values[key];
        setRangeFill(input);
      }
    });
    updateOutputs();
    updateScreenModeButtons();
    els.glassToggle.checked = !!s.glass;
    if (els.autoDeviceToggle) els.autoDeviceToggle.checked = s.autoDevice !== false;
    if (els.exifWriteToggle) els.exifWriteToggle.checked = s.exifWriteBack !== false;
    if (els.cardRowsRow) {
      els.cardRowsRow.querySelectorAll("[data-card-row]").forEach((input) => {
        input.checked = (s.cardRows || {})[input.dataset.cardRow] !== false;
      });
    }
    applyTemplateUI();
    syncTextControls();
    renderLayoutGrid();
    syncFramingControls();

    $$("[data-format]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.format === state.format);
    });
    els.qualityControl.hidden = state.format !== "jpeg";
    const exifWriteRow = document.getElementById("exifWriteRow");
    if (exifWriteRow) exifWriteRow.hidden = state.format !== "jpeg";
    els.quality.value = state.quality;
    els.qualityOut.textContent = state.quality;
    setRangeFill(els.quality);
    updateExportMeta();
  }

  function updateScreenModeButtons() {
    $$("[data-screen-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.screenMode === state.settings.screenMode);
    });
  }

  function updateOutputs() {
    const s = state.settings;
    const outputs = {
      blur: String(s.blur),
      bgBright: signed(Math.round(s.bgBright) - 100),
      bgZoom: Math.round(s.bgZoom) + "%",
      vignette: String(Math.round(s.vignette)),
      grain: String(Math.round(s.grain || 0)),
      deviceSize: Math.round(s.deviceSize) + "%",
      camX: signed(Math.round(s.camX)) + "%",
      camY: s.camY.toFixed(1) + "%"
    };
    Object.keys(outputs).forEach((key) => {
      const out = document.getElementById(key + "Out");
      if (out) out.textContent = outputs[key];
    });
  }

  function setFormat(format) {
    if (format === "jpeg" && effectiveLayout() === "cutout") {
      showToast("单机抠图必须用 PNG 才能保留透明背景。", true);
      return;
    }
    state.format = format;
    $$("[data-format]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.format === format);
    });
    els.qualityControl.hidden = format !== "jpeg";
    const exifWriteRow = document.getElementById("exifWriteRow");
    if (exifWriteRow) exifWriteRow.hidden = format !== "jpeg";
    updateExportMeta();
  }

  function setScreenMode(mode) {
    state.settings.screenMode = mode;
    updateScreenModeButtons();
    schedulePreview();
  }

  /* ------------------------------------------------------------------ */
  /* Device UI                                                          */
  /* ------------------------------------------------------------------ */

  function updateDeviceUI() {
    const dev = currentDevice();
    els.deviceName.textContent = dev.name;
    els.deviceType.textContent = dev.kind === "photo" ? "相机 · 屏幕面 · 实拍" : deviceKindLabel(dev);
    els.stageDevice.textContent = dev.name.toUpperCase();
    els.deviceCountLabel.textContent = CAMERA_COUNT + " 相机 / " + PHONE_COUNT + " 手机";
    $$(".device-item").forEach((item) => {
      item.classList.toggle("is-active", item.dataset.device === dev.id);
    });
  }

  async function selectDevice(id, opts = {}) {
    const next = DEVICE_MAP.get(id);
    if (!next) return;
    const previousId = state.deviceId;
    state.deviceId = next.id;
    state.settings.screenMode = next.defaultFit || (next.type === "phone" ? "cover" : "contain");
    let fullOk = false;
    try {
      await ensureDeviceImage(next.id);
      fullOk = true;
    } catch (err) {
      fullOk = false;
    }
    // 缩略图很小且已缓存：高清素材加载失败时先用它兜底，避免设备或预览空白
    const thumb = next.kind === "photo" ? await ensureDeviceThumb(next.id).catch(() => null) : null;
    if (!fullOk && !thumb && next.kind === "photo") {
      state.deviceId = previousId;
      const prev = DEVICE_MAP.get(previousId);
      if (prev) state.settings.screenMode = prev.defaultFit || (prev.type === "phone" ? "cover" : "contain");
      updateScreenModeButtons();
      updateDeviceUI();
      renderDeviceCard();
      renderLayoutGrid();
      schedulePreview();
      showToast("相机素材加载失败，已保留上一台相机。请重试。", true);
      if (opts.close !== false) closeDeviceModal();
      return;
    }
    if (!fullOk && thumb) {
      showToast("相机高清素材加载较慢，已先用低清预览显示。", true);
    }
    updateScreenModeButtons();
    updateDeviceUI();
    renderDeviceCard();
    renderLayoutGrid();
    schedulePreview();
    window.dispatchEvent(new CustomEvent("onframe:device", { detail: { id: next.id } }));
    if (opts.close !== false) closeDeviceModal();
  }

  function randomDevice() {
    const dev = DEVICES[Math.floor(Math.random() * DEVICES.length)];
    selectDevice(dev.id);
    showToast("已切换到 " + dev.name + "。");
  }

  // 放入照片后按 EXIF 的机型自动套用设备库里的对应机型（可在设备栏一键关闭）
  function autoSelectDeviceFromExif() {
    if (state.isDemo) return;
    if (state.settings.autoDevice === false) return;
    if (!state.exif || !state.exif.model) return;
    const id = matchDeviceFromExif(state.exif);
    if (!id || id === state.deviceId) return;
    const dev = DEVICE_MAP.get(id);
    if (!dev) return;
    selectDevice(id, { close: false });
    showToast("已按 EXIF 自动选择：" + dev.name);
  }

  function openDeviceModal(filter = "all") {
    lastFocus = document.activeElement;
    state.modalOpen = true;
    state.modalFilter = filter;
    state.deviceQuery = "";
    state.brandFilter = "all";
    state.catFilter = "all";
    if (els.deviceSearch) els.deviceSearch.value = "";
    els.deviceModal.hidden = false;
    document.body.classList.add("modal-open");
    populateBrandFilter(filter);
    renderDeviceGrid(filter);
    window.dispatchEvent(new CustomEvent("onframe:modal-open"));
    window.setTimeout(() => els.modalClose.focus(), 30);
  }

  function closeDeviceModal() {
    if (!state.modalOpen) return;
    state.modalOpen = false;
    els.deviceModal.hidden = true;
    document.body.classList.remove("modal-open");
    window.dispatchEvent(new CustomEvent("onframe:modal-close"));
    const target = lastFocus && lastFocus !== document.body && lastFocus.isConnected ? lastFocus : els.deviceCard;
    if (target && target.focus) target.focus({ preventScroll: true });
  }

  function populateBrandFilter(filter = state.modalFilter || "all") {
    const scoped = DEVICES.filter((dev) => filter === "all" || dev.type === filter);
    if (els.brandFilter) {
      const brands = Array.from(new Set(scoped.map((dev) => dev.brand))).sort((a, b) => brandRank(a) - brandRank(b) || a.localeCompare(b, "zh-CN"));
      if (!brands.includes(state.brandFilter)) state.brandFilter = "all";
      const brandLabel = (brand) => (BRAND_ZH[brand] && BRAND_ZH[brand] !== brand ? BRAND_ZH[brand] + " " + brand : brand);
      els.brandFilter.innerHTML = '<option value="all">全部厂商</option>' +
        brands.map((brand) => '<option value="' + brand + '">' + brandLabel(brand) + "（" + scoped.filter((d) => d.brand === brand).length + "）</option>").join("");
      els.brandFilter.value = state.brandFilter;
    }
    if (els.catFilter) {
      const cats = Array.from(new Set(scoped.map((dev) => dev.cat))).sort((a, b) => catRank(a) - catRank(b));
      if (!cats.includes(state.catFilter)) state.catFilter = "all";
      els.catFilter.innerHTML = '<option value="all">全部类别</option>' +
        cats.map((cat) => '<option value="' + cat + '">' + cat + "（" + scoped.filter((d) => d.cat === cat).length + "）</option>").join("");
      els.catFilter.value = state.catFilter;
    }
  }

  function modalFilteredDevices(filter = state.modalFilter || "all") {
    const brand = state.brandFilter || "all";
    const cat = state.catFilter || "all";
    const query = state.deviceQuery || "";
    return DEVICES.filter((d) =>
      (filter === "all" || d.type === filter) &&
      (brand === "all" || d.brand === brand) &&
      (cat === "all" || d.cat === cat) &&
      deviceMatchesQuery(d, query)
    );
  }

  function renderDeviceGrid(filter) {
    state.modalFilter = filter;
    $$(".modal-tabs button").forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.tabIndex = active ? 0 : -1;
    });

    const brand = state.brandFilter || "all";
    const cat = state.catFilter || "all";
    const query = state.deviceQuery || "";
    const list = modalFilteredDevices(filter);

    const html = [];
    let currentBrand = "";
    let currentCat = "";
    list.forEach((dev) => {
      if (dev.brand !== currentBrand) {
        const count = list.filter((d) => d.brand === dev.brand).length;
        const brandTitle = BRAND_ZH[dev.brand] && BRAND_ZH[dev.brand] !== dev.brand ? BRAND_ZH[dev.brand] + " · " + dev.brand : dev.brand;
        html.push('<div class="device-group"><span>' + brandTitle + "</span><i></i><b>" + count + "</b></div>");
        currentBrand = dev.brand;
        currentCat = "";
      }
      if (dev.cat !== currentCat) {
        const count = list.filter((d) => d.brand === dev.brand && d.cat === dev.cat).length;
        html.push('<div class="device-subgroup"><span>' + dev.cat + "</span><i></i><b>" + count + "</b></div>");
        currentCat = dev.cat;
      }
      html.push(
        '<button type="button" class="device-item' + (dev.id === state.deviceId ? " is-active" : "") +
        '" data-device="' + dev.id + '" title="' + dev.name + '">' +
        '<canvas width="320" height="220" aria-hidden="true"></canvas>' +
        "<strong>" + dev.name + "</strong>" +
        "<small>" + dev.cat + " · " + dev.desc + "</small>" +
        "</button>"
      );
    });
    if (!html.length) {
      const hasFilter = brand !== "all" || cat !== "all";
      const emptyText = query
        ? "没有找到匹配「" + escapeHtml(query) + "」的设备" + (hasFilter ? "，试试清空搜索或筛选。" : "，换个关键词试试。")
        : hasFilter
          ? "当前筛选条件下没有设备，清空筛选再看看。"
          : "暂时没有可选择的设备。";
      html.push('<div class="device-empty"><p>' + emptyText + '</p><button type="button" class="mini-btn" id="deviceClearFilters">清空搜索与筛选</button></div>');
    }
    els.deviceGrid.innerHTML = html.join("");

    const cards = Array.from(els.deviceGrid.querySelectorAll(".device-item"));
    cards.forEach((card, i) => {
      drawDeviceThumb(card.querySelector("canvas"), list[i], true);
    });
    if (deviceThumbObserver) { deviceThumbObserver.disconnect(); deviceThumbObserver = null; }
    const loadCard = (card, dev) => {
      if (!card || !dev || dev.kind !== "photo") return;
      ensureDeviceThumb(dev.id).then((img) => {
        if (!img || !card.isConnected) return;
        const c = card.querySelector("canvas");
        if (c) drawDeviceThumb(c, dev, true);
        if (state.deviceId === dev.id && els.deviceCardCanvas) renderDeviceCard();
      }).catch(() => {});
    };
    if ("IntersectionObserver" in window) {
      deviceThumbObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target;
          const idx = cards.indexOf(card);
          if (idx >= 0) loadCard(card, list[idx]);
          if (deviceThumbObserver) deviceThumbObserver.unobserve(card);
        });
      }, { root: null, rootMargin: "240px 0px" });
      cards.forEach((card) => deviceThumbObserver.observe(card));
    } else {
      cards.forEach((card, i) => loadCard(card, list[i]));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Export                                                             */
  /* ------------------------------------------------------------------ */

  function computeOutput() {
    if (!state.img) return { w: 0, h: 0, capped: false };
    const nw = state.img.naturalWidth;
    const nh = state.img.naturalHeight;
    let w = state.size === "original" ? nw : Math.min(Number(state.size) || nw, nw);
    let capped = false;
    const layout = effectiveLayout();
    if (layout === "cutout") {
      // 透明抠图：画布比例就是设备机身比例；手机固定竖机身，相机跟随模板方向
      const dev = currentDevice();
      const aspect = dev.type === "phone" ? (dev.aspect || 0.46) : (dev.bodyAspect || 1);
      const sectionPortrait = dev.type !== "phone" && isPortraitPhoto();
      const ratio = sectionPortrait ? 1 / aspect : aspect;
      if (state.isVideo) {
        const vLimit = Number(state.videoWidth) || 0;
        if (vLimit > 0 && w > vLimit) w = vLimit;
      }
      let h = Math.max(2, Math.round(w / ratio));
      if (w > MAX_EXPORT_DIM || h > MAX_EXPORT_DIM || w * h > MAX_EXPORT_PIXELS) {
        const f = Math.min(MAX_EXPORT_DIM / w, MAX_EXPORT_DIM / h, Math.sqrt(MAX_EXPORT_PIXELS / (w * h)));
        w = Math.max(2, Math.floor(w * f));
        h = Math.max(2, Math.round(w / ratio));
        capped = true;
      }
      if (state.isVideo) {
        w = Math.max(2, w - (w % 2));
        h = Math.max(2, h - (h % 2));
      }
      return { w, h, capped };
    }
    const film = filmForLayout(layout);
    const cardAspect = CARD_LAYOUT_ASPECT[layout] || 0;
    const fixedAspect = film
      ? film.aspect
      : cardAspect
        ? cardAspect
        : (state.ratio === "custom"
          ? Math.max(0.2, Math.min(5, Number(state.settings.customRatioW) / Math.max(1, Number(state.settings.customRatioH))))
          : (RATIO_VALUES[state.ratio] || null));

    const outputHeight = (width) => fixedAspect
      ? Math.max(2, Math.round(width / fixedAspect))
      : 2 * Math.round((width * nh) / nw);

    if (state.isVideo) {
      // 视频默认保持上传时的原始帧尺寸（不折半/不降采样）；若在「视频宽度」里选了较小尺寸才按比例缩小
      const vLimit = Number(state.videoWidth) || 0;
      if (vLimit > 0 && w > vLimit) w = vLimit;
    }

    if (state.isVideo && !fixedAspect) {
      const vh = 2 * Math.round((w * nh) / nw);
      return { w: Math.max(2, 2 * Math.round(w / 2)), h: Math.max(2, vh), capped: false };
    }

    let h = outputHeight(w);
    if (h > MAX_EXPORT_DIM || w * h > MAX_EXPORT_PIXELS) {
      const f = Math.min(MAX_EXPORT_DIM / h, Math.sqrt(MAX_EXPORT_PIXELS / (w * h)));
      w = Math.max(1, Math.floor(w * f));
      h = outputHeight(w);
      capped = true;
    }

    const spec = FRAME_STYLES[state.settings.wmStyle];
    if (spec && layout !== "cutout") {
      const p = spec.pad * framePadScale();
      const innerW = w;
      const innerH = h;
      w = Math.max(16, Math.round(innerW * (1 + 2 * p)));
      h = Math.max(16, Math.round(innerH + innerW * (2 * p + spec.bar)));
      if (w > MAX_EXPORT_DIM || h > MAX_EXPORT_DIM || w * h > MAX_EXPORT_PIXELS) {
        const f = Math.min(MAX_EXPORT_DIM / w, MAX_EXPORT_DIM / h, Math.sqrt(MAX_EXPORT_PIXELS / (w * h)));
        w = Math.max(2, Math.floor(w * f));
        h = Math.max(2, Math.floor(h * f));
        capped = true;
      }
    }
    if (state.isVideo) {
      // 视频编码要求偶数尺寸：在计算阶段就取偶，保证界面标注 / 提示与实际导出逐像素一致
      w = Math.max(2, w - (w % 2));
      h = Math.max(2, h - (h % 2));
    }
    return { w, h, capped };
  }

  function makeFileName(ext) {
    const base = (state.name || "photo").replace(/\.[^.]+$/, "").replace(/[\\/:*?"<>|]+/g, "_").slice(0, 80);
    return base + "-framed." + ext;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function isAppleMobile() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  let saveSheetUrl = "";

  function closeSaveSheet() {
    if (!els.saveSheet || els.saveSheet.hidden) return;
    els.saveSheet.hidden = true;
    if (saveSheetUrl) {
      URL.revokeObjectURL(saveSheetUrl);
      saveSheetUrl = "";
    }
    els.saveSheetImage.removeAttribute("src");
    els.saveSheetDownload.removeAttribute("href");
    document.body.classList.remove("modal-open");
  }

  function showSaveSheet(blob, filename) {
    if (!els.saveSheet) return;
    closeSaveSheet();
    saveSheetUrl = URL.createObjectURL(blob);
    els.saveSheetImage.src = saveSheetUrl;
    els.saveSheetDownload.href = saveSheetUrl;
    els.saveSheetDownload.download = filename;
    els.saveSheet.hidden = false;
    document.body.classList.add("modal-open");
  }

  async function saveImage(blob, filename, allowFree = false) {
    if (PAID_ENABLED && !IS_PRO && !allowFree) throw new Error("请先解锁完整版");
    if (isAppleMobile()) {
      if (navigator.canShare && typeof File === "function") {
        try {
          const file = new File([blob], filename, { type: blob.type });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: "Backframe" });
            return "shared";
          }
        } catch (err) {
          if (err && err.name === "AbortError") return "cancelled";
        }
      }
      showSaveSheet(blob, filename);
      return "fallback";
    }
    downloadBlob(blob, filename);
    return "downloaded";
  }

  if (els.saveSheet) {
    els.saveSheetClose.addEventListener("click", closeSaveSheet);
    els.saveSheet.addEventListener("click", (event) => {
      if (event.target === els.saveSheet) closeSaveSheet();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSaveSheet();
    });
  }


  /* ------------------------------------------------------------------ */
  /* Paid upgrade                                                       */
  /* ------------------------------------------------------------------ */

  const PAY_CONFIG = window.BACKFRAME_PAY || {};
  const API_BASE = String(PAY_CONFIG.apiBase || "").replace(/\/$/, "");
  const API_FALLBACK = String(PAY_CONFIG.fallbackApiBase || "").replace(/\/$/, "");
  const REF_STORAGE_KEY = "bf_ref_code";
  function readRefCode() {
    try {
      const fromUrl = new URLSearchParams(location.search).get("ref");
      const code = String(fromUrl || localStorage.getItem(REF_STORAGE_KEY) || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
      if (code && fromUrl) localStorage.setItem(REF_STORAGE_KEY, code);
      return code;
    } catch (e) { return ""; }
  }
  async function captureReferral() {
    const link = new URLSearchParams(location.search).get('ref');
    if (!link) return;
    const code = readRefCode();
    if (!code) return;
    try {
      if (sessionStorage.getItem('bf_ref_click') === code) return;
      await payApi('/referral/resolve', { body: { code } });
      sessionStorage.setItem('bf_ref_click', code);
    } catch (e) {}
  }
  const payEl = (id) => document.getElementById(id);
  let authToken = (() => { try { return localStorage.getItem("bf_auth_token") || ""; } catch (e) { return ""; } })();
  let authUser = null;
  const EMAIL_CODE_ENABLED = !!PAY_CONFIG.emailCode;
  let verticalSampling = false;
  let authMode = "login";
  let codeCountdownTimer = 0;
  let codeCountdownLeft = 0;
  let selectedPlan = null;
  let payPolling = 0;
  let payIntent = "";

  function payRequest(base, path, options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    return fetch(base + path, {
      method: options.method || "POST",
      headers: Object.assign({ "Content-Type": "application/json" }, options.headers || {}),
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: controller.signal
    }).then(async (response) => {
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(data.error || "支付服务暂时不可用");
        error.status = response.status;
        throw error;
      }
      return data;
    }).catch((error) => {
      if (error.name === "AbortError") {
        const timeout = new Error("账户服务响应超时，请稍后重试");
        timeout.name = "TimeoutError";
        throw timeout;
      }
      throw error;
    }).finally(() => clearTimeout(timer));
  }

  async function payApi(path, options = {}) {
    if (!API_BASE) throw new Error("支付服务未配置");
    const attempt = async (base) => payRequest(base, path, options);
    try {
      return await attempt(API_BASE);
    } catch (error) {
      if (error.status) throw error;
      if (API_FALLBACK) return attempt(API_FALLBACK);
      if (error.name === "TimeoutError") {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return attempt(API_BASE);
      }
      throw error;
    }
  }

  function payStatus(text, kind) {
    const node = payEl("paywallPayMsg");
    if (!node) return;
    node.textContent = text || "";
    node.style.color = kind === "ok" ? "#b8d29f" : "";
  }

  function authStatus(text, ok) {
    const node = payEl("paywallAuthMsg");
    if (!node) return;
    node.textContent = text || "";
    node.style.color = ok ? "#b8d29f" : "";
  }

  let resetCooldownTimer = 0;

  function resetStatus(text, ok) {
    const node = payEl("paywallResetMsg");
    if (!node) return;
    node.textContent = text || "";
    node.style.color = ok ? "#b8d29f" : "";
  }

  function showResetView(open) {
    const form = payEl("paywallAuthForm");
    const reset = payEl("paywallReset");
    const tabs = document.querySelector("#paywallAuth .paywall-tabs");
    const forgot = payEl("paywallForgot");
    if (form) form.hidden = !!open;
    if (reset) reset.hidden = !open;
    if (tabs) tabs.style.display = open ? "none" : "";
    if (forgot) forgot.hidden = !!open || authMode !== "login";
    if (open) {
      const email = payEl("paywallEmail");
      const resetEmail = payEl("paywallResetEmail");
      if (email && resetEmail && !resetEmail.value) resetEmail.value = email.value.trim();
      const resetPassword = payEl("paywallResetPassword");
      if (resetPassword) resetPassword.value = "";
      resetStatus("");
    }
  }

  async function sendResetCode() {
    const emailInput = payEl("paywallResetEmail");
    const btn = payEl("paywallResetSend");
    const email = (emailInput && emailInput.value || "").trim();
    if (!email) { resetStatus("请先填写注册邮箱"); return; }
    if (btn) btn.disabled = true;
    resetStatus("正在发送重置验证码…");
    try {
      await payApi("/auth/send-reset-code", { body: { email } });
      resetStatus("如果该邮箱已注册，验证码已发送，请查收邮箱。10 分钟内有效。", true);
      let left = 60;
      if (btn) btn.textContent = left + " 秒后重发";
      window.clearInterval(resetCooldownTimer);
      resetCooldownTimer = window.setInterval(() => {
        left -= 1;
        if (left <= 0) {
          window.clearInterval(resetCooldownTimer);
          resetCooldownTimer = 0;
          if (btn) { btn.disabled = false; btn.textContent = "发送验证码"; }
        } else if (btn) {
          btn.textContent = left + " 秒后重发";
        }
      }, 1000);
    } catch (error) {
      resetStatus(error.message);
      if (btn) btn.disabled = false;
    }
  }

  async function submitReset() {
    const email = (payEl("paywallResetEmail")?.value || "").trim();
    const code = (payEl("paywallResetCode")?.value || "").trim();
    const password = payEl("paywallResetPassword")?.value || "";
    const btn = payEl("paywallResetSubmit");
    if (!email) { resetStatus("请填写注册邮箱"); return; }
    if (!code) { resetStatus("请填写邮箱验证码"); return; }
    if (password.length < 8) { resetStatus("新密码至少 8 位"); return; }
    if (btn) { btn.disabled = true; btn.textContent = "重置中…"; }
    try {
      await payApi("/auth/reset-password", { body: { email, code, password } });
      const loginEmail = payEl("paywallEmail");
      if (loginEmail) loginEmail.value = email;
      setAuthMode("login");
      showResetView(false);
      authStatus("密码已重置，请用新密码登录。", true);
      resetStatus("");
    } catch (error) {
      resetStatus(error.message);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "重置密码"; }
    }
  }

  function setAuthMode(mode) {
    authMode = mode;
    showResetView(false);
    const forgot = payEl("paywallForgot");
    if (forgot) forgot.hidden = mode !== "login";
    const login = payEl("paywallTabLogin");
    const reg = payEl("paywallTabRegister");
    if (login) { login.classList.toggle("is-active", mode === "login"); login.setAttribute("aria-selected", mode === "login" ? "true" : "false"); }
    if (reg) { reg.classList.toggle("is-active", mode === "register"); reg.setAttribute("aria-selected", mode === "register" ? "true" : "false"); }
    const submit = payEl("paywallAuthSubmit");
    if (submit) submit.textContent = mode === "login" ? "登录" : "注册并登录";
    const pwd = payEl("paywallPassword");
    if (pwd) pwd.autocomplete = mode === "login" ? "current-password" : "new-password";
    const codeRow = payEl("paywallCodeRow");
    if (codeRow) codeRow.hidden = mode !== "register" || !EMAIL_CODE_ENABLED;
    const refRow = payEl("paywallRefRow");
    if (refRow) refRow.hidden = false;
    const refInput = payEl("paywallRefCode");
    if (refInput && !refInput.value) refInput.value = readRefCode();
    if (mode !== "register") {
      window.clearInterval(codeCountdownTimer);
      codeCountdownTimer = 0;
      const sendBtn = payEl("paywallSendCode");
      if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "发送验证码"; }
      const code = payEl("paywallCode");
      if (code) code.value = "";
    }
    authStatus("");
  }

  function showPaywallView(view) {
    const auth = payEl("paywallAuth");
    const member = payEl("paywallMember");
    if (auth) auth.hidden = view !== "auth";
    if (member) member.hidden = view === "auth";
    const lead = payEl("paywallLead");
    if (lead) lead.textContent = view === "auth"
      ? "登录后购买，权限跟随账户；换手机、换电脑登录同一账号即可恢复。"
      : "付款后立即解锁全尺寸、无水印导出；换设备登录同一账户自动恢复。";
  }

  function setMemberState(user) {
    authUser = user || null;
    const referralEntry=payEl('checkoutRefCode');
    if(referralEntry){referralEntry.value=user?.ref_code || readRefCode();referralEntry.readOnly=!!user?.ref_code;}
    const emailNode = payEl("paywallMemberEmail");
    if (emailNode) emailNode.textContent = (user && user.email) || "";
    const accountBtn = document.querySelector(".account-btn span");
    if (accountBtn) accountBtn.textContent = user ? "账户" : "登录";
    if (typeof updateExportMeta === "function" && state.img) updateExportMeta();
  }

  async function loadProduct() {
    const priceNode = payEl("paywallPrice");
    const nameNode = payEl("paywallPlanName");
    try {
      const data = await payApi("/product", { method: "GET" });
      const options = Array.isArray(data.options) ? data.options : [];
      selectedPlan = options[0] || null;
      if (priceNode) priceNode.textContent = selectedPlan ? "¥" + Number(selectedPlan.price).toFixed(2) : "¥--";
      if (nameNode) nameNode.textContent = selectedPlan ? (selectedPlan.display_name || "一次性买断") + " · 付款后自动解锁" : "支付宝后台暂无可用套餐";
    } catch (error) {
      if (priceNode) priceNode.textContent = "¥--";
      if (nameNode) nameNode.textContent = error.message;
      selectedPlan = null;
    }
  }

  async function loadMe() {
    if (!authToken) return null;
    try {
      const data = await payApi("/auth/me", { method: "GET", headers: { Authorization: "Bearer " + authToken } });
      setMemberState(data.user || null);
      return data.user || null;
    } catch (error) {
      localStorage.removeItem("bf_auth_token");
      authToken = "";
      setMemberState(null);
      return null;
    }
  }

  function showUnlocked() {
    const box = payEl("paywallUnlocked");
    const buy = payEl("paywallBuyBox");
    const state = payEl("paywallMemberState");
    if (box) box.hidden = false;
    if (buy) buy.hidden = true;
    if (state) { state.textContent = "已解锁"; state.classList.add("ok"); }
  }

  function showBuyBox() {
    const box = payEl("paywallUnlocked");
    const buy = payEl("paywallBuyBox");
    const state = payEl("paywallMemberState");
    if (box) box.hidden = true;
    if (buy) buy.hidden = false;
    if (state) {
      const left = Number(authUser && authUser.free_exports_remaining || 0);
      state.textContent = left > 0 ? "未解锁 · 邀请码免费导出剩余 " + left + " 次" : "未解锁";
      state.classList.remove("ok");
    }
  }

  async function unlockPro() {
    IS_PRO = true;
    try { localStorage.setItem("backframe_license", "1"); } catch (e) {}
    const upgrade = document.getElementById("upgradeBtn");
    if (upgrade) upgrade.hidden = true;
    showUnlocked();
    if (payPolling) { clearInterval(payPolling); payPolling = 0; }
    updateExportMeta();
    showToast("完整版已解锁，现在可以导出全尺寸无水印成片。");
    setTimeout(() => closePaywall(), 900);
  }

  async function checkEntitlement(fresh = false) {
    if (!authToken) { showPaywallView("auth"); return; }
    try {
      const data = await payApi("/entitlement", { body: { token: authToken, fresh: !!fresh } });
      if (data.granted) { await unlockPro(); return; }
      showBuyBox();
      await loadProduct();
    } catch (error) {
      payStatus(error.message);
    }
  }

  async function openMember(user) {
    setMemberState(user);
    showPaywallView("member");
    if (user && user.entitled) { await unlockPro(); return; }
    if (IS_PRO) { showUnlocked(); return; }
    showBuyBox();
    await loadProduct();
    await checkEntitlement(true);
  }

  async function openPaywall() {
    if (!PAID_ENABLED) return;
    const modal = payEl("paywall");
    if (!modal) return;
    if (payPolling) { clearInterval(payPolling); payPolling = 0; }
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const close = payEl("paywallClose");
    if (close) close.focus({ preventScroll: true });
    authStatus("");
    payStatus("");

    if (IS_PRO) {
      const user = await loadMe();
      setMemberState(user);
      showPaywallView("member");
      showUnlocked();
      return;
    }
    if (authToken) {
      const user = await loadMe();
      if (user) { await openMember(user); return; }
    }
    setAuthMode("login");
    showPaywallView("auth");
  }

  function closePaywall() {
    const modal = payEl("paywall");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (payPolling) { clearInterval(payPolling); payPolling = 0; }
  }

  function startCodeCountdown() {
    const sendBtn = payEl("paywallSendCode");
    if (!sendBtn) return;
    window.clearInterval(codeCountdownTimer);
    codeCountdownLeft = 60;
    sendBtn.disabled = true;
    sendBtn.textContent = codeCountdownLeft + "s";
    codeCountdownTimer = window.setInterval(() => {
      codeCountdownLeft -= 1;
      if (codeCountdownLeft <= 0) {
        window.clearInterval(codeCountdownTimer);
        codeCountdownTimer = 0;
        sendBtn.disabled = false;
        sendBtn.textContent = "发送验证码";
      } else {
        sendBtn.textContent = codeCountdownLeft + "s";
      }
    }, 1000);
  }

  async function sendCodeEmail() {
    const emailInput = payEl("paywallEmail");
    const sendBtn = payEl("paywallSendCode");
    const email = (emailInput && emailInput.value || "").trim();
    if (!email) { authStatus("请先填写邮箱"); return; }
    if (sendBtn) sendBtn.disabled = true;
    authStatus("正在发送验证码…");
    try {
      await payApi("/auth/send-code", { body: { email } });
      authStatus("验证码已发送，请查看邮箱。10 分钟内有效。");
      startCodeCountdown();
    } catch (error) {
      authStatus(error.message);
      if (sendBtn) sendBtn.disabled = false;
    }
  }

  async function submitAuth() {
    const emailInput = payEl("paywallEmail");
    const passwordInput = payEl("paywallPassword");
    const submit = payEl("paywallAuthSubmit");
    const email = (emailInput && emailInput.value || "").trim();
    const password = (passwordInput && passwordInput.value) || "";
    const codeInput = payEl("paywallCode");
    const code = EMAIL_CODE_ENABLED && authMode === "register" ? (codeInput && codeInput.value || "").trim() : "";
    const refInput = payEl("paywallRefCode");
    const refCode = refInput ? refInput.value.trim() : readRefCode();
    authStatus("");
    if (!email || !password) { authStatus("请填写邮箱和密码"); return; }
    if (EMAIL_CODE_ENABLED && authMode === "register" && !code) { authStatus("请填写邮箱验证码"); return; }
    if (submit) { submit.disabled = true; submit.textContent = authMode === "login" ? "登录中…" : "注册中…"; }
    authStatus("正在连接账户服务，请稍候…");
    try {
      const path = authMode === "login" ? "/auth/login" : "/auth/register";
      const data = await payApi(path, { body: authMode === "register" ? { email, password, code, ref_code: refCode } : { email, password, ref_code: refCode } });
      localStorage.setItem(REF_STORAGE_KEY,data.user?.ref_code || '');
      authToken = data.token;
      localStorage.setItem("bf_auth_token", authToken);
      localStorage.setItem("bf_auth_user", JSON.stringify(data.user || {}));
      setMemberState(data.user || null);
      showPaywallView("member");
      authStatus("");
      showToast("登录成功，正在读取账户权限…");
      if (submit) { submit.disabled = false; submit.textContent = authMode === "login" ? "登录" : "注册并登录"; }
      await openMember(data.user || null);
    } catch (error) {
      authStatus(error.message);
      if (submit) { submit.disabled = false; submit.textContent = authMode === "login" ? "登录" : "注册并登录"; }
    }
  }

  async function startPay() {
    if (!authToken) { setAuthMode("login"); showPaywallView("auth"); return; }
    if (!selectedPlan) { await loadProduct(); }
    if (!selectedPlan) { payStatus("支付宝后台还没有可用套餐"); return; }
    payStatus("正在创建支付宝订单…");
    const payBtn = payEl("paywallPay");
    if (payBtn) payBtn.disabled = true;
    try {
      if (!payIntent) payIntent = "intent_" + Date.now() + "_" + Math.random().toString(36).slice(2, 9);
      const refEntry=payEl('checkoutRefCode');
      const data = await payApi("/checkout", { body: { token: authToken, intent_id: payIntent, sku_id: selectedPlan.sku_id, ref_code: authUser?.ref_code || (refEntry ? refEntry.value.trim() : readRefCode()) } });
      if (data.order_id) { try {localStorage.setItem('bf_ref_check_order',data.order_id);} catch {} }
      if (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        window.location.href = data.purchase_url;
        return;
      }
      const qr = payEl("paywallQr");
      const img = payEl("paywallQrImg");
      const link = payEl("paywallQrLink");
      if (img) {
        const qrData = data.purchase_url || data.purchase_qr_code || "";
        img.src = qrData ? API_BASE + "/qr?data=" + encodeURIComponent(qrData) : "";
      }
      if (link) link.href = data.purchase_url || "#";
      if (qr) qr.hidden = false;
      payStatus("请用支付宝扫码，付款后页面会自动解锁。");
      if (!payPolling) payPolling = setInterval(async () => {
        try {
          void syncReferralOrder();
          const ent = await payApi("/entitlement", { body: { token: authToken, fresh: true } });
          if (ent.granted) await unlockPro();
        } catch (e) {}
      }, 5000);
    } catch (error) {
      payStatus(error.message);
    } finally {
      if (payBtn) payBtn.disabled = false;
    }
  }

  let lastRefCheck=0;
  async function syncReferralOrder() {
    try { const id=localStorage.getItem('bf_ref_check_order'); if(!id || !authToken || Date.now()-lastRefCheck<15000)return;
      lastRefCheck=Date.now();const r=await payApi('/order-status',{body:{token:authToken,order_id:id}});
      if(r.status==='PAID'||r.status==='REFUNDED')localStorage.removeItem('bf_ref_check_order');
    }catch{} // Bookkeeping never blocks paid access. Admin can reconcile independently.
  }
  async function restoreAuth() {
    if (!authToken) {
      const accountSpan = document.querySelector(".account-btn span");
      if (accountSpan) accountSpan.textContent = "登录";
      return;
    }
    const user = await loadMe();
    if (!user) return;
    void syncReferralOrder();
    if (user.entitled) { await unlockPro(); return; }
    try {
      const ent = await payApi("/entitlement", { body: { token: authToken } });
      if (ent.granted) await unlockPro();
    } catch (e) {}
  }

  async function logoutAccount() {
    try {
      localStorage.removeItem("bf_auth_token");
      localStorage.removeItem("bf_auth_user");
      localStorage.removeItem("backframe_license");
    } catch (e) {}
    authToken = "";
    authUser = null;
    IS_PRO = false;
    setMemberState(null);
    window.location.reload();
  }

  function drawFreeWatermark(ctx, w, h) {
    const pad = Math.max(14, Math.round(w * 0.035));
    const size = Math.max(12, Math.round(w * 0.018));
    ctx.save();
    ctx.font = "500 " + size + "px 'Helvetica Neue', Arial, sans-serif";
    ctx.textBaseline = "bottom";
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
    ctx.fillText("免费试用版", pad + 1, h - pad + 1);
    ctx.fillStyle = "rgba(255, 245, 228, 0.82)";
    ctx.fillText("免费试用版", pad, h - pad);
    ctx.restore();
  }

  async function consumeFreeExport() {
    if (!authToken) return false;
    const remaining = Number(authUser && authUser.free_exports_remaining || 0);
    if (remaining <= 0) return false;
    try {
      const data = await payApi("/free-exports/consume", { body: { token: authToken } });
      if (data.user) setMemberState(data.user);
      const left = data.remaining == null ? 0 : data.remaining;
      showToast(left > 0 ? "已使用邀请码免费导出，剩余 " + left + " 次。" : "已使用邀请码免费导出。");
      return true;
    } catch (error) {
      if (error && error.message) showToast(error.message, true);
      return false;
    }
  }

  async function refundFreeExport() {
    if (!authToken) return;
    try {
      const data = await payApi("/free-exports/refund", { body: { token: authToken } });
      if (data.user) setMemberState(data.user);
      showToast("本次免费导出未完成，额度已返还。");
    } catch (error) {}
  }

  async function exportImage() {
    if (!state.img || !state.cameraReady || state.busy) return;
    const kind = state.outKind || "photo";
    const videoExport = state.isVideo && kind === "video";
    if (state.isVideo) { try { getVideoAudioTracks(); } catch (e) {} }
    let freeExport = false;
    if (PAID_ENABLED && !IS_PRO) {
      freeExport = await consumeFreeExport();
      if (!freeExport) {
        showToast("完整版需要支付 ¥2.99 解锁后才能导出；填写博主邀请码可免费导出 1 张。", true);
        await openPaywall();
        return;
      }
    }
    state.busy = true;
    els.exportBtn.disabled = true;
    els.stageExportBtn.disabled = true;
    const busyText = videoExport ? "逐帧合成中…" : "正在生成…";
    els.exportLabel.textContent = busyText;
    els.stageExportLabel.textContent = busyText;
    els.stageLoader.hidden = false;
    els.exportBtn.setAttribute("aria-busy", "true");

    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    try {
      await ensureFontsLoaded();
      if (state.brandBadge) {
        await ensureBrandLogoLoaded(deviceBrandInfo(currentDevice()).brand);
      }
      if (videoExport) {
        const result = await renderVideoBlob();
        const savedVideo = await saveImage(result.blob, makeFileName(result.ext), freeExport);
        if (savedVideo === "cancelled") {
          if (freeExport) await refundFreeExport();
          return;
        }
        if (savedVideo === "fallback") {
          showToast("视频已生成，选择「存储到照片」即可保存。");
          return;
        }
        const codecLabel = { avc: "H.264", av1: "AV1", hevc: "HEVC", vp8: "VP8", vp9: "VP9" }[result.codec] || result.codec || "";
        const modeTag = result.mode === "software" ? " · 软件 H.264" : result.mode === "alpha" ? " · 透明底" : result.mode === "fallback" ? " · 兼容模式" : "";
        showToast("已导出 " + result.ext.toUpperCase() + " · " + numberFmt.format(result.out.w) + " × " + numberFmt.format(result.out.h) + " · " + result.dur.toFixed(1) + "s · " + formatBytes(result.blob.size) + (result.hasAudio ? " · 含音频" : "") + modeTag + (result.frames ? " · " + result.frames + "帧/" + result.fps + "fps" : "") + (codecLabel ? " · " + codecLabel : ""));
        return;
      }
      renderSource = state.img;
      let out = computeOutput();
      if (!IS_PRO && !freeExport && out.w > 1400) {
        const ratio = 1400 / out.w;
        out = { w: 1400, h: Math.max(2, Math.round(out.h * ratio)), capped: true };
      }
      const exportFormat = effectiveLayout() === "cutout" ? "png" : state.format;
      const mime = exportFormat === "png" ? "image/png" : "image/jpeg";
      if (mime === "image/png" && out.w * out.h > MAX_PNG_PIXELS) {
        const f = Math.sqrt(MAX_PNG_PIXELS / (out.w * out.h));
        out = { w: Math.max(2, Math.floor(out.w * f)), h: Math.max(2, Math.floor(out.h * f)), capped: true };
      }
      const ext = exportFormat === "png" ? "png" : "jpg";
      const quality = exportFormat === "jpeg" ? state.quality / 100 : undefined;
      let blob = null;
      let attempts = 0;

      while (attempts < 4) {
        attempts += 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(2, Math.round(out.w));
        canvas.height = Math.max(2, Math.round(out.h));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          out = { w: Math.max(2, Math.round(out.w * 0.78)), h: Math.max(2, Math.round(out.h * 0.78)), capped: true };
          continue;
        }
        drawComposite(ctx, out.w, out.h, state.settings);
        if (!IS_PRO && !freeExport) drawFreeWatermark(ctx, out.w, out.h);
        try {
          blob = await new Promise((resolve) => {
            canvas.toBlob((b) => resolve(b || null), mime, quality);
          });
        } catch (error) {
          blob = null;
        }
        if (blob) break;
        // 先释放失败画布的显存/内存再重试，避免移动端第二次 OOM
        canvas.width = 1;
        canvas.height = 1;
        if (attempts < 4) {
          const scale = IS_IOS ? 0.68 : 0.78;
          out = { w: Math.max(2, Math.round(out.w * scale)), h: Math.max(2, Math.round(out.h * scale)), capped: true };
          showToast("图片较大，正在自动压缩导出尺寸…");
          await new Promise((resolve) => setTimeout(resolve, IS_IOS ? 120 : 20));
        }
      }
      if (!blob) throw new Error("export failed");

      // EXIF 写回：JPEG 导出时把源照片的 EXIF 段接回成片（方向归正、尺寸改写、GPS 移除）
      if (exportFormat === "jpeg" && state.exif && state.exif.app1 && state.settings.exifWriteBack !== false) {
        try {
          const app1 = prepareExifApp1(state.exif.app1, out.w, out.h);
          if (app1) blob = await withJpegExif(blob, app1);
        } catch (e) { /* 写回失败不影响成片 */ }
      }

      const saved = await saveImage(blob, makeFileName(ext), freeExport);
      if (saved === "cancelled") {
        if (freeExport) await refundFreeExport();
        return;
      }
      if (saved === "fallback") {
        showToast("已生成，长按图片选择「存储到照片」即可保存。");
        return;
      }
      showToast(
        (saved === "shared" ? "已打开保存菜单，选择「存储图像」即可存到相册。" : "已导出 " + (exportFormat === "png" ? "PNG" : "JPEG") + " · ") +
        (saved === "shared" ? "" : numberFmt.format(out.w) + " × " + numberFmt.format(out.h) + " · " + formatBytes(blob.size))
      );
    } catch (err) {
      if (freeExport) await refundFreeExport();
      if (isExportCancelled(err)) {
        showToast("已取消导出。");
        return;
      }
      if (state.isVideo) showToast("视频导出失败：" + (err && err.message ? err.message : "请重试或换一个视频"), true);
      else showToast("导出失败：图片可能太大，或浏览器内存不足。请尝试较小的尺寸。", true);
    } finally {
      renderSource = null;
      state.busy = false;
      els.exportBtn.disabled = false;
      els.stageExportBtn.disabled = false;
      els.stageLoader.hidden = true;
      setExportProgress("正在生成");
      els.exportBtn.removeAttribute("aria-busy");
      updateExportMeta();
    }
  }

  /* ------------------------------------------------------------------ */
  /* 多格式再出：动图 GIF / 视频                                          */
  /* ------------------------------------------------------------------ */

  const VIDEO_MIMES = [
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4;codecs=avc1.4D401F,mp4a.40.2",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm"
  ];

  function pickVideoMime() {
    if (typeof MediaRecorder === "undefined") return "";
    for (const mime of VIDEO_MIMES) {
      try { if (MediaRecorder.isTypeSupported(mime)) return mime; } catch (e) {}
    }
    return "";
  }

  function nextTick() {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }

  function waitEvent(target, name, timeoutMs) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const done = (err) => {
        if (settled) return;
        settled = true;
        target.removeEventListener(name, onOk);
        target.removeEventListener("error", onErr);
        clearTimeout(timer);
        err ? reject(err) : resolve();
      };
      const onOk = () => done();
      const onErr = () => done(new Error(name + " failed"));
      const timer = setTimeout(() => done(new Error(name + " timeout")), timeoutMs || 12000);
      target.addEventListener(name, onOk);
      target.addEventListener("error", onErr);
    });
  }

  function setExportProgress(text) {
    if (!els.stageLoader) return;
    const span = els.stageLoader.querySelector("span");
    if (span) span.textContent = text;
  }

  function beginExportUI(text) {
    state.busy = true;
    state.cancelExport = false;
    els.exportBtn.disabled = true;
    els.stageExportBtn.disabled = true;
    els.exportLabel.textContent = text;
    els.stageExportLabel.textContent = text;
    els.stageLoader.hidden = false;
    setExportProgress(text);
    els.exportBtn.setAttribute("aria-busy", "true");
  }

  function endExportUI() {
    state.busy = false;
    state.cancelExport = false;
    els.exportBtn.disabled = false;
    els.stageExportBtn.disabled = false;
    els.stageLoader.hidden = true;
    setExportProgress("正在生成");
    els.exportBtn.removeAttribute("aria-busy");
    schedulePreview();
    updateExportMeta();
  }

  async function ensureExportRight() {
    if (!PAID_ENABLED || IS_PRO) return { ok: true, free: false };
    const free = await consumeFreeExport();
    if (!free) {
      showToast("完整版需要支付 ¥2.99 解锁后才能导出；填写博主邀请码可免费导出 1 张。", true);
      await openPaywall();
      return { ok: false, free: false };
    }
    return { ok: true, free: true };
  }

  function makeFrameCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(2, Math.round(w));
    c.height = Math.max(2, Math.round(h));
    c.naturalWidth = c.width;
    c.naturalHeight = c.height;
    return c;
  }

  /* ---------------- GIF 编码 ---------------- */

  function lzwEncode(indices, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    let dict = new Map();
    const bytes = [];
    let acc = 0;
    let accBits = 0;
    const emit = (code) => {
      acc |= code << accBits;
      accBits += codeSize;
      while (accBits >= 8) {
        bytes.push(acc & 255);
        acc >>>= 8;
        accBits -= 8;
      }
    };
    emit(clearCode);
    let prefix = indices[0] || 0;
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      const found = dict.get(key);
      if (found !== undefined) { prefix = found; continue; }
      emit(prefix);
      if (nextCode < 4096) {
        dict.set(key, nextCode++);
        if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
      } else {
        emit(clearCode);
        dict = new Map();
        nextCode = eoiCode + 1;
        codeSize = minCodeSize + 1;
      }
      prefix = k;
    }
    emit(prefix);
    emit(eoiCode);
    if (accBits > 0) bytes.push(acc & 255);
    const out = [];
    for (let i = 0; i < bytes.length; i += 255) {
      const n = Math.min(255, bytes.length - i);
      out.push(n);
      for (let j = 0; j < n; j++) out.push(bytes[i + j]);
    }
    out.push(0);
    return out;
  }

  function gifHeader(w, h, palette) {
    const out = [0x47, 0x49, 0x46, 0x38, 0x39, 0x61];
    out.push(w & 255, (w >> 8) & 255, h & 255, (h >> 8) & 255);
    out.push(0xf7, 0x00, 0x00);
    for (let i = 0; i < 256; i++) {
      out.push(palette[i * 3] || 0, palette[i * 3 + 1] || 0, palette[i * 3 + 2] || 0);
    }
    out.push(0x21, 0xff, 0x0b, 0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30, 0x03, 0x01, 0x00, 0x00, 0x00);
    return out;
  }

  function gifFrame(w, h, indices, delayCs, transparent) {
    // 透明 GIF：使用 disposal=2（每帧后恢复背景）+ 透明色索引 255，避免上一帧残留
    const packed = transparent ? 0x09 : 0x04;
    const transIndex = transparent ? 0xff : 0x00;
    const out = [0x21, 0xf9, 0x04, packed, delayCs & 255, (delayCs >> 8) & 255, transIndex, 0x00];
    out.push(0x2c, 0x00, 0x00, 0x00, 0x00, w & 255, (w >> 8) & 255, h & 255, (h >> 8) & 255, 0x00);
    out.push(8);
    const body = lzwEncode(indices, 8);
    for (let i = 0; i < body.length; i++) out.push(body[i]);
    return out;
  }

  function buildGifPalette(rgba, maxColors, skipTransparent = false) {
    const total = Math.floor(rgba.length / 4);
    const step = Math.max(1, Math.floor(total / 20000));
    const samples = [];
    for (let i = 0; i < total; i += step) {
      const j = i * 4;
      if (skipTransparent && rgba[j + 3] < 128) continue;
      samples.push([rgba[j], rgba[j + 1], rgba[j + 2]]);
    }
    if (!samples.length) samples.push([0, 0, 0]);
    let boxes = [samples];
    while (boxes.length < maxColors) {
      let bestIdx = -1;
      let bestScore = 0;
      let bestCh = 0;
      for (let i = 0; i < boxes.length; i++) {
        const box = boxes[i];
        if (box.length < 2) continue;
        let rmin = 255, rmax = 0, gmin = 255, gmax = 0, bmin = 255, bmax = 0;
        for (let k = 0; k < box.length; k++) {
          const p = box[k];
          if (p[0] < rmin) rmin = p[0];
          if (p[0] > rmax) rmax = p[0];
          if (p[1] < gmin) gmin = p[1];
          if (p[1] > gmax) gmax = p[1];
          if (p[2] < bmin) bmin = p[2];
          if (p[2] > bmax) bmax = p[2];
        }
        const rr = rmax - rmin;
        const gr = gmax - gmin;
        const br = bmax - bmin;
        const ch = rr >= gr ? (rr >= br ? 0 : 2) : (gr >= br ? 1 : 2);
        const range = ch === 0 ? rr : ch === 1 ? gr : br;
        const score = range * Math.sqrt(box.length);
        if (score > bestScore) { bestScore = score; bestIdx = i; bestCh = ch; }
      }
      if (bestIdx < 0 || bestScore <= 0) break;
      const box = boxes[bestIdx];
      box.sort((a, b) => a[bestCh] - b[bestCh]);
      const mid = box.length >> 1;
      boxes.splice(bestIdx, 1, box.slice(0, mid), box.slice(mid));
    }
    const palette = new Uint8Array(768);
    boxes.forEach((box, i) => {
      let r = 0, g = 0, b = 0;
      for (let k = 0; k < box.length; k++) {
        r += box[k][0];
        g += box[k][1];
        b += box[k][2];
      }
      const n = Math.max(1, box.length);
      palette[i * 3] = Math.round(r / n);
      palette[i * 3 + 1] = Math.round(g / n);
      palette[i * 3 + 2] = Math.round(b / n);
    });
    return { palette, size: Math.min(256, boxes.length) || 1 };
  }

  function makeGifMapper(palette, size) {
    const cache = new Int16Array(32768).fill(-1);
    return (r, g, b) => {
      const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      const hit = cache[key];
      if (hit >= 0) return hit;
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i < size; i++) {
        const dr = r - palette[i * 3];
        const dg = g - palette[i * 3 + 1];
        const db = b - palette[i * 3 + 2];
        const d = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11;
        if (d < bestD) { bestD = d; best = i; }
      }
      cache[key] = best;
      return best;
    };
  }

  function indexPixels(rgba, map, transparent = false) {
    const n = Math.floor(rgba.length / 4);
    const out = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const j = i * 4;
      if (transparent && rgba[j + 3] < 128) {
        out[i] = 255;
        continue;
      }
      out[i] = map(rgba[j], rgba[j + 1], rgba[j + 2]);
    }
    return out;
  }

  /* ---------------- 动图导出 ---------------- */

  async function exportAnimation() {
    if (!state.img || state.busy) return;
    if (!outKindAvailable("gif")) {
      showToast("动图导出需要先放入视频或动图。", true);
      return;
    }
    const gate = await ensureExportRight();
    if (!gate.ok) return;
    beginExportUI("正在生成动图…");
    let framesDone = 0;
    const prevPreviewImg = state.previewImg;
    try {
      await ensureFontsLoaded();
      const size = gifOutputSize();
      const W = size.w;
      const H = size.h;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const fps = Math.max(2, Number(state.gifFps) || 10);
      const delay = Math.max(2, Math.round(100 / fps));
      const maxFrames = 240;
      const spanSec = Math.max(0, Number(state.gifSpan) || 0); // 0 = 全部
      const indicesFrames = [];
      let palette = null;
      let mapper = null;
      const transparent = effectiveLayout() === "cutout";

      const pushFrame = () => {
        const data = ctx.getImageData(0, 0, W, H).data;
        if (!mapper) {
          const p = buildGifPalette(data, transparent ? 255 : 256, transparent);
          palette = p.palette;
          mapper = makeGifMapper(palette, p.size);
        }
        indicesFrames.push(indexPixels(data, mapper, transparent));
        framesDone += 1;
      };

      if (state.isVideo && state.videoEl) {
        const video = state.videoEl;
        if (video.readyState < 2) await waitEvent(video, "loadeddata", 8000).catch(() => {});
        stopVideoLoop();
        video.pause();
        const wasExporting = state.videoExporting;
        const startAt = Math.max(0, Number(state.videoStart) || 0);
        const win = Math.max(0.1, (Number(state.videoEnd) || 0) - startAt);
        const duration = Math.min(win, spanSec || Infinity);
        const total = Math.max(1, Math.min(maxFrames, Math.round(duration * fps)));
        const proxy = makeFrameCanvas(video.videoWidth || W, video.videoHeight || H);
        const pctx = proxy.getContext("2d");
        state.videoExporting = true;
        for (let i = 0; i < total; i++) {
          if (state.cancelExport) throw exportCancelledError();
          const t = Math.min(Math.max(startAt, startAt + duration - 0.04), startAt + i / fps);
          await seekVideo(t);
          pctx.clearRect(0, 0, proxy.width, proxy.height);
          pctx.drawImage(video, 0, 0, proxy.width, proxy.height);
          state.previewImg = proxy;
          drawComposite(ctx, W, H, state.settings);
          pushFrame();
          setExportProgress("动图 " + framesDone + " / " + total);
          if (i % 3 === 0) await nextTick();
        }
        state.videoExporting = wasExporting;
      } else {
        const file = state.gifFile;
        if (!file) throw new Error("no source");
        if (typeof window.ImageDecoder === "undefined") {
          throw new Error("当前浏览器不支持读取动图帧，请改用视频或换一台设备。");
        }
        const buffer = await file.arrayBuffer();
        const openDecoder = () => new window.ImageDecoder({ data: new Uint8Array(buffer.slice(0)), type: file.type || "image/gif", preferAnimation: true });
        // 先扫一遍所有帧采样颜色，生成跨帧共享调色板，避免后续帧颜色被第一帧调色板带偏
        const sampleDec = openDecoder();
        if (sampleDec.tracks && sampleDec.tracks.ready) await sampleDec.tracks.ready;
        const sampleTrack = sampleDec.tracks.selectedTrack;
        const sampleCount = Math.max(1, sampleTrack ? sampleTrack.frameCount : 1);
        const paletteStride = Math.max(1, Math.ceil((W * H) / 4000));
        const paletteSamples = [];
        for (let i = 0; i < sampleCount; i++) {
          if (state.cancelExport) throw exportCancelledError();
          const result = await sampleDec.decode({ frameIndex: i });
          const image = result.image;
          const sw = image.displayWidth || image.codedWidth || W;
          const sh = image.displayHeight || image.codedHeight || H;
          const sc = document.createElement("canvas");
          sc.width = sw;
          sc.height = sh;
          const sctx = sc.getContext("2d", { willReadFrequently: true });
          sctx.drawImage(image, 0, 0, sw, sh);
          if (typeof image.close === "function") image.close();
          const sd = sctx.getImageData(0, 0, sw, sh).data;
          for (let p = 0; p < sw * sh; p += paletteStride) {
            const j = p * 4;
            if (transparent && sd[j + 3] < 128) continue;
            paletteSamples.push(sd[j], sd[j + 1], sd[j + 2], sd[j + 3]);
          }
          if (i % 5 === 0) await nextTick();
        }
        if (typeof sampleDec.close === "function") sampleDec.close();
        if (paletteSamples.length) {
          const p = buildGifPalette(new Uint8ClampedArray(paletteSamples), transparent ? 255 : 256, transparent);
          palette = p.palette;
          mapper = makeGifMapper(palette, p.size);
        }
        const decoder = openDecoder();
        if (decoder.tracks && decoder.tracks.ready) await decoder.tracks.ready;
        const track = decoder.tracks.selectedTrack;
        const srcCount = Math.max(1, track ? track.frameCount : 1);
        const outLimit = Math.max(1, spanSec ? Math.min(maxFrames, Math.round(spanSec * fps)) : maxFrames);
        const proxy = makeFrameCanvas(W, H);
        // 按目标帧率 / 时长重采样：源 GIF 每一帧按自身显示时长累计成时间轴，到采样时刻就输出当前帧
        const step = 1 / fps;
        let accEnd = 0;
        let nextSampleAt = 0;
        for (let i = 0; i < srcCount && framesDone < outLimit; i++) {
          if (state.cancelExport) throw exportCancelledError();
          const result = await decoder.decode({ frameIndex: i });
          const image = result.image;
          const frameDur = image.duration ? image.duration / 1e6 : 0;
          accEnd += frameDur > 0 ? frameDur : step;
          const sw = image.displayWidth || image.codedWidth || W;
          const sh = image.displayHeight || image.codedHeight || H;
          if (proxy.width !== sw || proxy.height !== sh) {
            proxy.width = sw;
            proxy.height = sh;
            proxy.naturalWidth = sw;
            proxy.naturalHeight = sh;
          }
          const pctx = proxy.getContext("2d");
          pctx.clearRect(0, 0, proxy.width, proxy.height);
          pctx.drawImage(image, 0, 0, proxy.width, proxy.height);
          if (typeof image.close === "function") image.close();
          state.previewImg = proxy;
          let emitted = false;
          while (nextSampleAt < accEnd - 1e-6 && framesDone < outLimit && (!spanSec || nextSampleAt < spanSec - 1e-6)) {
            drawComposite(ctx, W, H, state.settings);
            pushFrame();
            emitted = true;
            nextSampleAt += step;
          }
          if (emitted) setExportProgress("动图 " + framesDone + " / " + outLimit);
          if (i % 3 === 0) await nextTick();
        }
      }

      if (state.cancelExport) throw exportCancelledError();
      if (!indicesFrames.length) throw new Error("empty");
      setExportProgress("正在编码 GIF…");
      await nextTick();
      const head = gifHeader(W, H, palette);
      const chunks = [new Uint8Array(head)];
      for (let i = 0; i < indicesFrames.length; i++) {
        chunks.push(new Uint8Array(gifFrame(W, H, indicesFrames[i], delay, transparent)));
        if (i % 20 === 0) await nextTick();
      }
      chunks.push(new Uint8Array([0x3b]));
      const blob = new Blob(chunks, { type: "image/gif" });
      const saved = await saveImage(blob, makeFileName("gif"));
      if (saved === "fallback") {
        showToast("动图已生成，长按图片选择「保存图片」即可。");
      } else if (saved !== "cancelled") {
        showToast("已导出" + (transparent ? "透明 " : " ") + "GIF · " + W + " × " + H + " · " + indicesFrames.length + " 帧 · " + formatBytes(blob.size));
      }
    } catch (err) {
      if (gate.free) await refundFreeExport();
      if (isExportCancelled(err)) {
        showToast("已取消导出。");
        return;
      }
      showToast(err && err.message ? "动图导出失败：" + err.message : "动图导出失败，请换用较小的宽度或较短的时长。", true);
    } finally {
      state.previewImg = prevPreviewImg;
      endExportUI();
      if (state.isVideo && state.videoEl && !state.videoExporting) {
        try { state.videoEl.currentTime = state.videoStart; } catch (e) {}
        syncVideoFrame();
        startVideoLoop();
      }
    }
  }

  /* ---------------- 视频导出 ---------------- */

  async function exportVideoClip() {
    if (!state.img || state.busy) return;
    if (!state.isVideo) {
      showToast("视频导出需要先放入一段视频。", true);
      return;
    }
    if (state.outKind !== "video") {
      state.outKind = "video";
      updateExportMeta();
    }
    // 统一走 exportImage 的视频分支：WebCodecs 逐帧合成 + MP4 封装，失败时自动回退
    return exportImage();
  }

  function handleExport() {
    const kind = state.outKind || (state.isVideo ? "video" : "photo");
    if (kind === "gif") return exportAnimation();
    return exportImage();
  }

  /* ------------------------------------------------------------------ */
  /* Events                                                             */
  /* ------------------------------------------------------------------ */

  function clampValue(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function bindOverlayDrag(el, read, write, onSelect, options = {}) {
    if (!el || el._textDragBound) return;
    el._textDragBound = true;
    const handle = el.querySelector(".text-resize");
    const startInteraction = (event, resizing) => {
      event.preventDefault();
      event.stopPropagation();
      if (onSelect) onSelect();
      const rect = els.previewCanvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      el.classList.add("is-selected");
      el.focus({ preventScroll: true });
      const start = {
        clientX: event.clientX,
        clientY: event.clientY,
        ...read()
      };
      const move = (moveEvent) => {
        const dx = moveEvent.clientX - start.clientX;
        const dy = moveEvent.clientY - start.clientY;
        if (resizing) {
          if (options.onResize) {
            write(options.onResize(start, dx, dy, rect));
          } else {
            const nextW = clampValue(start.w + dx / rect.width, 0.08, 0.92);
            write({ w: nextW, size: clampValue(start.size * (nextW / start.w), 8, 200) });
          }
        } else {
          write({
            x: clampValue(start.x + dx / rect.width, 0, 1 - start.w),
            y: clampValue(start.y + dy / rect.height, 0, 0.96)
          });
        }
        syncOverlays();
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        schedulePreview();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };

    el.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".text-resize")) return;
      startInteraction(event, false);
    });
    if (handle) handle.addEventListener("pointerdown", (event) => startInteraction(event, true));
    el.addEventListener("keydown", (event) => {
      const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      if (onSelect) onSelect();
      const step = event.shiftKey ? 0.02 : 0.005;
      const cfg = read();
      if (event.key === "ArrowLeft") write({ x: clampValue(cfg.x - step, 0, 1 - cfg.w) });
      if (event.key === "ArrowRight") write({ x: clampValue(cfg.x + step, 0, 1 - cfg.w) });
      if (event.key === "ArrowUp") write({ y: clampValue(cfg.y - step, 0, 0.96) });
      if (event.key === "ArrowDown") write({ y: clampValue(cfg.y + step, 0, 0.96) });
      syncOverlays();
      schedulePreview();
    });
  }

  function bindTextOverlay(node, layer) {
    bindOverlayDrag(
      node,
      () => ({ x: layer.x, y: layer.y, w: layer.w, size: layer.size }),
      (patch) => {
        if (patch.w !== undefined) layer.w = patch.w;
        if (patch.size !== undefined) layer.size = patch.size;
        if (patch.x !== undefined) layer.x = patch.x;
        if (patch.y !== undefined) layer.y = patch.y;
      },
      () => {
        state.activeTextId = layer.id;
        syncTextControls();
      }
    );
  }

  function bindExifOverlay(node, layer) {
    const renderedWidth = () => {
      const cw = els.previewCanvas ? els.previewCanvas.clientWidth : 0;
      if (cw < 10) return 0.28;
      const width = node.getBoundingClientRect().width / cw;
      return Math.max(0.02, Math.min(0.98, width || 0.28));
    };
    bindOverlayDrag(
      node,
      () => ({ x: layer.x, y: layer.y, w: renderedWidth(), size: layer.size }),
      (patch) => {
        if (patch.w !== undefined) layer.w = patch.w;
        if (patch.size !== undefined) layer.size = patch.size;
        if (patch.x !== undefined) layer.x = patch.x;
        if (patch.y !== undefined) layer.y = patch.y;
      },
      () => {
        state.activeExifId = layer.id;
        syncExifControls();
      },
      {
        onResize: (start, dx) => ({
          size: clampValue(start.size * (1 + dx / (els.previewCanvas.clientWidth * 0.45)), 6, 200)
        })
      }
    );
  }

  function bindOverlayInteractions() {
    // EXIF blocks are bound when their overlay nodes are created, so they can be
    // duplicated and dragged independently.
  }

  function bindEvents() {
    const rangeInputs = $$("input[type=range]");
    const endFast = () => {
      if (!state.fastPreview) return;
      state.fastPreview = false;
      schedulePreview();
    };
    rangeInputs.forEach((input) => {
      input.addEventListener("pointerdown", () => { state.fastPreview = true; });
      input.addEventListener("touchstart", () => { state.fastPreview = true; }, { passive: true });
      input.addEventListener("input", () => { state.fastPreview = true; });
      input.addEventListener("change", endFast);
      input.addEventListener("pointerup", endFast);
      input.addEventListener("touchend", endFast, { passive: true });
    });
    document.addEventListener("pointerup", endFast);
    document.addEventListener("touchend", endFast, { passive: true });

    bindOverlayInteractions();
    els.fileInput.addEventListener("change", (e) => {
      const files = e.target.files ? Array.from(e.target.files) : [];
      e.target.value = "";
      loadFiles(files);
    });

    const videoStartEl = $("#videoStart");
    const videoEndEl = $("#videoEnd");
    if (videoStartEl) {
      videoStartEl.addEventListener("input", () => {
        if (!state.isVideo) return;
        state.videoStart = Number(videoStartEl.value);
        if (state.videoEnd < state.videoStart + 0.1) state.videoEnd = Math.min(state.videoDuration, state.videoStart + 0.1);
        clampVideoWindow("start");
        if (state.videoEl && !state.videoExporting) state.videoEl.currentTime = state.videoStart;
        syncVideoFrame(); schedulePreview();
      });
    }
    if (videoEndEl) {
      videoEndEl.addEventListener("input", () => {
        if (!state.isVideo) return;
        state.videoEnd = Number(videoEndEl.value);
        if (state.videoEnd <= state.videoStart + 0.05) state.videoEnd = Math.min(state.videoDuration, state.videoStart + 0.05);
        clampVideoWindow("end");
        if (state.videoEl && !state.videoExporting) state.videoEl.currentTime = state.videoEnd;
        syncVideoFrame(); schedulePreview();
      });
    }
    const videoPlayBtn = $("#videoPlayBtn");
    if (videoPlayBtn) videoPlayBtn.addEventListener("click", () => {
      if (!state.isVideo || !state.videoEl) return;
      if (state.videoEl.currentTime < state.videoStart || state.videoEl.currentTime >= state.videoEnd - 0.04) state.videoEl.currentTime = state.videoStart;
      state.videoEl.play().catch(() => {});
    });
    const videoPauseBtn = $("#videoPauseBtn");
    if (videoPauseBtn) videoPauseBtn.addEventListener("click", () => { if (state.videoEl) state.videoEl.pause(); });


    els.replaceBtn.addEventListener("click", () => els.fileInput.click());
    els.fileChip.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      els.fileInput.click();
    });

    ["dragenter", "dragover"].forEach((type) => {
      els.dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        e.stopPropagation();
        els.dropzone.classList.add("is-over");
      });
    });
    ["dragleave", "dragend"].forEach((type) => {
      els.dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        e.stopPropagation();
        els.dropzone.classList.remove("is-over");
      });
    });
    els.dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        els.fileInput.click();
      }
    });
    const emptyPickBtn = document.getElementById("emptyPickBtn");
    if (emptyPickBtn) {
      emptyPickBtn.addEventListener("click", (e) => {
        e.preventDefault();
        els.fileInput.click();
      });
    }

    els.dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      e.stopPropagation();
      els.dropzone.classList.remove("is-over");
      const files = e.dataTransfer && e.dataTransfer.files;
      loadFiles(files);
    });

    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => {
      if (e.target === els.dropzone || els.dropzone.contains(e.target)) return;
      e.preventDefault();
      const files = e.dataTransfer && e.dataTransfer.files;
      loadFiles(files);
    });

    document.addEventListener("paste", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable)) return;
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        const type = item.type || "";
        if (type.startsWith("image/") || type.startsWith("video/")) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            loadFile(file);
            return;
          }
        }
      }
    });

    $$("[data-setting]").forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.dataset.setting;
        state.settings[key] = Number(input.value);
        setRangeFill(input);
        updateOutputs();
        schedulePreview();
      });
    });

    $$("[data-screen-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setScreenMode(btn.dataset.screenMode));
    });

    $$("[data-format]").forEach((btn) => {
      btn.addEventListener("click", () => setFormat(btn.dataset.format));
    });

    els.glassToggle.addEventListener("change", () => {
      state.settings.glass = els.glassToggle.checked;
      schedulePreview();
    });

    els.quality.addEventListener("input", () => {
      state.quality = Number(els.quality.value);
      els.qualityOut.textContent = state.quality;
      setRangeFill(els.quality);
      updateExportMeta();
    });

    els.sizeSelect.addEventListener("change", () => {
      state.size = els.sizeSelect.value;
      updateExportMeta();
      updatePreviewDimensions();
    });

    $$("#templateGrid .template-option").forEach((btn) => {
      btn.addEventListener("click", () => setTemplate(btn.dataset.template));
    });

    if (els.verticalFloatingEyedrop) {
      els.verticalFloatingEyedrop.addEventListener("click", () => {
        if (els.verticalEyedrop) els.verticalEyedrop.click();
      });
    }
    if (els.verticalSideSeg) {
      els.verticalSideSeg.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-vertical-side]");
        if (!btn) return;
        state.settings.verticalSide = btn.dataset.verticalSide;
        syncFramingControls();
        schedulePreview();
      });
    }
    [
      ["verticalScale", "verticalScale", "verticalScaleOut", 1],
      ["verticalX", "verticalX", "verticalXOut", 1],
      ["verticalY", "verticalY", "verticalYOut", 1]
    ].forEach(([id, key, outId, suffix]) => {
      const input = els[id];
      if (!input) return;
      input.addEventListener("input", () => {
        state.settings[key] = Number(input.value);
        const out = els[outId];
        if (out) out.textContent = input.value + (suffix ? (key === "verticalScale" ? "%" : "") : "");
        schedulePreview();
      });
    });
    function setVerticalColor(hex) {
      state.settings.customBgColor = hex;
      state.settings.verticalColor = hex;
      state.settings.template = "custom";
      if (els.customBgColor) els.customBgColor.value = hex;
      if (els.customBgHex) els.customBgHex.textContent = hex.toUpperCase();
      if (els.verticalColor) els.verticalColor.value = hex;
      if (els.verticalColorHex) els.verticalColorHex.textContent = hex.toUpperCase();
      applyTemplateUI();
      schedulePreview();
    }

    function stopVerticalSampling() {
      verticalSampling = false;
      if (els.verticalEyedrop) {
        els.verticalEyedrop.classList.remove("is-active");
        const label = els.verticalEyedrop.querySelector("span");
        if (label) label.textContent = "吸管取色";
      }
      if (els.verticalFloatingEyedrop) {
        els.verticalFloatingEyedrop.classList.remove("is-active");
        const flabel = els.verticalFloatingEyedrop.querySelector("span");
        if (flabel) flabel.textContent = "吸管取色";
      }
      if (els.verticalSampleHint) els.verticalSampleHint.hidden = true;
      if (els.previewCanvas) els.previewCanvas.classList.remove("sampling");
      syncVerticalBgUI();
    }

    function startVerticalSampling() {
      if (!state.img) return;
      verticalSampling = true;
      if (els.verticalEyedrop) {
        els.verticalEyedrop.classList.add("is-active");
        const label = els.verticalEyedrop.querySelector("span");
        if (label) label.textContent = "点击照片取色";
      }
      if (els.verticalFloatingEyedrop) {
        els.verticalFloatingEyedrop.classList.add("is-active");
        const flabel = els.verticalFloatingEyedrop.querySelector("span");
        if (flabel) flabel.textContent = "点击照片取色";
      }
      if (els.verticalSampleHint) els.verticalSampleHint.hidden = false;
      if (els.previewCanvas) els.previewCanvas.classList.add("sampling");
      if (els.verticalColorHint) els.verticalColorHint.textContent = "吸管已开启：点击上方预览里的照片区域取色。";
      if (els.stage && window.innerWidth <= 980) els.stage.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast("吸管已开启，点击预览里的照片取色。");
    }

    if (els.verticalColor) els.verticalColor.addEventListener("input", () => {
      setVerticalColor(els.verticalColor.value);
    });
    if (els.customBgColor) els.customBgColor.addEventListener("input", () => {
      setVerticalColor(els.customBgColor.value);
    });
    if (els.bgEyedrop) els.bgEyedrop.addEventListener("click", () => {
      if (els.verticalEyedrop) els.verticalEyedrop.click();
    });

    if (els.verticalEyedrop) els.verticalEyedrop.addEventListener("click", async () => {
      if (verticalSampling) { stopVerticalSampling(); return; }
      if (window.EyeDropper && window.innerWidth > 980) {
        try {
          const result = await new EyeDropper().open();
          setVerticalColor(result.sRGBHex);
          return;
        } catch (e) { /* user cancelled */ }
      }
      startVerticalSampling();
    });

    if (els.canvasShell) els.canvasShell.addEventListener("click", (event) => {
      if (!verticalSampling) return;
      if (!els.previewCanvas) return;
      const rect = els.previewCanvas.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return;
      const x = Math.max(0, Math.min(els.previewCanvas.width - 1, Math.round((event.clientX - rect.left) * els.previewCanvas.width / rect.width)));
      const y = Math.max(0, Math.min(els.previewCanvas.height - 1, Math.round((event.clientY - rect.top) * els.previewCanvas.height / rect.height)));
      if (isPortraitPhoto() && effectiveLayout() !== "blurFull") {
        const photoLeft = state.settings.verticalSide === "left" ? 0.5 : 0;
        const nx = x / els.previewCanvas.width;
        if (nx < photoLeft || nx > photoLeft + 0.5) {
          showToast("请点击照片那一侧取色。", true);
          return;
        }
      }
      try {
        const data = els.previewCanvas.getContext("2d").getImageData(x, y, 1, 1).data;
        const hex = "#" + [data[0], data[1], data[2]].map((n) => n.toString(16).padStart(2, "0")).join("");
        setVerticalColor(hex);
        stopVerticalSampling();
        if (els.verticalColorHint) els.verticalColorHint.textContent = "已吸取 " + hex.toUpperCase() + "，可继续点吸管重新取色。";
        showToast("已吸取颜色 " + hex.toUpperCase());
      } catch (error) {
        stopVerticalSampling();
        showToast("取色失败，请改用颜色选择器。", true);
      }
    });
    if (els.ratioCustomW) els.ratioCustomW.addEventListener("input", () => {
      state.settings.customRatioW = Math.max(1, Number(els.ratioCustomW.value) || 4);
      schedulePreview();
    });
    if (els.ratioCustomH) els.ratioCustomH.addEventListener("input", () => {
      state.settings.customRatioH = Math.max(1, Number(els.ratioCustomH.value) || 5);
      schedulePreview();
    });
    if (els.ratioSelect) {
      const refreshFraming = () => {
        syncFramingControls();
        updatePreviewDimensions();
        updateExportMeta();
        schedulePreview();
      };
      els.ratioSelect.addEventListener("change", () => {
        state.ratio = els.ratioSelect.value;
        refreshFraming();
      });
      els.cropPos.addEventListener("change", () => {
        state.cropPos = els.cropPos.value;
        refreshFraming();
      });
      els.cropZoom.addEventListener("input", () => {
        state.cropZoom = Number(els.cropZoom.value);
        els.cropZoomOut.textContent = state.cropZoom + "%";
        refreshFraming();
      });
    }

    if (els.textToggle) {
      const refreshOverlay = () => {
        renderTextLayerList();
        renderExifLayerList();
        syncOverlays();
        schedulePreview();
      };
      const activeLayer = () => getActiveTextLayer();
      const activeExif = () => getActiveExifLayer();
      els.textToggle.addEventListener("change", () => {
        state.settings.showText = els.textToggle.checked;
        if (state.settings.showText && !state.textLayers.length) {
          state.textLayers.push(makeTextLayer({ text: "在这里写下此刻。" }));
          state.activeTextId = state.textLayers[0].id;
        }
        syncTextControls();
        refreshOverlay();
      });
      els.exifToggle.addEventListener("change", () => {
        state.settings.showExif = els.exifToggle.checked;
        if (state.settings.showExif && !state.exifLayers.length) resetExifLayers();
        syncTextControls();
        refreshOverlay();
      });
      els.addTextBtn.addEventListener("click", () => {
        const layer = makeTextLayer({ text: "新的文字", x: 0.025, y: 0.06 + (state.textLayers.length % 3) * 0.08, w: 0.18, size: 24 });
        state.textLayers.push(layer);
        state.activeTextId = layer.id;
        state.settings.showText = true;
        syncTextControls();
        refreshOverlay();
      });
      const addBrandBtn = $("#addBrandBtn");
      if (addBrandBtn) {
        addBrandBtn.addEventListener("click", () => {
          if (state.brandBadge) {
            state.brandBadge = null;
          } else {
            const portraitSplit = isPortraitPhoto() && effectiveLayout() !== "blurFull";
            state.brandBadge = { x: portraitSplit ? 0.25 : 0.5, y: 0.07, size: 46, color: "auto" };
          }
          syncBrandControls();
          syncOverlays();
          schedulePreview();
        });
      }
      $$("#brandConfig [data-brand-color]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.brandBadge) return;
          state.brandBadge.color = btn.dataset.brandColor;
          $$("#brandConfig [data-brand-color]").forEach((el) => el.classList.toggle("is-active", el === btn));
          syncOverlays();
          schedulePreview();
        });
      });
      const brandSize = $("#brandSize");
      if (brandSize) {
        brandSize.addEventListener("input", () => {
          if (!state.brandBadge) return;
          state.brandBadge.size = Number(brandSize.value);
          const out = $("#brandSizeOut");
          if (out) out.textContent = brandSize.value;
          syncOverlays();
          schedulePreview();
        });
      }

      if (els.copyExifBtn) {
        els.copyExifBtn.addEventListener("click", () => {
          const base = activeExif() || makeExifLayer();
          const hasTop = state.exifLayers.some((layer) => layer.y <= 0.5);
          const hasBottom = state.exifLayers.some((layer) => layer.y > 0.5);
          const y = !hasTop ? 0.06 : !hasBottom ? 0.56 : Math.min(0.9, 0.56 + state.exifLayers.length * 0.06);
          const copy = makeExifLayer({
            style: base.style,
            font: base.font,
            size: base.size,
            weight: base.weight,
            color: base.color,
            x: base.x,
            y,
            w: base.w
          });
          state.exifLayers.push(copy);
          state.activeExifId = copy.id;
          state.settings.showExif = true;
          syncTextControls();
          refreshOverlay();
        });
      }
      els.textLayerList.addEventListener("click", (event) => {
        const del = event.target.closest("[data-delete-text]");
        if (del) {
          const id = del.dataset.deleteText;
          const index = state.textLayers.findIndex((layer) => layer.id === id);
          if (index >= 0) state.textLayers.splice(index, 1);
          if (state.activeTextId === id) {
            state.activeTextId = state.textLayers[Math.max(0, index - 1)]?.id || "";
          }
          if (!state.textLayers.length) {
            const layer = makeTextLayer({ text: "在这里写下此刻。" });
            state.textLayers.push(layer);
            state.activeTextId = layer.id;
          }
          syncTextControls();
          refreshOverlay();
          return;
        }
        const select = event.target.closest("[data-text-id]");
        if (select) {
          state.activeTextId = select.dataset.textId;
          syncTextControls();
          syncOverlays();
        }
      });
      if (els.exifLayerList) {
        els.exifLayerList.addEventListener("click", (event) => {
          const del = event.target.closest("[data-delete-exif]");
          if (del) {
            const id = del.dataset.deleteExif;
            const index = state.exifLayers.findIndex((layer) => layer.id === id);
            if (index >= 0) state.exifLayers.splice(index, 1);
            if (state.activeExifId === id) {
              state.activeExifId = state.exifLayers[Math.max(0, index - 1)]?.id || "";
            }
            if (!state.exifLayers.length) {
              state.settings.showExif = false;
            }
            syncTextControls();
            refreshOverlay();
            return;
          }
          const select = event.target.closest("[data-exif-id]");
          if (select) {
            state.activeExifId = select.dataset.exifId;
            syncTextControls();
            syncOverlays();
          }
        });
      }
      els.textInput.addEventListener("input", () => {
        const layer = activeLayer();
        if (layer) layer.text = els.textInput.value;
        refreshOverlay();
      });
      els.textFont.addEventListener("change", () => {
        const layer = activeLayer();
        if (layer) {
          layer.font = els.textFont.value;
          els.textInput.style.fontFamily = resolveFontFamily(layer.font);
          loadFontForLayer(layer).then(refreshOverlay);
        }
        refreshOverlay();
      });
      els.textWeight.addEventListener("change", () => {
        const layer = activeLayer();
        if (layer) layer.weight = Number(els.textWeight.value);
        refreshOverlay();
      });
      els.textSize.addEventListener("input", () => {
        const layer = activeLayer();
        if (layer) layer.size = Number(els.textSize.value);
        els.textSizeOut.textContent = els.textSize.value;
        refreshOverlay();
      });
      els.textColor.addEventListener("input", () => {
        const layer = activeLayer();
        if (layer) layer.color = els.textColor.value;
        refreshOverlay();
      });
      const bindCustomExif = (id, key) => {
        const el = $("#" + id);
        if (!el) return;
        el.addEventListener("input", () => {
          state.customExif[key] = el.value;
          refreshOverlay();
        });
        // 填完一项后同步状态提示（正在使用自定义 EXIF 信息 / 恢复自动识别）
        el.addEventListener("change", () => { state.customExif[key] = el.value; syncExifControls(); });
      };
      bindCustomExif("exifCamera", "camera");
      bindCustomExif("exifLens", "lens");
      bindCustomExif("exifFocal", "focal");
      bindCustomExif("exifAperture", "aperture");
      bindCustomExif("exifShutter", "shutter");
      bindCustomExif("exifIso", "iso");
      bindCustomExif("exifDate", "date");
      const resetExif = $("#resetExifBtn");
      if (resetExif) resetExif.addEventListener("click", () => {
        clearCustomExif(true);
        refreshOverlay();
      });
      $$("[data-exif-style]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const layer = activeExif();
          if (layer) layer.style = btn.dataset.exifStyle;
          syncExifControls();
          refreshOverlay();
        });
      });
      els.exifFont.addEventListener("change", () => {
        const layer = activeExif();
        if (layer) {
          layer.font = els.exifFont.value;
          loadFontForLayer(layer).then(refreshOverlay);
        }
        refreshOverlay();
      });
      els.exifWeight.addEventListener("change", () => {
        const layer = activeExif();
        if (layer) layer.weight = Number(els.exifWeight.value);
        refreshOverlay();
      });
      els.exifSize.addEventListener("input", () => {
        const layer = activeExif();
        if (layer) layer.size = Number(els.exifSize.value);
        els.exifSizeOut.textContent = els.exifSize.value;
        refreshOverlay();
      });
      els.exifColor.addEventListener("input", () => {
        const layer = activeExif();
        if (layer) layer.color = els.exifColor.value;
        refreshOverlay();
      });
      $$("[data-text-align]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const layer = activeLayer();
          if (layer) layer.align = btn.dataset.textAlign;
          $$("[data-text-align]").forEach((b) => b.classList.toggle("is-active", b === btn));
          refreshOverlay();
        });
      });
    }

    els.autoBtn.addEventListener("click", () => {
      // 只恢复「画面」分区的设置；文字、EXIF、水印、品牌标识与导出设置保持不动
      const sceneKeys = [
        "template", "layout", "blur", "bgBright", "bgZoom", "vignette", "grain",
        "deviceSize", "camX", "camY", "glass", "customBgColor",
        "verticalSide", "verticalScale", "verticalX", "verticalY", "verticalColor"
      ];
      for (const key of sceneKeys) state.settings[key] = DEFAULTS[key];
      // 屏幕模式恢复为当前设备自己的默认适配方式（相机多为完整适配，手机多为铺满裁切）
      const curDev = DEVICE_MAP.get(state.deviceId);
      state.settings.screenMode = curDev
        ? (curDev.defaultFit || (curDev.type === "phone" ? "cover" : "contain"))
        : DEFAULTS.screenMode;
      state.settings.cardRows = { ...DEFAULTS.cardRows };
      syncControls();
      schedulePreview();
      showToast("画面参数已恢复默认。");
    });

    let resetArmed = false;
    let resetArmTimer = 0;
    const disarmReset = () => {
      resetArmed = false;
      window.clearTimeout(resetArmTimer);
      resetArmTimer = 0;
      els.resetBtn.classList.remove("is-arming");
      els.resetBtn.title = "重置全部参数";
      els.resetBtn.setAttribute("aria-label", "重置全部参数");
    };
    const resetEverything = () => {
      state.settings = { ...DEFAULTS, cardRows: { ...DEFAULTS.cardRows } };
      resetTextLayers();
      resetExifLayers();
      clearCustomExif(false);
      state.brandBadge = null;
      state.cutoutForcedPng = false;
      state.formatBeforeCutout = null;
      state.cutoutVideoBg = "transparent";
      state.videoBgFill = "";
      state.format = "jpeg";
      state.quality = 98;
      state.size = "original";
      state.outKind = state.isVideo ? "video" : "photo";
      state.gifWidth = 640;
      state.gifFps = 10;
      state.gifSpan = 0;
      state.videoWidth = 0;
      state.videoStart = 0;
      state.videoEnd = state.isVideo ? (state.videoDuration || 10) : 10;
      state.deviceId = "ricohgriv";
      const defaultDev = DEVICE_MAP.get("ricohgriv");
      if (defaultDev) state.settings.screenMode = defaultDev.defaultFit || (defaultDev.type === "phone" ? "cover" : "contain");
      state.ratio = state.isVideo ? "3:4" : (state.img && state.img.naturalHeight > state.img.naturalWidth * 1.02 ? "3:4" : state.img && Math.abs(state.img.naturalWidth - state.img.naturalHeight) <= state.img.naturalWidth * 0.02 ? "1:1" : "auto");
      state.cropPos = "center";
      state.cropZoom = 100;
      if (state.img) els.sizeSelect.value = "original";
      stopVerticalSampling();
      if (state.isVideo) {
        clampVideoWindow("start");
        updateVideoTimeUI();
        try { state.videoEl.currentTime = 0; } catch (e) {}
      }
      updateScreenModeButtons();
      updateDeviceUI();
      renderDeviceCard();
      syncControls();
      updatePreviewDimensions();
      schedulePreview();
      selectDevice("ricohgriv", { close: false });
      showToast("全部参数已重置。");
    };
    els.resetBtn.addEventListener("click", () => {
      if (!resetArmed) {
        resetArmed = true;
        els.resetBtn.classList.add("is-arming");
        els.resetBtn.title = "再点一次确认重置";
        els.resetBtn.setAttribute("aria-label", "再点一次确认重置全部参数");
        window.clearTimeout(resetArmTimer);
        resetArmTimer = window.setTimeout(disarmReset, 3000);
        showToast("再点一次右上角的重置按钮，确认恢复全部默认设置（3 秒内有效）。");
        return;
      }
      disarmReset();
      resetEverything();
    });

    if (els.markToggle) {
      els.markToggle.addEventListener("change", () => {
        state.settings.showMark = els.markToggle.checked;
        if (els.markConfig) els.markConfig.hidden = !state.settings.showMark;
        schedulePreview();
      });
    }
    if (els.wmStyle) {
      els.wmStyle.addEventListener("change", () => {
        const value = els.wmStyle.value || "none";
        state.settings.wmStyle = value;
        if (isFrameStyle(value)) {
          state.settings.showMark = false;
        } else if (value === "none") {
          state.settings.showMark = false;
        } else {
          state.settings.showMark = true;
          state.settings.markStyle = value === "thin" ? "frame" : value;
        }
        syncMarkControls();
        syncOverlays();
        schedulePreview();
        updateExportMeta();
      });
    }
    if (els.framePad) {
      els.framePad.addEventListener("input", () => {
        state.settings.framePad = Number(els.framePad.value);
        if (els.framePadOut) els.framePadOut.textContent = els.framePad.value;
        schedulePreview();
        updateExportMeta();
      });
    }
    $$("#frameConfig [data-frame-tone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.frameTone = btn.dataset.frameTone;
        syncMarkControls();
        schedulePreview();
      });
    });
    if (els.frameAuthor) {
      els.frameAuthor.addEventListener("input", () => {
        state.settings.frameAuthor = els.frameAuthor.value;
        schedulePreview();
      });
    }
    $$("#markConfig [data-mark-pos]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.markPos = btn.dataset.markPos;
        syncMarkControls();
        schedulePreview();
      });
    });
    $$("#markConfig [data-mark-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.markColor = btn.dataset.markColor;
        syncMarkControls();
        schedulePreview();
      });
    });
    if (els.markSize) {
      els.markSize.addEventListener("input", () => {
        state.settings.markSize = Number(els.markSize.value);
        if (els.markSizeOut) els.markSizeOut.textContent = els.markSize.value;
        schedulePreview();
      });
    }
    if (els.markSpecs) {
      els.markSpecs.addEventListener("change", () => {
        state.settings.markSpecs = els.markSpecs.checked;
        schedulePreview();
      });
    }
    if (els.markDate) {
      els.markDate.addEventListener("change", () => {
        state.settings.markDate = els.markDate.checked;
        schedulePreview();
      });
    }

    $$("[data-out]").forEach((btn) => {
      btn.addEventListener("click", () => setOutKind(btn.dataset.out));
    });
    if (els.gifWidth) {
      els.gifWidth.addEventListener("change", () => {
        state.gifWidth = Number(els.gifWidth.value) || 640;
        updateExportMeta();
      });
    }
    if (els.gifFps) {
      els.gifFps.addEventListener("change", () => {
        state.gifFps = Number(els.gifFps.value) || 10;
        updateExportMeta();
      });
    }
    if (els.gifSpan) {
      els.gifSpan.addEventListener("change", () => {
        state.gifSpan = Number(els.gifSpan.value) || 0;
        updateExportMeta();
      });
    }
    if (els.videoWidth) {
      els.videoWidth.addEventListener("change", () => {
        state.videoWidth = Number(els.videoWidth.value) || 0;
        updateExportMeta();
      });
    }
    const cutoutVideoBgEl = document.getElementById("cutoutVideoBg");
    if (cutoutVideoBgEl) {
      cutoutVideoBgEl.addEventListener("change", () => {
        state.cutoutVideoBg = CUTOUT_VIDEO_BG[cutoutVideoBgEl.value] ? cutoutVideoBgEl.value : "transparent";
        updateExportMeta();
      });
    }

    els.exportBtn.addEventListener("click", handleExport);

  const upgradeBtn = document.getElementById("upgradeBtn");
  const paywall = document.getElementById("paywall");
  if (upgradeBtn) {
    upgradeBtn.hidden = !PAID_ENABLED || !!IS_PRO;
    if (PAID_ENABLED) upgradeBtn.addEventListener("click", openPaywall);
  }
  if (!PAID_ENABLED) {
    const accountBtn = document.querySelector(".account-btn");
    if (accountBtn) accountBtn.hidden = true;
  }
  if (paywall) {
    paywall.addEventListener("click", (event) => {
      if (event.target === paywall) closePaywall();
    });
    const paywallClose = document.getElementById("paywallClose");
    if (paywallClose) paywallClose.addEventListener("click", closePaywall);
    const tabLogin = document.getElementById("paywallTabLogin");
    const tabRegister = document.getElementById("paywallTabRegister");
    const authSubmit = document.getElementById("paywallAuthSubmit");
    const authForm = document.getElementById("paywallAuthForm");
    const payBtn = document.getElementById("paywallPay");
    const paidBtn = document.getElementById("paywallPaid");
    const logoutBtn = document.getElementById("paywallLogout");
    if (tabLogin) tabLogin.addEventListener("click", () => setAuthMode("login"));
    if (tabRegister) tabRegister.addEventListener("click", () => setAuthMode("register"));
    if (authSubmit) authSubmit.addEventListener("click", submitAuth);
    const sendCodeBtn = payEl("paywallSendCode");
    if (sendCodeBtn) sendCodeBtn.addEventListener("click", sendCodeEmail);
    if (authForm) authForm.addEventListener("submit", (event) => { event.preventDefault(); submitAuth(); });
    const forgotBtn = document.getElementById("paywallForgot");
    if (forgotBtn) forgotBtn.addEventListener("click", () => { resetStatus(""); showResetView(true); });
    const resetSendBtn = document.getElementById("paywallResetSend");
    if (resetSendBtn) resetSendBtn.addEventListener("click", sendResetCode);
    const resetSubmitBtn = document.getElementById("paywallResetSubmit");
    if (resetSubmitBtn) resetSubmitBtn.addEventListener("click", submitReset);
    const resetBackBtn = document.getElementById("paywallResetBack");
    if (resetBackBtn) resetBackBtn.addEventListener("click", () => { showResetView(false); setAuthMode("login"); });
    if (payBtn) payBtn.addEventListener("click", startPay);
    if (paidBtn) paidBtn.addEventListener("click", async () => {
      payStatus("正在确认支付结果…");
      await checkEntitlement(true);
    });
    if (logoutBtn) logoutBtn.addEventListener("click", logoutAccount);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePaywall();
    });
  }
  const accountBtn = document.querySelector(".account-btn");
  if (accountBtn && PAID_ENABLED) {
    accountBtn.addEventListener("click", (event) => {
      event.preventDefault();
      openPaywall();
    });
  }
  if (PAID_ENABLED) restoreAuth();
  const startParams = new URLSearchParams(location.search);
  if (PAID_ENABLED && (startParams.get("upgrade") === "1" || startParams.get("account") === "1")) {
    history.replaceState(null, "", location.pathname);
    openPaywall();
  }
    els.stageExportBtn.addEventListener("click", handleExport);

    els.deviceCard.addEventListener("click", () => openDeviceModal("all"));
    els.deviceCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDeviceModal("all");
      }
    });
    els.libraryBtn.addEventListener("click", () => openDeviceModal("all"));
    els.randomDeviceBtn.addEventListener("click", randomDevice);
    els.brandFilter.addEventListener("change", () => {
      state.brandFilter = els.brandFilter.value;
      renderDeviceGrid(state.modalFilter);
    });
    if (els.catFilter) {
      els.catFilter.addEventListener("change", () => {
        state.catFilter = els.catFilter.value;
        renderDeviceGrid(state.modalFilter);
      });
    }
    if (els.deviceSearch) {
      els.deviceSearch.addEventListener("input", () => {
        state.deviceQuery = els.deviceSearch.value || "";
        renderDeviceGrid(state.modalFilter);
      });
    }
    if (els.autoDeviceToggle) {
      els.autoDeviceToggle.checked = state.settings.autoDevice !== false;
      els.autoDeviceToggle.addEventListener("change", () => {
        state.settings.autoDevice = !!els.autoDeviceToggle.checked;
      });
    }
    if (els.exifWriteToggle) {
      els.exifWriteToggle.checked = state.settings.exifWriteBack !== false;
      els.exifWriteToggle.addEventListener("change", () => {
        state.settings.exifWriteBack = !!els.exifWriteToggle.checked;
      });
    }
    if (els.cardRowsRow) {
      els.cardRowsRow.querySelectorAll("[data-card-row]").forEach((input) => {
        input.checked = (state.settings.cardRows || {})[input.dataset.cardRow] !== false;
        input.addEventListener("change", () => {
          state.settings.cardRows = { ...(state.settings.cardRows || {}), [input.dataset.cardRow]: input.checked };
          schedulePreview();
        });
      });
    }

    els.modalRandom.addEventListener("click", () => {
      const list = modalFilteredDevices(state.modalFilter || "all");
      if (!list.length) {
        showToast("当前筛选下没有可选择的设备，请先清空搜索或筛选。", true);
        return;
      }
      const dev = list[Math.floor(Math.random() * list.length)];
      selectDevice(dev.id);
      showToast("已切换到 " + dev.name + "。");
    });
    els.modalClose.addEventListener("click", closeDeviceModal);
    els.deviceModal.addEventListener("click", (e) => {
      if (e.target.dataset && e.target.dataset.close) closeDeviceModal();
    });
    els.deviceGrid.addEventListener("click", (e) => {
      if (e.target.closest("#deviceClearFilters")) {
        state.deviceQuery = "";
        state.brandFilter = "all";
        state.catFilter = "all";
        if (els.deviceSearch) els.deviceSearch.value = "";
        populateBrandFilter(state.modalFilter);
        renderDeviceGrid(state.modalFilter);
        if (els.deviceSearch) els.deviceSearch.focus();
        return;
      }
      const item = e.target.closest("[data-device]");
      if (item) selectDevice(item.dataset.device);
    });
    $$(".modal-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        populateBrandFilter(filter);
        renderDeviceGrid(filter);
      });
      btn.addEventListener("keydown", (e) => {
        const tabs = $$(".modal-tabs button");
        const idx = tabs.indexOf(btn);
        let next = -1;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next < 0) return;
        e.preventDefault();
        const target = tabs[next];
        target.focus();
        target.click();
      });
    });

    // 分段选择按钮统一同步 aria-pressed，读屏能知道当前选中的是哪一项
    const syncSegAriaPressed = () => {
      $$(".panel .seg").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.classList.contains("is-active") ? "true" : "false");
      });
    };
    syncSegAriaPressed();
    if (window.MutationObserver) {
      const panelEl = document.querySelector(".panel");
      if (panelEl) {
        new MutationObserver(syncSegAriaPressed).observe(panelEl, {
          subtree: true,
          attributes: true,
          attributeFilter: ["class"]
        });
      }
    }

    document.addEventListener("keydown", (e) => {
      if (state.modalOpen) {
        if (e.key === "Escape") {
          closeDeviceModal();
          return;
        }
        if (e.key === "Tab") {
          const focusable = Array.from(
            els.deviceModal.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled)')
          ).filter((el) => el.offsetParent !== null);
          if (focusable.length) {
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      }
      if (e.key === "Escape" && verticalSampling) {
        stopVerticalSampling();
        showToast("已取消取色。");
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleExport();
      }
      if (e.key === "Escape" && state.busy && (state.outKind === "gif" || state.outKind === "video")) {
        state.cancelExport = true;
        setExportProgress("正在收尾…");
      }
    });

    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        updatePreviewDimensions();
        schedulePreview();
      }, 80);
    });
    ro.observe(els.canvasShell);

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        updatePreviewDimensions();
        schedulePreview();
      }, 120);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                               */
  /* ------------------------------------------------------------------ */

  async function boot() {
    initTheme();
    bindEvents();
    updateDeviceUI();
    syncControls();

    let deviceIds = [];
    try {
      const uris = window.BACKFRAME_DEVICE_URIS || { "x100vi": window.BACKFRAME_CAMERA_URI };
      deviceIds = Object.keys(uris);
      const initialId = uris[state.deviceId] ? state.deviceId : deviceIds[0];
      if (initialId) {
        state.deviceId = initialId;
        const initialDevice = DEVICE_MAP.get(initialId);
        if (initialDevice) {
          state.settings.screenMode = initialDevice.defaultFit || (initialDevice.type === "phone" ? "cover" : "contain");
        }
        await ensureDeviceImage(initialId);
        updateScreenModeButtons();
        updateDeviceUI();
      }
      state.cameraReady = true;
    } catch (err) {
      showToast("相机素材加载失败，请刷新页面重试。", true);
      window.__BACKFRAME_BOOTED = true;
      try { sessionStorage.removeItem("bf_boot_reload"); } catch (e) {}
      return;
    }

    renderDeviceCard();
    syncDeviceCounts();
    updatePreviewDimensions();
    schedulePreview();

    // 首屏不等待示例图：load 之后空闲再加载示例照片
    window.addEventListener("load", () => {
      const scheduleDemo = () => {
        if ("requestIdleCallback" in window) requestIdleCallback(() => loadDemo(), { timeout: 1800 });
        else setTimeout(() => loadDemo(), 900);
      };
      scheduleDemo();
    }, { once: true });
    // 不再预加载全部相机大图：100+ 张高清素材会耗尽移动端内存；设备库改用按需加载的轻量缩略图
    const initialDev = DEVICE_MAP.get(state.deviceId);
    if (initialDev && initialDev.kind === "photo") ensureDeviceThumb(state.deviceId).catch(() => {});
    window.__BACKFRAME_BOOTED = true;
    try { sessionStorage.removeItem("bf_boot_reload"); } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* Theme: 深色 / 浅色 / 跟随设备                                        */
  /* ------------------------------------------------------------------ */

  const THEME_STORAGE_KEY = "bf_theme";
  const THEME_MODES = ["dark", "light", "auto"];
  const THEME_MODE_LABELS = { dark: "深色", light: "浅色", auto: "跟随设备" };
  const THEME_META_COLORS = { dark: "#0b0a09", light: "#f4efe6" };
  let themeMode = "auto";
  let themeMedia = null;
  let themeBound = false;

  function normalizeThemeMode(mode) {
    return THEME_MODES.indexOf(mode) >= 0 ? mode : "auto";
  }

  function systemPrefersLight() {
    try {
      if (themeMedia) return !!themeMedia.matches;
      return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches);
    } catch (e) {
      return false;
    }
  }

  function resolveTheme(mode) {
    const m = normalizeThemeMode(mode);
    if (m === "auto") return systemPrefersLight() ? "light" : "dark";
    return m;
  }

  function applyTheme(mode, opts) {
    const options = opts || {};
    themeMode = normalizeThemeMode(mode);
    const resolved = resolveTheme(themeMode);
    const root = document.documentElement;
    root.setAttribute("data-theme-mode", themeMode);
    root.setAttribute("data-theme", resolved);
    try { root.style.colorScheme = resolved; } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_META_COLORS[resolved] || THEME_META_COLORS.dark);
    $$("[data-theme-set]").forEach((btn) => {
      const on = btn.getAttribute("data-theme-set") === themeMode;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (options.persist) {
      try { localStorage.setItem(THEME_STORAGE_KEY, themeMode); } catch (e) {}
    }
    return resolved;
  }

  function setThemeMode(mode, opts) {
    const options = opts || {};
    const prev = themeMode;
    const resolved = applyTheme(mode, { persist: options.persist !== false });
    if (options.announce && (prev !== themeMode || options.forceAnnounce)) {
      if (themeMode === "auto") showToast("界面主题：跟随设备（当前为" + (resolved === "light" ? "浅色" : "深色") + "）。");
      else showToast("界面主题：" + THEME_MODE_LABELS[themeMode] + "。");
    }
    return resolved;
  }

  function initTheme() {
    if (themeBound) { applyTheme(themeMode); return; }
    themeBound = true;
    try { themeMedia = window.matchMedia("(prefers-color-scheme: light)"); } catch (e) { themeMedia = null; }
    let saved = "auto";
    try { saved = localStorage.getItem(THEME_STORAGE_KEY) || "auto"; } catch (e) {}
    applyTheme(saved);
    $$("[data-theme-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setThemeMode(btn.getAttribute("data-theme-set"), { persist: true, announce: true });
      });
    });
    const onSchemeChange = () => {
      if (themeMode === "auto") applyTheme("auto");
    };
    if (themeMedia) {
      if (themeMedia.addEventListener) themeMedia.addEventListener("change", onSchemeChange);
      else if (themeMedia.addListener) themeMedia.addListener(onSchemeChange);
    }
    window.addEventListener("storage", (e) => {
      if (e && e.key === THEME_STORAGE_KEY) applyTheme(e.newValue || "auto");
    });
  }

  function themeState() {
    return { mode: themeMode, resolved: resolveTheme(themeMode), system: systemPrefersLight() ? "light" : "dark" };
  }

  window.Backframe = {
    theme: () => themeState(),
    setTheme: (mode, opts) => setThemeMode(mode, { persist: !(opts && opts.persist === false), announce: !!(opts && opts.announce) }),
    ready: () => state.cameraReady && !!state.img,
    state: () => ({
      width: state.exportWidth,
      height: state.exportHeight,
      name: state.name,
      isDemo: state.isDemo,
      exif: state.exif ? { ...state.exif } : null,
      format: state.format,
      ratio: state.ratio,
      cropPos: state.cropPos,
      cropZoom: state.cropZoom,
      device: state.deviceId,
      settings: { ...state.settings },
      exifLayers: state.exifLayers.map((layer) => ({ ...layer }))
    }),
    devices: DEVICES.map((d) => ({ id: d.id, name: d.name, type: d.type })),
    matchExif: (exif) => matchDeviceFromExif(exif),
    normModel: (s) => normModelKey(s),
    searchDevices: (q) => DEVICES.filter((d) => deviceMatchesQuery(d, q)).map((d) => d.id),
    selectDevice: (id) => selectDevice(id, { close: false }),
    openLibrary: () => openDeviceModal("all"),
    randomDevice: () => randomDevice(),
    loadDemo,
    patchSettings: (patch) => {
      Object.assign(state.settings, patch || {});
      syncTextControls();
      syncControls();
      updateExportMeta();
      renderPreview();
      scheduleLayoutThumbs();
    },
    setOutKind: (kind) => setOutKind(kind),
    exportNow: (kind) => { if (kind) setOutKind(kind); return handleExport(); },
    loadFile: (file) => loadFile(file),
    render: () => renderPreview(),
    exportDataURL: (width, type = "image/png", quality = 0.98) => {
      if (PAID_ENABLED && !IS_PRO) throw new Error("请先解锁完整版后再导出");
      if (!state.img || !state.cameraReady) throw new Error("not ready");
      const out = computeOutput();
      const w = width || out.w;
      const h = Math.max(2, Math.round((w * out.h) / out.w));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      drawComposite(ctx, w, h, state.settings);
      return canvas.toDataURL(type, quality);
    }
  };

  function trackVisit() {
    if (!API_BASE) return;
    try {
      let visitor = localStorage.getItem("bf_visitor_id");
      if (!visitor) {
        visitor = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : "v_" + Date.now() + "_" + Math.random().toString(36).slice(2));
        localStorage.setItem("bf_visitor_id", visitor);
      }
      fetch(API_BASE + "/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitor_id: visitor, path: location.pathname + location.search })
      }).catch(() => {});
    } catch (error) {}
  }

  captureReferral();
  trackVisit();
  boot();
})();
