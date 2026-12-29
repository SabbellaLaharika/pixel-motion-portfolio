import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsArchive from "@/components/projects/ProjectsArchive";

export const metadata = {
  title: "All Engineering Projects | Sabbella Laharika",
  description:
    "Searchable archive of system architecture, distributed systems, AI/LLM, and full-stack engineering repositories by Sabbella Laharika.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <ProjectsArchive />
      <Footer />
    </main>
  );
}
