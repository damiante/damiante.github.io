import { useParams, Link } from "react-router-dom";
import { DynamicPost } from "@/components/DynamicPost";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <>
      <div>
        <Link className="rv-link" to="/blog">← Back to Blog</Link>
      </div>
      {slug ? <DynamicPost type="blog" slug={slug} /> : <h1 className="rv-display">Post not found</h1>}
    </>
  );
};

export default BlogPost;
