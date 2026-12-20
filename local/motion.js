(function () {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  // 液态玻璃：让高光跟着指针走（不依赖 GSAP）
  (function glassLight() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // 只在小面积控件上做局部反光，避免大面积磨砂层每帧重绘
    const selector = ".template-option, .layout-option, .device-item, .dropzone, .guide-steps li, .hero-primary, .hero-secondary, .export-btn, .library-btn, .local-pill, .icon-btn, .stage-export-btn";
    const root = document.documentElement;
    let active = null;
    let raf = 0;
    let px = 0;
    let py = 0;

    const paint = () => {
      raf = 0;
      root.style.setProperty("--gx", ((px / window.innerWidth) * 100).toFixed(2) + "%");
      root.style.setProperty("--gy", ((py / window.innerHeight) * 100).toFixed(2) + "%");

      if (!active) return;
      const box = active.getBoundingClientRect();
      if (!box.width || !box.height) return;
      active.style.setProperty("--lx", (((px - box.left) / box.width) * 100).toFixed(1) + "%");
      active.style.setProperty("--ly", (((py - box.top) / box.height) * 100).toFixed(1) + "%");
    };

    document.addEventListener("pointerover", (event) => {
      active = event.target instanceof Element ? event.target.closest(selector) : null;
    }, { passive: true });

    document.addEventListener("pointermove", (event) => {
      px = event.clientX;
      py = event.clientY;
      if (raf) return;
      raf = requestAnimationFrame(paint);
    }, { passive: true });
  })();

  // 滑杆读数：拖动时数值轻轻跳一下（事件委托，覆盖后出现的控件）
  document.addEventListener("input", (event) => {
    const r = event.target;
    if (!(r instanceof HTMLInputElement) || r.type !== "range") return;
    const control = r.closest(".control");
    const out = control && control.querySelector("output");
    if (!out) return;
    out.classList.remove("is-ticking");
    void out.offsetWidth;
    out.classList.add("is-ticking");
  }, { passive: true });

  if (!gsap || !ScrollTrigger) {
    const bar = document.querySelector(".topbar");
    const home = document.querySelector(".hero");
    if (bar && home) {
      const sync = () => {
        const past = window.scrollY > home.offsetHeight - 120;
        bar.classList.toggle("is-stuck", past);
        document.body.classList.toggle("past-hero", past);
      };
      window.addEventListener("scroll", sync, { passive: true });
      sync();
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".scroll-progress span", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: true }
  });

  const topbar = document.querySelector(".topbar");
  const hero = document.querySelector(".hero");
  const heroImage = document.querySelector(".hero-media img");
  const stage = document.querySelector(".stage");

  const syncTopbar = () => {
    const past = window.scrollY > (hero ? hero.offsetHeight - 120 : 0);
    topbar.classList.toggle("is-stuck", past);
    document.body.classList.toggle("past-hero", past);
    // 回到顶部时兜底：首屏文案绝不能被任何残留的隐藏状态卡住
    const homeInner = document.querySelector(".hero-inner");
    if (homeInner && window.scrollY < 24) {
      homeInner.style.visibility = "visible";
      homeInner.style.opacity = "1";
    }
  };
  window.addEventListener("scroll", syncTopbar, { passive: true });
  syncTopbar();

  if (hero) {
    if (heroImage) {
      gsap.to(heroImage, {
        yPercent: 11,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
      });
    }

    gsap.to(".hero-inner", {
      yPercent: -14,
      autoAlpha: 0,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "46% top", scrub: true }
    });

    ScrollTrigger.create({
      trigger: hero,
      start: "bottom top+=82",
      onEnter: () => { topbar.classList.add("is-stuck"); document.body.classList.add("past-hero"); },
      onLeaveBack: () => { topbar.classList.remove("is-stuck"); document.body.classList.remove("past-hero"); }
    });
  }

  // 首屏入场：只在页面停留在顶部时播放，避免恢复滚动位置时突然闪烁
  if (hero && window.scrollY < 24) {
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".topbar", { y: -16, autoAlpha: 0, duration: 0.8 }, 0)
      .from(".hero-bg", { opacity: 0, duration: 1.5 }, 0)
      .from(".hero h1 .line span", { yPercent: 112, duration: 1.05, stagger: 0.12 }, 0.2)
      .from(".hero-sub", { y: 18, autoAlpha: 0, duration: 0.8 }, 0.58)
      .from(".hero-actions > *", { y: 14, autoAlpha: 0, duration: 0.62, stagger: 0.08 }, 0.7)
      .from(".hero-meta span", { y: 10, autoAlpha: 0, duration: 0.5, stagger: 0.06 }, 0.84)
      .from(".hero-credit", { autoAlpha: 0, duration: 0.6, clearProps: "opacity,visibility" }, 0.92)
      .from(".hero-scroll", { autoAlpha: 0, y: 10, duration: 0.6, clearProps: "opacity,visibility,transform" }, 0.98);
  }

  // 工作区进入时的弹性就位；只在从顶部开始浏览时播放
  if (window.scrollY < 24 && window.matchMedia("(min-width: 981px)").matches) {
    gsap.from(".panel", {
      y: 26,
      scale: 0.985,
      duration: 0.85,
      ease: "back.out(1.2)",
      clearProps: "transform",
      scrollTrigger: { trigger: "#studio", start: "top 88%", once: true }
    });
    gsap.from(".stage", {
      y: 34,
      scale: 0.985,
      duration: 0.95,
      ease: "back.out(1.15)",
      clearProps: "transform",
      scrollTrigger: { trigger: "#studio", start: "top 88%", once: true }
    });
    // 面板小节逐条弹入（只动位移/缩放，透明度由全局兜底规则保证常显）
    gsap.from(".panel-section", {
      y: 16,
      duration: 0.6,
      ease: "back.out(1.6)",
      stagger: 0.06,
      clearProps: "transform",
      scrollTrigger: { trigger: "#studio", start: "top 88%", once: true }
    });
  }

  // 使用说明 / 声明：进入视口时逐条浮现
  if (window.scrollY < 24) {
    const revealItems = gsap.utils.toArray(".guide-head, .guide-steps li, .guide-tips li, .legal h2, .legal li");
    if (revealItems.length) {
      gsap.set(revealItems, { y: 16, autoAlpha: 0, transition: "none" });
      ScrollTrigger.batch(revealItems, {
        start: "top 92%",
        onEnter: (batch) => gsap.to(batch, {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.055,
          ease: "back.out(1.4)",
          overwrite: true,
          onComplete: () => gsap.set(batch, { clearProps: "transition" })
        })
      });
    }
  }

  // 窗口尺寸突变（小窗 ↔ 最大化）时，首屏文字从旧位置滑到新位置并淡入，
  // 同时字号由 CSS transition 平滑过渡，避免直接硬切
  const heroInner = document.querySelector(".hero-inner");
  let settleTimer = 0;
  let snapTimer = 0;
  let lastW = window.innerWidth;
  let lastH = window.innerHeight;
  let heroSnap = null;

  const atHero = () => window.scrollY < 24;
  const snapshotHero = () => {
    if (heroInner && atHero()) heroSnap = heroInner.getBoundingClientRect();
  };
  snapshotHero();
  window.addEventListener("load", snapshotHero);

  window.addEventListener("scroll", () => {
    if (!atHero()) return;
    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(snapshotHero, 160);
  }, { passive: true });

  window.addEventListener("resize", () => {
    const dw = Math.abs(window.innerWidth - lastW);
    const dh = Math.abs(window.innerHeight - lastH);
    lastW = window.innerWidth;
    lastH = window.innerHeight;

    if (!hero || !heroInner) return;

    // 尺寸变化停下后再校准一次滚动触发点，并保证回顶时文案可见：
    // 缩放/最大化过程中浏览器会先给出瞬态尺寸（甚至瞬态滚动位置），
    // 若 ScrollTrigger 恰好在那一刻量尺寸，进度条与首屏淡出的起止点会整体偏移，
    // 之后回到顶部文案就再也回不来了。这里统一在 900ms 后补一次 refresh。
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      if (window.ScrollTrigger && window.ScrollTrigger.refresh) {
        try { window.ScrollTrigger.refresh(); } catch (e) {}
      }
      snapshotHero();
      if (window.scrollY < 40) {
        heroInner.style.visibility = "visible";
        heroInner.style.opacity = "1";
      }
    }, 900);

    if (Math.max(dw, dh) < 40) {
      snapshotHero();
      return;
    }
    if (!atHero()) {
      snapshotHero();
      return;
    }

    const now = heroInner.getBoundingClientRect();
    const old = heroSnap;
    if (atHero()) {
      // 回顶状态必须保证文案可见，避免任何残留的 autoAlpha 状态把首屏藏掉
      heroInner.style.visibility = "visible";
    }
    if (old) {
      const dx = old.left - now.left;
      const dy = Math.max(-180, Math.min(180, old.top - now.top));
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        // 只做位置滑入 + 字号过渡，不再改透明度，杜绝“最大化后文字消失”
        gsap.fromTo(heroInner,
          { x: dx, y: dy },
          {
            x: 0,
            y: 0,
            duration: 0.62,
            ease: "power3.out",
            clearProps: "transform",
            overwrite: true,
            onComplete: () => { heroSnap = heroInner.getBoundingClientRect(); }
          });
      }
    }
  });

  // 双保险：回到前台 / 页面恢复时，首页顶部绝不能残留隐藏状态
  const ensureHeroVisible = () => {
    if (heroInner && window.scrollY < 40) {
      heroInner.style.visibility = "visible";
      heroInner.style.opacity = "1";
    }
  };
  window.addEventListener("pageshow", ensureHeroVisible);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) ensureHeroVisible(); });
  window.addEventListener("load", () => { ensureHeroVisible(); window.setTimeout(ensureHeroVisible, 300); });

  const stageShutter = document.getElementById("stageShutter");
  const canvasHolder = document.getElementById("canvasHolder");

  window.addEventListener("onframe:device", () => {
    if (!stage) return;
    gsap.fromTo(stage, { scale: 0.992 }, {
      scale: 1,
      duration: 0.6,
      ease: "back.out(2.2)",
      clearProps: "transform"
    });
    if (stageShutter && canvasHolder && !canvasHolder.hidden) {
      gsap.fromTo(stageShutter, { opacity: 0.42 }, {
        opacity: 0,
        duration: 0.62,
        ease: "power2.out",
        overwrite: true
      });
    }
  });

  window.addEventListener("onframe:modal-open", () => {
    const modal = document.getElementById("deviceModal");
    if (!modal) return;
    const card = modal.querySelector(".modal-card");
    const backdrop = modal.querySelector(".modal-backdrop");
    if (backdrop) {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
    }
    if (card) {
      gsap.fromTo(card,
        { y: 24, scale: 0.97, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: 0.55, ease: "back.out(1.3)", clearProps: "transform,opacity,visibility" }
      );
    }
    const items = modal.querySelectorAll(".device-item");
    if (items.length) {
      // 入场期间关掉卡片自身的 CSS transform 过渡，避免和 GSAP 逐帧写入互相拉扯
      gsap.set(items, { transition: "none" });
      gsap.from(items, {
        y: 14,
        scale: 0.97,
        duration: 0.45,
        stagger: { amount: 0.34 },
        ease: "back.out(1.5)",
        clearProps: "transform",
        onComplete: () => gsap.set(items, { clearProps: "transition" })
      });
    }
  });

  const upload = document.getElementById("heroUpload");
  if (upload) {
    upload.addEventListener("click", (event) => {
      event.preventDefault();
      const input = document.getElementById("fileInput");
      const studio = document.getElementById("studio");
      if (studio) studio.scrollIntoView({ behavior: "smooth", block: "start" });
      if (input) input.click();
    });
  }

  const heroLibrary = document.getElementById("heroLibrary");
  if (heroLibrary) {
    heroLibrary.addEventListener("click", () => {
      const studio = document.getElementById("studio");
      const libraryBtn = document.getElementById("libraryBtn");
      if (studio) studio.scrollIntoView({ behavior: "auto", block: "start" });
      if (libraryBtn && libraryBtn.focus) libraryBtn.focus({ preventScroll: true });
      if (window.Backframe && window.Backframe.openLibrary) {
        window.Backframe.openLibrary();
      }
    });
  }

  const exportBtn = document.querySelector(".export-btn");
  if (exportBtn && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    exportBtn.addEventListener("pointermove", (event) => {
      const box = exportBtn.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) * 0.14;
      const y = (event.clientY - box.top - box.height / 2) * 0.2;
      gsap.to(exportBtn, { x, y, duration: 0.35, ease: "power2.out" });
    });
    exportBtn.addEventListener("pointerleave", () => {
      gsap.to(exportBtn, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
    });
  }

  // 导出瞬间：一次快门闪光 + 成片轻微弹跳，给「出片」一个反馈
  const playExport = () => {
    const canvas = document.getElementById("previewCanvas");
    if (stageShutter && canvasHolder && !canvasHolder.hidden) {
      gsap.fromTo(stageShutter, { opacity: 0.7 }, {
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (canvas && canvasHolder && !canvasHolder.hidden) {
      gsap.fromTo(canvas, { scale: 0.982 }, {
        scale: 1,
        duration: 0.62,
        ease: "back.out(2.6)",
        clearProps: "transform",
        overwrite: "auto"
      });
    }
  };
  document.querySelectorAll(".export-btn, .stage-export-btn").forEach((btn) => {
    btn.addEventListener("click", playExport);
  });

  // 设备卡：轻微 3D 跟随 + 指针位置高光
  const deviceCard = document.getElementById("deviceCard");
  if (deviceCard && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    gsap.set(deviceCard, { transformPerspective: 900, transformOrigin: "50% 50%" });
    const tiltX = gsap.quickTo(deviceCard, "rotationX", { duration: 0.45, ease: "power2.out" });
    const tiltY = gsap.quickTo(deviceCard, "rotationY", { duration: 0.45, ease: "power2.out" });
    deviceCard.addEventListener("pointermove", (event) => {
      const box = deviceCard.getBoundingClientRect();
      const nx = (event.clientX - box.left) / box.width - 0.5;
      const ny = (event.clientY - box.top) / box.height - 0.5;
      tiltY(nx * 5);
      tiltX(-ny * 4);
      deviceCard.style.setProperty("--mx", ((nx + 0.5) * 100).toFixed(1) + "%");
      deviceCard.style.setProperty("--my", ((ny + 0.5) * 100).toFixed(1) + "%");
    });
    deviceCard.addEventListener("pointerleave", () => {
      tiltX(0);
      tiltY(0);
      deviceCard.style.setProperty("--mx", "50%");
      deviceCard.style.setProperty("--my", "50%");
    });
  }

  window.setTimeout(() => {
    gsap.set([".panel", ".stage"], { clearProps: "opacity,visibility" });
  }, 2600);

  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
