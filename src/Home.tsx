import { DisplayTitle, Header, PageLayout, SocialLinks, Tagline } from "portfolio-kit";

const navLinks = [
  { href: "#projects", label: "Проекты" },
  { href: "#about", label: "Обо мне" },
];

const socialLinks = [
  { href: "https://t.me/", label: "telegram" },
  { href: "https://www.linkedin.com/", label: "linkedin" },
];

const tags = ["brand", "UX/UI", "product design", "web", "mobile"];

export function Home() {
  return (
    <PageLayout
      header={<Header markSrc="/logo.png" name="I K" links={navLinks} homeHref="/" />}
      title={<DisplayTitle lines={["Менеджмент", "Артдирекшн", "Дизайн"]} />}
      social={<SocialLinks arrowSrc="/arrow.png" links={socialLinks} />}
      tags={<Tagline items={tags} />}
      visual={<img src="/sfera-hero.png" alt="" />}
    />
  );
}
