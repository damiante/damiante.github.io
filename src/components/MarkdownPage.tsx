import { loadPageContent } from "@/lib/posts";
import type { PageContent } from "@/lib/markdown";
import { HeroTemplate } from "./templates/HeroTemplate";
import { AboutTemplate } from "./templates/AboutTemplate";
import { BlogListTemplate } from "./templates/BlogListTemplate";
import { ProjectsListTemplate } from "./templates/ProjectsListTemplate";
import { ToolsListTemplate } from "./templates/ToolsListTemplate";
import { BlogPostTemplate } from "./templates/BlogPostTemplate";
import { ProjectPostTemplate } from "./templates/ProjectPostTemplate";

// Template registry - maps template names to their components
const TEMPLATES: Record<string, React.ComponentType<{ content: PageContent }>> = {
  hero: HeroTemplate,
  about: AboutTemplate,
  "blog-list": BlogListTemplate,
  "projects-list": ProjectsListTemplate,
  "tools-list": ToolsListTemplate,
  "blog-post": BlogPostTemplate,
  "project-post": ProjectPostTemplate,
};

interface MarkdownPageProps {
  pageName: string;
}

export const MarkdownPage = ({ pageName }: MarkdownPageProps) => {
  const content = loadPageContent(pageName);
  const TemplateComponent = content?.template && TEMPLATES[content.template];

  if (!content || !TemplateComponent) {
    const error = !content
      ? `Page "${pageName}" not found`
      : !content.template
        ? `Page "${pageName}" is missing a "template" field in frontmatter`
        : `Unknown template "${content.template}". Available templates: ${Object.keys(TEMPLATES).join(', ')}`;
    return <p className="note error" role="alert">{error}</p>;
  }

  return <TemplateComponent content={content} />;
};
