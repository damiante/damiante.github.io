import { Hero } from "@/components/Hero";
import { PostCard } from "@/components/PostCard";
import { SectionHead } from "@/components/SectionHead";
import { useCached } from "@/lib/cache";
import { loadProjectsMetadata } from "@/lib/posts";
import type { PageContent } from "@/lib/markdown";

interface ProjectsListTemplateProps {
  content: PageContent;
}

export const ProjectsListTemplate = ({ content }: ProjectsListTemplateProps) => {
  const { data, failed } = useCached(loadProjectsMetadata);
  const loading = !data && !failed;
  const projects = data ?? [];

  return (
    <>
      <Hero eyebrow="Damian Testa" title={content.title || "Projects"} />
      <SectionHead num="01" title="All projects" />
      <p className="note">{content.description || "Personal projects and hobby explorations"}</p>

      {loading && <p className="note">Loading projects...</p>}
      {!loading && projects.length === 0 && <p className="note">No projects yet.</p>}

      <div className="grid">
        {projects.map((project) => (
          <PostCard key={project.slug} post={project} to={`/projects/${project.slug}`} section="Project" linkText="See the project" />
        ))}
      </div>
    </>
  );
};
