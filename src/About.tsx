import { Fragment, type ReactNode } from "react";
import { asset } from "./asset";
import { socialLinks } from "./Home";
import "./about.css";

const aboutLines = ["Руковожу дизайном", "в IT и финтех: Т1, ВТБ,", "Газпромбанк."];

const aboutLead =
  "Выстраиваю и масштабирую дизайн\u2011функции, создаю дизайн\u2011системы и слежу, чтобы продуктовый и коммуникационный дизайн работали как единое целое.";

export function AboutStage({ visual }: { visual?: ReactNode }) {
  return (
    <section className="about-stage" aria-label="Обо мне">
      <h1 className="about-title">
        {aboutLines.map((line, index) => (
          <Fragment key={line}>
            {index > 0 ? " " : null}
            <span className="about-line">{line}</span>
          </Fragment>
        ))}
      </h1>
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
      <p className="about-lead">{aboutLead}</p>
      <div className="about-visual">
        {visual ?? (
          <img src={asset("sfera-cover.jpg")} alt="" width={2784} height={936} decoding="async" />
        )}
      </div>
    </section>
  );
}
