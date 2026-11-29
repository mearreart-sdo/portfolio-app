import { useLayoutEffect, type RefObject } from "react";

type Box = { top: number; left: number; width: number; height: number };

type ShellRefs = {
  shellRef: RefObject<HTMLDivElement | null>;
  homeRef: RefObject<HTMLElement | null>;
  slotHomeRef: RefObject<HTMLDivElement | null>;
  slotProjectRef: RefObject<HTMLDivElement | null>;
  projectRef: RefObject<HTMLElement | null>;
  desktopSrc: string;
  mobileSrc: string;
};

const HASH = "#sfera";
const FOLLOW = 0.22;
const TOP_EPS = 2;

export function useSiteShell({
  shellRef,
  homeRef,
  slotHomeRef,
  slotProjectRef,
  projectRef,
  desktopSrc,
  mobileSrc,
}: ShellRefs) {
  useLayoutEffect(() => {
    const shell = shellRef.current;
    const homeStage = homeRef.current;
    const slotHome = slotHomeRef.current;
    const slotProject = slotProjectRef.current;
    const project = projectRef.current;
    if (!shell || !homeStage || !slotHome || !slotProject || !project) return;

    const body = document.body;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    body.classList.add("site-shell", "is-mode-home");

    const shared = document.createElement("figure");
    shared.className = "shared-visual";
    shared.setAttribute("data-shared-visual", "");
    const picture = document.createElement("picture");
    const source = document.createElement("source");
    source.media = "(max-width: 1023px)";
    source.srcset = mobileSrc;
    source.width = 738;
    source.height = 488;
    const img = document.createElement("img");
    img.src = desktopSrc;
    img.alt = "";
    img.width = 2784;
    img.height = 936;
    picture.append(source, img);
    shared.append(picture);
    const undockShared = () => {
      shared.classList.remove("is-docked");
      if (shared.parentElement !== body) body.appendChild(shared);
      shared.style.top = "0px";
      shared.style.left = "0px";
      shared.style.right = "auto";
      shared.style.bottom = "auto";
    };
    undockShared();

    let progress = 0;
    let display = 0;
    let intent = 0;
    let intentTimer = 0;
    let raf = 0;
    let settleTimer = 0;
    let inProject = false;
    let leftProjectTop = false;
    let fromBox: Box | null = null;
    let toBox: Box | null = null;
    let pinned = false;
    let docked = false;
    let hiddenHeader = false;
    let lastProjectY = 0;

    const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const almost = (a: number, b: number) => Math.abs(a - b) < 0.0005;
    const mapRange = (value: number, inMin: number, inMax: number) => {
      if (inMax === inMin) return 0;
      return clamp((value - inMin) / (inMax - inMin), 0, 1);
    };
    const readRect = (el: HTMLElement): Box => {
      const r = el.getBoundingClientRect();
      return { top: r.top, left: r.left, width: r.width, height: r.height };
    };
    const applySharedBox = (next: Box) => {
      if (docked) return;
      const dpr = window.devicePixelRatio || 1;
      const snap = (v: number) => Math.round(v * dpr) / dpr;
      shared.style.width = `${snap(next.width)}px`;
      shared.style.height = `${snap(next.height)}px`;
      shared.style.transform = `translate3d(${snap(next.left)}px, ${snap(next.top)}px, 0)`;
    };
    const dockToProject = () => {
      if (docked) return;
      docked = true;
      shared.style.width = "";
      shared.style.height = "";
      shared.style.transform = "";
      shared.style.top = "";
      shared.style.left = "";
      shared.classList.add("is-docked");
      if (shared.parentElement !== slotProject) slotProject.appendChild(shared);
    };
    const undockFromProject = () => {
      if (!docked) return;
      const live = readRect(slotProject);
      docked = false;
      undockShared();
      if (live.width && live.height) {
        toBox = live;
        applySharedBox(live);
      }
    };
    const lockRide = () => {
      fromBox = readRect(slotHome);
      toBox = readRect(slotProject);
      pinned = true;
    };
    const unlockRide = () => {
      pinned = false;
      fromBox = null;
      toBox = null;
    };
    const paintShared = (p: number) => {
      const from = pinned && fromBox ? fromBox : readRect(slotHome);
      const to = pinned && toBox ? toBox : readRect(slotProject);
      if (!from.width || !to.width) return;
      const moveT = easeOut(clamp(p, 0, 1));
      const sizeT = easeOut(clamp(p / 0.22, 0, 1));
      applySharedBox({
        top: from.top + (to.top - from.top) * moveT,
        left: from.left + (to.left - from.left) * moveT,
        width: from.width + (to.width - from.width) * sizeT,
        height: from.height + (to.height - from.height) * sizeT,
      });
    };
    const syncHistory = (on: boolean) => {
      if (!history.replaceState) return;
      const next = on ? location.pathname + location.search + HASH : location.pathname + location.search;
      if (location.pathname + location.search + location.hash !== next) {
        history.replaceState(null, "", next);
      }
    };
    const setHeaderHidden = (next: boolean) => {
      if (hiddenHeader === next) return;
      hiddenHeader = next;
      body.classList.toggle("is-header-hidden", next);
    };
    const setProjectMode = (on: boolean) => {
      if (inProject === on) return;
      inProject = on;
      body.classList.toggle("is-mode-home", !on);
      body.classList.toggle("is-mode-project", on);
      homeStage.setAttribute("aria-hidden", on ? "true" : "false");
      project.setAttribute("aria-hidden", on ? "false" : "true");
      leftProjectTop = false;
      intent = 0;
      if (!on) {
        project.scrollTop = 0;
        setHeaderHidden(false);
        lastProjectY = 0;
      }
      syncHistory(on);
    };
    const paintChrome = (p: number) => {
      shell.style.setProperty("--leave-up", easeOut(mapRange(p, 0, 0.55)).toFixed(4));
      shell.style.setProperty("--leave-social", easeOut(mapRange(p, 0.04, 0.6)).toFixed(4));
      shell.style.setProperty("--arrive-head", easeOut(mapRange(p, 0.48, 0.88)).toFixed(4));
      shell.style.setProperty("--arrive-rest", easeOut(mapRange(p, 0.78, 1)).toFixed(4));
    };
    const settleProject = () => {
      display = 1;
      progress = 1;
      paintChrome(1);
      setProjectMode(true);
      setHeaderHidden(false);
      requestAnimationFrame(() => dockToProject());
    };
    const settleHome = () => {
      display = 0;
      progress = 0;
      paintChrome(0);
      undockFromProject();
      if (fromBox) applySharedBox(fromBox);
      else paintShared(0);
      setProjectMode(false);
      unlockRide();
    };
    const paint = () => {
      display += (progress - display) * FOLLOW;
      if (almost(display, progress)) display = progress;
      paintChrome(display);
      paintShared(display);
      if (display >= 1) {
        settleProject();
        raf = 0;
        return;
      }
      if (display <= 0 && progress <= 0) {
        settleHome();
        raf = 0;
        return;
      }
      if (!almost(display, progress)) raf = requestAnimationFrame(paint);
      else {
        raf = 0;
        if (progress >= 0.997) settleProject();
        else if (progress <= 0.02) settleHome();
      }
    };
    const armSettle = (toProject: boolean) => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        if (toProject) {
          if (!inProject) settleProject();
        } else if (inProject || progress > 0) {
          settleHome();
        }
      }, 700);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const setProgress = (next: number) => {
      const prev = progress;
      progress = clamp(next, 0, 1);
      if (prev < 0.001 && progress > 0.001) {
        undockFromProject();
        lockRide();
      }
      if (prev > 0.999 && progress < 0.999) {
        undockFromProject();
        project.scrollTop = 0;
        setProjectMode(false);
        lockRide();
      }
      if (!pinned && !docked && progress > 0 && progress < 1) lockRide();
      body.classList.toggle("is-transitioning", progress > 0.01 && progress < 0.99);
      if (progress <= 0.02) setHeaderHidden(false);
      else if (progress > prev + 0.01) setHeaderHidden(true);
      else if (progress < prev - 0.01) setHeaderHidden(false);
      kick();
    };
    const clearIntro = () => {
      document.documentElement.classList.remove("is-home-intro", "is-home-intro-play");
      document.querySelector(".home-intro-mark")?.remove();
    };
    const goProject = () => {
      clearIntro();
      if (!pinned) lockRide();
      setProgress(1);
      armSettle(true);
    };
    const goHome = () => {
      project.scrollTop = 0;
      if (!pinned) lockRide();
      setProgress(0);
      armSettle(false);
    };
    const atProjectTop = () => (project.scrollTop || 0) <= TOP_EPS;
    const beginExitToHome = (step: number) => {
      if (!atProjectTop()) return false;
      if (leftProjectTop) {
        intent += 1;
        window.clearTimeout(intentTimer);
        intentTimer = window.setTimeout(() => {
          intent = 0;
        }, 420);
        if (intent < 3) return false;
        leftProjectTop = false;
        intent = 0;
      }
      setProgress(progress - step);
      if (progress <= 0.02) goHome();
      return true;
    };
    const introLocked = () => document.documentElement.classList.contains("is-home-intro");

    const onWheel = (event: WheelEvent) => {
      if (introLocked()) {
        event.preventDefault();
        return;
      }
      if (reduceMotion) {
        if (progress < 1 && event.deltaY > 0) {
          event.preventDefault();
          goProject();
        } else if (inProject && event.deltaY < 0 && atProjectTop() && !leftProjectTop) {
          event.preventDefault();
          goHome();
        }
        return;
      }
      if (inProject && progress >= 1 && display >= 1) {
        const delta = event.deltaY;
        if (delta > 0) {
          if (!atProjectTop() || project.scrollTop + delta > TOP_EPS) leftProjectTop = true;
          return;
        }
        if (!atProjectTop()) {
          leftProjectTop = true;
          return;
        }
        event.preventDefault();
        beginExitToHome(delta < -80 ? 0.1 : 0.055);
        return;
      }
      event.preventDefault();
      const delta = event.deltaY;
      if (delta > 0) {
        intent += 1;
        window.clearTimeout(intentTimer);
        intentTimer = window.setTimeout(() => {
          intent = 0;
        }, 380);
        const step = delta > 80 ? 0.085 : 0.05;
        setProgress(progress + step * (intent >= 3 ? 1.15 : 1));
        if (progress >= 0.997) goProject();
        return;
      }
      intent = Math.max(0, intent - 1);
      setProgress(progress - 0.045);
      if (progress <= 0.02) goHome();
    };
    const onKey = (event: KeyboardEvent) => {
      if (introLocked()) {
        if (["ArrowDown", "PageDown", " ", "ArrowUp", "PageUp"].includes(event.key)) event.preventDefault();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        if (progress < 1 && !inProject) {
          event.preventDefault();
          setProgress(progress + 0.12);
          if (progress >= 0.997) goProject();
        }
      }
      if (event.key === "ArrowUp" || event.key === "PageUp" || event.key === "Home") {
        if (inProject) {
          if (!atProjectTop()) return;
          event.preventDefault();
          if (leftProjectTop) {
            leftProjectTop = false;
            return;
          }
          goHome();
        } else if (progress > 0 && progress < 1) {
          event.preventDefault();
          setProgress(progress - 0.12);
        }
      }
    };
    let touchY: number | null = null;
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (introLocked()) {
        event.preventDefault();
        return;
      }
      if (touchY == null) return;
      const y = event.touches[0]?.clientY;
      if (y == null) return;
      const dy = touchY - y;
      touchY = y;
      if (Math.abs(dy) < 2) return;
      if (inProject && progress >= 1 && display >= 1) {
        if (dy > 0) {
          leftProjectTop = true;
          return;
        }
        if (!atProjectTop()) {
          leftProjectTop = true;
          return;
        }
        event.preventDefault();
        beginExitToHome(Math.abs(dy) * 0.0018);
        return;
      }
      event.preventDefault();
      setProgress(progress + dy * 0.0018);
      if (progress >= 0.997) goProject();
      if (progress <= 0.02) goHome();
    };
    const onProjectScroll = () => {
      const y = project.scrollTop || 0;
      if (y > TOP_EPS) leftProjectTop = true;
      if (inProject) {
        const delta = y - lastProjectY;
        if (y <= 8) setHeaderHidden(false);
        else if (delta > 6) setHeaderHidden(true);
        else if (delta < -6) setHeaderHidden(false);
      }
      lastProjectY = y;
    };
    const onResize = () => {
      if (progress > 0 && progress < 1) {
        undockFromProject();
        lockRide();
        paintShared(display);
        return;
      }
      if (inProject) {
        fromBox = readRect(slotHome);
        if (!docked) dockToProject();
        return;
      }
      unlockRide();
      paintShared(0);
    };
    const onHeaderClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const button = target.closest("button");
      const link = target.closest("a");
      if (button) {
        event.preventDefault();
        setHeaderHidden(false);
        goProject();
        return;
      }
      if (!link || !link.closest("header")) return;
      const href = link.getAttribute("href") || "";
      if (link.querySelector("img")) {
        event.preventDefault();
        setHeaderHidden(false);
        goHome();
        return;
      }
      if (href === "#sfera" || href === "#projects") {
        event.preventDefault();
        setHeaderHidden(false);
        goProject();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("resize", onResize);
    project.addEventListener("scroll", onProjectScroll, { passive: true });
    document.addEventListener("click", onHeaderClick);

    const startInProject = location.hash === HASH;
    if (startInProject) {
      progress = 1;
      display = 1;
      paintChrome(1);
      setProjectMode(true);
      requestAnimationFrame(() => dockToProject());
    } else {
      progress = 0;
      display = 0;
      setProjectMode(false);
      paintChrome(0);
      paintShared(0);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(intentTimer);
      window.clearTimeout(settleTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
      project.removeEventListener("scroll", onProjectScroll);
      document.removeEventListener("click", onHeaderClick);
      shared.remove();
      body.classList.remove("site-shell", "is-mode-home", "is-mode-project", "is-transitioning", "is-header-hidden");
    };
  }, [desktopSrc, homeRef, mobileSrc, projectRef, shellRef, slotHomeRef, slotProjectRef]);
}
