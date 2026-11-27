import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Studio from "./pages/Studio";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { projects } from "./data/projects";

export type Page = "home" | "projects" | "project" | "studio" | "services" | "contact";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [projectId, setProjectId] = useState<string>(projects[0].id);

  const navigate = useCallback((p: Page) => {
    setPage(p);
  }, []);

  const openProject = useCallback((id: string) => {
    setProjectId(id);
    setPage("project");
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [page, projectId]);

  const currentProject = projects.find((p) => p.id === projectId) ?? projects[0];

  return (
    <div className="min-h-screen bg-ivory font-sans text-charcoal">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <Nav page={page} onNavigate={navigate} />
      <div id="main">
        {page === "home" && <Home onNavigate={navigate} onOpenProject={openProject} />}
        {page === "projects" && <Projects onNavigate={navigate} onOpenProject={openProject} />}
        {page === "project" && (
          <ProjectDetail project={currentProject} onNavigate={navigate} onOpenProject={openProject} />
        )}
        {page === "studio" && <Studio onNavigate={navigate} />}
        {page === "services" && <Services onNavigate={navigate} />}
        {page === "contact" && <Contact />}
      </div>
      <Footer onNavigate={navigate} />
    </div>
  );
}
