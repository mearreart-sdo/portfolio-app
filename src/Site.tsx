import { useRef } from "react";
import { Header, ProjectPage, sferaCover } from "portfolio-kit";
import { asset } from "./asset";
import { HomeStage, useHomeIntro } from "./Home";
import { ProjectCase } from "./ProjectCase";
import { useSiteShell } from "./useSiteShell";
import "./shell.css";

const navLinks = [
  { href: "#sfera", label: "Проекты" },
  { href: "#about", label: "Обо мне" },
];

export function Site() {
  const shellRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLElement>(null);
  const slotHomeRef = useRef<HTMLDivElement>(null);
  const slotProjectRef = useRef<HTMLDivElement>(null);
  const projectRef = useRef<HTMLElement>(null);
  const startAtHome = typeof window === "undefined" || window.location.hash !== "#sfera";

  useHomeIntro(startAtHome);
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
    <div className="home-page site-shell">
      <Header markSrc={asset("logo.png")} name="I K" links={navLinks} homeHref={import.meta.env.BASE_URL} />
      <div className="shell" ref={shellRef}>
        <HomeStage stageRef={homeRef} slotRef={slotHomeRef} />
        <main className="project-panel" id="sfera" aria-label="Sfera" aria-hidden="true" ref={projectRef}>
          <ProjectPage>
            <ProjectCase slotRef={slotProjectRef} />
          </ProjectPage>
        </main>
      </div>
    </div>
  );
}
