import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PostCard } from '@/components/PostCard';
import { PostContent } from '@/components/PostContent';
import { SectionHead } from '@/components/SectionHead';
import type { PageContent, PostMetadata } from '@/lib/markdown';
import { loadProjectSubPages, loadProjectSubPagesWithVariants } from '@/lib/posts';

interface ProjectPostTemplateProps {
  content: PageContent;
}

export const ProjectPostTemplate = ({ content }: ProjectPostTemplateProps) => {
  const { slug } = useParams<{ slug: string }>();
  const [subPages, setSubPages] = useState<PostMetadata[]>([]);
  const [loadingSubPages, setLoadingSubPages] = useState(true);

  useEffect(() => {
    if (slug) {
      // Check if this project uses variants
      const hasVariants = content.template === 'project-post-variants';

      const loadFunction = hasVariants
        ? loadProjectSubPagesWithVariants
        : loadProjectSubPages;

      loadFunction(slug)
        .then(setSubPages)
        .catch(console.error)
        .finally(() => setLoadingSubPages(false));
    }
  }, [slug, content.template]);

  return (
    <>
      <PostContent
        section="Project"
        title={content.title}
        date={content.date}
        tags={content.tags}
        content={content.content}
      />

      {!loadingSubPages && subPages.length > 0 && (
        <>
          <SectionHead num="01" title="Related pages" />
          <div className="grid">
            {subPages.map((subPage) => (
              <PostCard
                key={subPage.slug}
                post={subPage}
                to={`/projects/${slug}/${subPage.slug}`}
                section="Page"
                linkText="Read the page"
              />
            ))}
          </div>
        </>
      )}
    </>
  );
};
