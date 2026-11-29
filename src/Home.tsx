import { useLayoutEffect } from "react";
import { Header } from "portfolio-kit";
import { asset } from "./asset";
import "./home.css";

const navLinks = [
  { href: "#projects", label: "Проекты" },
  { href: "#about", label: "Обо мне" },
];

const socialLinks = [
  { href: "https://t.me/", label: "telegram" },
  { href: "https://www.linkedin.com/", label: "linkedin" },
];

const titleLines = ["Менеджмент", "Артдирекшн", "Дизайн"];
const tags = ["brand", "UX/UI", "product design"];

function playHomeIntro() {
  const root = document.documentElement;
  const mark = document.querySelector("header img");
  const rect = mark?.getBoundingClientRect();
  if (!(mark instanceof HTMLImageElement) || !rect || rect.width < 2) {
    root.classList.remove("is-home-intro", "is-home-intro-play");
    return;
  }

  const dpr = window.devicePixelRatio || 1;
  const snap = (value: number) => Math.round(value * dpr) / dpr;
  const size = snap(rect.width);
  const top = snap(rect.top);
  const endLeft = snap(rect.left);
  const startLeft = snap(window.innerWidth / 2 - size / 2);

  const clone = document.createElement("div");
  clone.className = "home-intro-mark";
  clone.setAttribute("aria-hidden", "true");
  clone.style.width = `${size}px`;
  clone.style.height = `${size}px`;

  const dot = document.createElement("span");
  dot.className = "home-intro-dot";
  const img = document.createElement("img");
  img.src = mark.currentSrc || mark.src;
  img.alt = "";
  clone.append(dot, img);

  const at = (x: number, scale: number) => `translate3d(${x}px, ${top}px, 0) scale(${scale})`;
  const along = (progress: number) => startLeft + (endLeft - startLeft) * progress;
  clone.style.transform = at(startLeft, 0.5);
  document.body.appendChild(clone);
  root.classList.add("is-home-intro-play");

  const duration = 4800;
  const shot = (ms: number, scale: number, progress: number) => ({
    transform: at(along(progress), scale),
    easing: "linear",
    offset: ms / duration,
  });
  const animation = clone.animate(
    [
      shot(0, 0.5, 0),
      shot(500, 0.5, 0),
      shot(650, 0.952, 0),
      shot(750, 1.097, 0),
      shot(850, 1, 0),
      shot(1050, 1, 0.015),
      shot(1120, 1, 0.072),
      shot(1200, 1, 0.361),
      shot(1280, 1, 0.996),
      shot(1360, 1, 1),
      shot(duration, 1, 1),
    ],
    { duration, fill: "forwards" },
  );

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clone.remove();
    root.classList.remove("is-home-intro", "is-home-intro-play");
  };
  animation.finished.then(finish).catch(finish);
  window.setTimeout(finish, 4500);
}

function useHomeIntro() {
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    document.documentElement.classList.add("is-home-intro");
    const frame = requestAnimationFrame(() => playHomeIntro());
    return () => {
      cancelAnimationFrame(frame);
      document.querySelector(".home-intro-mark")?.remove();
      document.documentElement.classList.remove("is-home-intro", "is-home-intro-play");
    };
  }, []);
}

export function Home() {
  useHomeIntro();

  return (
    <div className="home-page">
      <Header markSrc={asset("logo.png")} name="I K" links={navLinks} homeHref={import.meta.env.BASE_URL} />
      <main className="home-stage">
        <div className="home-title">
          <h1 className="text-h1">
            {titleLines.map((line, index) => (
              <span key={line}>
                {line}
                {index === titleLines.length - 1 ? (
                  <span className="text-h1-dot" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </h1>
        </div>
        <div className="home-social">
          <img className="home-arrow" src={asset("arrow.png")} width={76} height={68} alt="" />
          <div className="home-links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <p className="home-tags">
          {tags.map((tag, index) => (
            <span key={tag}>
              {index > 0 ? <span className="home-sep">•</span> : null}
              {tag}
            </span>
          ))}
        </p>
        <div className="home-visual">
          <picture>
            <source media="(max-width: 1023px)" srcSet={asset("sfera-hero-mobile.png")} width={738} height={488} />
            <img src={asset("sfera-hero.png")} alt="" width={2784} height={936} />
          </picture>
        </div>
      </main>
    </div>
  );
}
