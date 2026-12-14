import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

export const Markdown = ({ children, components }: { children?: string; components?: Components }) => (
  <article className="prose">
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={components}>
      {children || ''}
    </ReactMarkdown>
  </article>
);
