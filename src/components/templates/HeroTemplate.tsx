import { Hero } from "@/components/Hero";
import { SectionHead } from "@/components/SectionHead";
import type { PageContent } from "@/lib/markdown";

interface HeroTemplateProps {
  content: PageContent;
}

export const HeroTemplate = ({ content }: HeroTemplateProps) => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Hero title={content.title || "Damian Testa"} />
      <SectionHead num="01" title="Who I am" />
      <div className="split">
        {content.image && (
          <div className="rv-card">
            <img className="photo" src={content.image} alt={content.imageAlt || ""} />
          </div>
        )}
        <div className="prose">
          <p>{content.subtitle}</p>
          {content.buttonText && (
            <button type="button" className="rv-btn rv-btn--outline" onClick={scrollToAbout}>
              {content.buttonText}
            </button>
          )}
        </div>
      </div>
    </>
  );
};
