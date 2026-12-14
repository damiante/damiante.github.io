import { type ReactNode } from 'react';
import { type Components } from 'react-markdown';
import { Chips } from '@/components/Chips';
import { Markdown } from '@/components/Markdown';
import { formatDate } from '@/lib/markdown';

interface PostContentProps {
  section: string;
  title: string;
  date: string;
  tags?: string[];
  content?: string;
  components?: Components;
  /** Extra controls for the details card, such as the language switch */
  children?: ReactNode;
}

export const PostContent = ({ section, title, date, tags, content, components, children }: PostContentProps) => (
  <>
    <h1 className="rv-display">{title}</h1>
    <div className="split">
      <div className="rv-card">
        <div className="rv-card__meta rv-eyebrow">
          <span>{section}</span>
          <span>{formatDate(date)}</span>
        </div>
        <Chips tags={tags} />
        {children}
      </div>
      <Markdown components={components}>{content}</Markdown>
    </div>
  </>
);
