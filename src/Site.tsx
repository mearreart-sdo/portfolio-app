import { useEffect, useRef, useState } from "react";
import { Header, ProjectPage, sferaCover } from "portfolio-kit";
import { AboutStage } from "./About";
import { asset } from "./asset";
import { HomeStage, useHomeIntro } from "./Home";
import { ProjectCase } from "./ProjectCase";
import { useSiteShell } from "./useSiteShell";
import "./shell.css";

const navLinks = [
  { href: "#sfera", label: "Проекты" },
  { href: "#about", label: "Обо мне" },
];

const HOME_TITLE = "Менеджмент · Артдирекшн · Дизайн";

function readView(): "shell" | "about" {
  if (typeof window === "undefined") return "shell";
  return window.location.hash === "#about" ? "about" : "shell";
}

export function Site() {
  const [view, setView] = useState<"shell" | "about">(readView);
  const [playIntro] = useState(() => typeof window !== "undefined" && window.location.hash === "");

  useEffect(() => {
    const sync = () => setView(readView());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    document.title = view === "about" ? "Обо мне" : HOME_TITLE;
  }, [view]);

  useEffect(() => {
    if (view !== "about") return;
    const onClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest("header")) return;
      if (target.closest("button")) {
        event.preventDefault();
        location.hash = "#sfera";
        return;
      }
      const link = target.closest("a");
      if (!link) return;
      if (link.querySelector("img")) {
        event.preventDefault();
        history.replaceState(null, "", location.pathname + location.search);
        setView("shell");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [view]);

  return (
    <div className={view === "about" ? "home-page" : "home-page site-shell"}>
      <Header markSrc={asset("logo.png")} name="I K" links={navLinks} homeHref={import.meta.env.BASE_URL} />
      {view === "about" ? <AboutStage /> : <Shell playIntro={playIntro} />}
    </div>
  );
}

function Shell({ playIntro }: { playIntro: boolean }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLElement>(null);
  const slotHomeRef = useRef<HTMLDivElement>(null);
  const slotProjectRef = useRef<HTMLDivElement>(null);
  const projectRef = useRef<HTMLElement>(null);

  useHomeIntro(playIntro);
  useSiteShell({
    shellRef,
    homeRef,
    slotHomeRef,
    slotProjectRef,
    projectRef,
    // Full-res file synced from portfolio-kit/src/assets/sfera-cover.jpg
    coverSrc: asset(sferaCover.fileName),
    coverWidth: sferaCover.width,
    coverHeight: sferaCover.height,
  });

  return (
    <div className="shell" ref={shellRef}>
      <HomeStage stageRef={homeRef} slotRef={slotHomeRef} />
      <main className="project-panel" id="sfera" aria-label="Sfera" aria-hidden="true" ref={projectRef}>
        <ProjectPage>
          <ProjectCase slotRef={slotProjectRef} />
        </ProjectPage>
      </main>
    </div>
  );
}
