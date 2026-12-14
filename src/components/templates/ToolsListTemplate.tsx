import { Hero } from "@/components/Hero";
import { SectionHead } from "@/components/SectionHead";
import { useCached } from "@/lib/cache";
import type { PageContent } from "@/lib/markdown";

// shortcut: only the 100 most recently pushed repos are seen, paginate if the account outgrows that
const REPOS_URL = "https://api.github.com/users/damiante/repos?sort=pushed&per_page=100";
const THIS_REPO = "damiante.github.io";

interface Repo {
  name: string;
  description: string | null;
  has_pages: boolean;
  topics: string[];
}

const loadTools = async (): Promise<Repo[]> => {
  const res = await fetch(REPOS_URL);
  if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
  const repos: Repo[] = await res.json();
  return repos.filter((repo) => repo.has_pages && repo.name !== THIS_REPO && !repo.topics.includes("unlisted"));
};

interface ToolsListTemplateProps {
  content: PageContent;
}

export const ToolsListTemplate = ({ content }: ToolsListTemplateProps) => {
  const { data: tools, failed } = useCached(loadTools);

  return (
    <>
      <Hero eyebrow="Damian Testa" title={content.title} />
      <SectionHead num="01" title="All tools" />
      <p className="note">{content.description}</p>

      {!tools && !failed && <p className="note">Loading tools...</p>}
      {failed && (
        <p className="note prose">
          Couldn't load the list from GitHub. Try again later, or{" "}
          <a href="https://github.com/damiante?tab=repositories">browse my repositories</a>.
        </p>
      )}

      <div className="grid">
        {tools?.map((tool) => (
          <article key={tool.name} className="rv-card">
            <div className="rv-card__meta rv-eyebrow"><span>Tool</span></div>
            <h2 className="rv-card__title">{tool.name}</h2>
            {tool.description && <p className="rv-card__body">{tool.description}</p>}
            <div className="rv-card__foot">
              {/* Plain <a>: these are separate sites, outside this app's router */}
              <a className="rv-link card-link" href={`/${tool.name}/`} aria-label={`Open the tool: ${tool.name}`}>
                Open the tool →
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
};
