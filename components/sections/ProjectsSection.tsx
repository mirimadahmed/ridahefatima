import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { homeProjects } from "@/data/projects";

export const ProjectsSection = () => {
  return (
    <section className="space-y-8 py-10">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Creative Solutions</p>
        <h2 className="text-3xl font-semibold uppercase text-text md:text-4xl">Projects</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {homeProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <Link
        href="/work"
        aria-label="View all projects"
        className="inline-flex items-center rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        See More Projects
      </Link>
    </section>
  );
};
