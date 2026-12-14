import { Link } from "react-router-dom";
import { Chips } from "@/components/Chips";
import { formatDate, type PostMetadata } from "@/lib/markdown";

interface PostCardProps {
  post: PostMetadata;
  to: string;
  section: string;
  linkText: string;
}

export const PostCard = ({ post, to, section, linkText }: PostCardProps) => (
  <article className="rv-card">
    <div className="rv-card__meta rv-eyebrow">
      <span>{section}</span>
      <span>{formatDate(post.date)}</span>
    </div>
    <h2 className="rv-card__title">{post.title}</h2>
    {post.excerpt && <p className="rv-card__body clamp">{post.excerpt.replace(/\.*$/, "...")}</p>}
    <Chips tags={post.tags} />
    <div className="rv-card__foot">
      <Link className="rv-link card-link" to={to} aria-label={`${linkText}: ${post.title}`}>
        {linkText} →
      </Link>
    </div>
  </article>
);
