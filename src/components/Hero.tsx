interface HeroProps {
  title: string;
  eyebrow?: string;
}

export const Hero = ({ title, eyebrow }: HeroProps) => (
  <section className="rv-hero rv-hero--right">
    <div className="rv-hero__art" aria-hidden="true">
      {/* sync: paint with the page, so the art doesn't blink between sections */}
      <img src="/images/pool.webp" alt="" decoding="sync" />
    </div>
    <div className="rv-hero__text">
      {eyebrow && <span className="rv-eyebrow rv-hero__eyebrow">{eyebrow}</span>}
      <h1 className="rv-hero__title">{title}</h1>
    </div>
  </section>
);
