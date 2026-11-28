import { Header } from "portfolio-kit";
import styles from "./Home.module.css";

const navLinks = [
  { href: "#projects", label: "Проекты" },
  { href: "#about", label: "Обо мне" },
];

const socialLinks = [
  { href: "https://t.me/", label: "telegram" },
  { href: "https://www.linkedin.com/", label: "linkedin" },
];

const tags = ["brand", "UX/UI", "product design"];

export function Home() {
  return (
    <div className={styles.page}>
      <Header markSrc="/logo.png" name="I K" links={navLinks} homeHref="/" />
      <main className={styles.stage}>
        <div className={styles.titleSlot}>
          <h1 className={styles.title}>
            <span>Менеджмент</span>
            <span>Артдирекшн</span>
            <span>
              Дизайн
              <span className={styles.dot} aria-hidden="true" />
            </span>
          </h1>
        </div>
        <div className={styles.social}>
          <img className={styles.arrow} src="/arrow.png" width={76} height={68} alt="" />
          <div className={styles.links}>
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <p className={styles.tags}>
          {tags.map((tag, index) => (
            <span key={tag}>
              {index > 0 ? <span className={styles.sep}>•</span> : null}
              {tag}
            </span>
          ))}
        </p>
        <div className={styles.visual}>
          <picture>
            <source media="(max-width: 1023px)" srcSet="/sfera-hero-mobile.png" width={738} height={488} />
            <img src="/sfera-hero.png" alt="" width={2784} height={936} />
          </picture>
        </div>
      </main>
    </div>
  );
}
