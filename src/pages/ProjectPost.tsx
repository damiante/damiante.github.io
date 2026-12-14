import { useParams, Link } from "react-router-dom";
import { DynamicPost } from "@/components/DynamicPost";

const ProjectPost = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <>
      <div>
        <Link className="rv-link" to="/projects">← Back to Projects</Link>
      </div>
      {slug ? <DynamicPost type="project" slug={slug} /> : <h1 className="rv-display">Project not found</h1>}
    </>
  );
};

export default ProjectPost;
