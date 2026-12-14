import { Hero } from "@/components/Hero";
import { Markdown } from "@/components/Markdown";
import { SectionHead } from "@/components/SectionHead";
import type { PageContent } from "@/lib/markdown";

interface AboutTemplateProps {
  content: PageContent;
}

export const AboutTemplate = ({ content }: AboutTemplateProps) => {
  const values = content.values || [];

  return (
    <>
      <Hero eyebrow="Damian Testa" title={content.title || "About"} />
      <SectionHead num="01" title="Background" />
      {content.intro && <p className="note">{content.intro}</p>}

      {values.length > 0 && (
        <div className="grid">
          {values.map((value: any) => (
            <article key={value.title} className="rv-card">
              <h2 className="rv-card__title">{value.title}</h2>
              <p className="rv-card__body">{value.description}</p>
            </article>
          ))}
        </div>
      )}

      {content.content && <Markdown>{content.content}</Markdown>}
    </>
  );
};
