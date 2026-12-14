import { PostContent } from '@/components/PostContent';
import type { Post } from '@/lib/markdown';

interface ProjectSubPageTemplateProps {
  content: Post;
  variants?: string[];
  currentVariant?: string;
  onVariantChange?: (variant: string) => void;
}

export const ProjectSubPageTemplate = ({
  content,
  variants = [],
  currentVariant = 'en',
  onVariantChange
}: ProjectSubPageTemplateProps) => (
  <PostContent
    section="Project"
    title={content.metadata.title}
    date={content.metadata.date}
    tags={content.metadata.tags}
    content={content.content}
  >
    {variants.length > 0 && (
      <div className="rv-seg" role="group" aria-label="Language">
        {variants.map((variant) => (
          <button
            key={variant}
            type="button"
            aria-pressed={variant === currentVariant}
            onClick={() => onVariantChange?.(variant)}
          >
            {variant}
          </button>
        ))}
      </div>
    )}
  </PostContent>
);
