import { useEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Footer } from "@/components/Footer";
import { preload } from "@/lib/cache";
import { loadBlogPostsMetadata, loadProjectsMetadata } from "@/lib/posts";

export const Layout = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // Have the lists ready before they're clicked. A failure is reported by the page that needs it.
  useEffect(() => {
    preload(loadBlogPostsMetadata).catch(() => {});
    preload(loadProjectsMetadata).catch(() => {});
  }, []);

  // New pages start at the top; back and forward keep the browser's own position
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return (
    <div className="page">
      <Navigation>
        <ThemeToggle />
      </Navigation>
      <main className="stack">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
