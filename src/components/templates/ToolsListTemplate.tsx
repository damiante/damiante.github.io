import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import type { PageContent } from "@/lib/markdown";

// shortcut: only the 100 most recently pushed repos are seen, paginate if the account outgrows that
const REPOS_URL = "https://api.github.com/users/damiante/repos?sort=pushed&per_page=100";
const THIS_REPO = "damiante.github.io";

interface Repo {
  name: string;
  description: string | null;
  has_pages: boolean;
}

interface ToolsListTemplateProps {
  content: PageContent;
}

export const ToolsListTemplate = ({ content }: ToolsListTemplateProps) => {
  const [tools, setTools] = useState<Repo[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    fetch(REPOS_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
        return res.json();
      })
      .then((repos: Repo[]) => {
        setTools(repos.filter((repo) => repo.has_pages && repo.name !== THIS_REPO));
        setStatus("ready");
      })
      .catch((err) => {
        console.error("Failed to load tools", err);
        setStatus("error");
      });
  }, []);

  return (
    <section id="tools" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">{content.title}</h2>
          <p className="text-lg text-muted-foreground">{content.description}</p>
        </div>

        {status === "loading" && (
          <p className="text-center text-muted-foreground">Loading tools...</p>
        )}
        {status === "error" && (
          <p className="text-center text-muted-foreground">
            Couldn't load the list from GitHub. Try again later, or{" "}
            <a href="https://github.com/damiante?tab=repositories" className="text-primary underline">
              browse my repositories
            </a>
            .
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {tools.map((tool) => (
            // Plain <a>: these are separate sites, outside this app's router
            <a key={tool.name} href={`/${tool.name}/`}>
              <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border group h-full">
                <h3 className="text-2xl font-bold text-foreground mb-3 flex items-center justify-between">
                  {tool.name}
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </h3>
                <p className="text-muted-foreground leading-relaxed">{tool.description}</p>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
