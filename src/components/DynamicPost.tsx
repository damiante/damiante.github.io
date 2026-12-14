import { useEffect, useState } from "react";
import type { PageContent } from "@/lib/markdown";
import { BlogPostTemplate } from "./templates/BlogPostTemplate";
import { ProjectPostTemplate } from "./templates/ProjectPostTemplate";
import { parsePageContent } from "@/lib/markdown";

interface DynamicPostProps {
  type: "blog" | "project";
  slug: string;
}

export const DynamicPost = ({ type, slug }: DynamicPostProps) => {
  const [content, setContent] = useState<PageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const basePath = type === "blog" ? "blog-posts" : "projects";
        const modules = import.meta.glob('../../content/**/*.md', {
          eager: false,
          query: '?raw',
          import: 'default'
        });

        let found = false;
        for (const path in modules) {
          const filename = path.split('/').pop() || '';
          const pathType = path.includes('/blog-posts/') ? 'blog' : path.includes('/projects/') ? 'project' : null;

          // Check for flat file: projects/slug.md or blog-posts/slug.md
          if (pathType === type && filename === `${slug}.md`) {
            const module = await modules[path]() as string;
            const parsedContent = parsePageContent(module);

            // Add default template if not specified
            if (!parsedContent.template) {
              parsedContent.template = type === "blog" ? "blog-post" : "project-post";
            }

            setContent(parsedContent);
            found = true;
            break;
          }

          // Check for directory structure: projects/slug/index.md
          if (pathType === type && filename === 'index.md') {
            const pathParts = path.split('/');
            const parentDir = pathParts[pathParts.length - 2];
            if (parentDir === slug) {
              const module = await modules[path]() as string;
              const parsedContent = parsePageContent(module);

              // Add default template if not specified
              if (!parsedContent.template) {
                parsedContent.template = type === "blog" ? "blog-post" : "project-post";
              }

              setContent(parsedContent);
              found = true;
              break;
            }
          }
        }

        if (!found) {
          setError(`${type === "blog" ? "Blog post" : "Project"} not found`);
        }
      } catch (err: any) {
        console.error(`Failed to load ${type} post:`, err);
        setError(`Failed to load post: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [type, slug]);

  if (loading) {
    return <p className="note">Loading...</p>;
  }

  if (error || !content) {
    return <p className="note error" role="alert">{error || "Failed to load content"}</p>;
  }

  const Template = type === "blog" ? BlogPostTemplate : ProjectPostTemplate;
  return <Template content={content} />;
};
