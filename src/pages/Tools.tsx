import { Navigation } from "@/components/Navigation";
import { MarkdownPage } from "@/components/MarkdownPage";
import { Footer } from "@/components/Footer";

const ToolsPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <MarkdownPage pageName="tools" />
      <Footer />
    </div>
  );
};

export default ToolsPage;
