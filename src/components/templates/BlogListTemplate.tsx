import { Hero } from "@/components/Hero";
import { PostCard } from "@/components/PostCard";
import { SectionHead } from "@/components/SectionHead";
import { useCached } from "@/lib/cache";
import { loadBlogPostsMetadata } from "@/lib/posts";
import type { PageContent } from "@/lib/markdown";

interface BlogListTemplateProps {
  content: PageContent;
}

export const BlogListTemplate = ({ content }: BlogListTemplateProps) => {
  const { data, failed } = useCached(loadBlogPostsMetadata);
  const loading = !data && !failed;
  const posts = data ?? [];

  return (
    <>
      <Hero eyebrow="Damian Testa" title={content.title || "Blog"} />
      <SectionHead num="01" title="Latest posts" />
      <p className="note">{content.description || "Thoughts on technology, projects, and personal learnings"}</p>

      {loading && <p className="note">Loading posts...</p>}
      {!loading && posts.length === 0 && <p className="note">No blog posts yet.</p>}

      <div className="grid">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} to={`/blog/${post.slug}`} section="Blog" linkText="Read the post" />
        ))}
      </div>
    </>
  );
};
