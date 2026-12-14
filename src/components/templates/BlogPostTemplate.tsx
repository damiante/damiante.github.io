import { PostContent } from '@/components/PostContent';
import type { PageContent } from '@/lib/markdown';

interface BlogPostTemplateProps {
  content: PageContent;
}

export const BlogPostTemplate = ({ content }: BlogPostTemplateProps) => (
  <PostContent
    section="Blog"
    title={content.title}
    date={content.date}
    tags={content.tags}
    content={content.content}
    components={{
      a: ({ href, children }) => (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ),
    }}
  />
);
