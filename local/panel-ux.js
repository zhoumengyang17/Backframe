/* Backframe · 编辑栏分区导航 / 编号同步
   独立于 app.js：只负责面板内的快速跳转、滚动高亮与分区编号。 */
(function () {
  "use strict";

  function initPanelNav() {
    const panel = document.querySelector(".panel");
    const nav = document.getElementById("panelNav");
    if (!panel || !nav) return;

    const items = Array.from(nav.querySelectorAll("[data-panel-target]"));
    const allSections = () =>
      Array.from(panel.querySelectorAll(".panel-section[data-panel-section]"));

    const visibleSections = () =>
      allSections().filter((sec) => !sec.hidden && getComputedStyle(sec).display !== "none");

    let activeLockedId = "";
    let activeLockedUntil = 0;

    function renumber() {
      const visible = visibleSections();
      visible.forEach((sec, index) => {
        const no = sec.querySelector(".step-no");
        if (no) no.textContent = String(index + 1).padStart(2, "0");
      });
      items.forEach((btn) => {
        const target = document.getElementById(btn.dataset.panelTarget);
        const show = !!target && visible.includes(target);
        btn.hidden = !show;
      });
    }

    function setActive(id, fromSpy) {
      const active = items.find((btn) => btn.dataset.panelTarget === id && !btn.hidden);
      items.forEach((btn) => {
        const on = btn === active;
        btn.classList.toggle("is-active", on);
        if (on) btn.setAttribute("aria-current", "true");
        else btn.removeAttribute("aria-current");
      });
      if (active && nav.scrollWidth > nav.clientWidth + 2) {
        const nr = nav.getBoundingClientRect();
        const br = active.getBoundingClientRect();
        if (br.left < nr.left + 10 || br.right > nr.right - 10) {
          const targetLeft = nav.scrollLeft + (br.left - nr.left) - (nr.width - br.width) / 2;
          nav.scrollTo({ left: Math.max(0, targetLeft), behavior: fromSpy ? "auto" : "smooth" });
        }
      }
    }

    function navHeight() {
      return nav.getBoundingClientRect().height || 0;
    }

    function scrollToSection(id) {
      const sec = document.getElementById(id);
      if (!sec || sec.hidden) return;
      const pr = panel.getBoundingClientRect();
      const sr = sec.getBoundingClientRect();
      const top = Math.max(0, Math.round(panel.scrollTop + (sr.top - pr.top) - navHeight() - 2));
      const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      activeLockedId = id;
      activeLockedUntil = Date.now() + (reduce ? 120 : 680);
      setActive(id, false);
      panel.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    }

    items.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.panelTarget) scrollToSection(btn.dataset.panelTarget);
      });
    });

    let ticking = false;
    function spy() {
      ticking = false;
      const list = visibleSections();
      if (!list.length) return;
      if (activeLockedId && Date.now() < activeLockedUntil) {
        setActive(activeLockedId, true);
        return;
      }
      activeLockedId = "";
      const pr = panel.getBoundingClientRect();
      const offset = navHeight() + 2;
      const line = pr.top + offset + Math.min(110, Math.max(28, pr.height * 0.16));
      let current = list[0].id;
      for (const sec of list) {
        const top = sec.getBoundingClientRect().top;
        if (top <= line) current = sec.id;
        else break;
      }
      if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 4) {
        current = list[list.length - 1].id;
      }
      setActive(current, true);
    }

    function scheduleSpy() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(spy);
    }

    panel.addEventListener("scroll", scheduleSpy, { passive: true });
    window.addEventListener("resize", () => {
      renumber();
      scheduleSpy();
    });

    const vertical = document.getElementById("verticalPanel");
    if (vertical && "MutationObserver" in window) {
      new MutationObserver(() => {
        renumber();
        scheduleSpy();
      }).observe(vertical, { attributes: true, attributeFilter: ["hidden", "style", "class"] });
    }

    renumber();
    scheduleSpy();
    window.addEventListener("load", () => {
      renumber();
      scheduleSpy();
    });
    window.setTimeout(() => {
      renumber();
      scheduleSpy();
    }, 500);
    window.setTimeout(() => {
      renumber();
      scheduleSpy();
    }, 1600);

    window.__bfPanelSync = () => {
      renumber();
      scheduleSpy();
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPanelNav);
  } else {
    initPanelNav();
  }
})();