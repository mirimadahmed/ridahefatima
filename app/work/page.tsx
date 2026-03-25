import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function WorkPage() {
  return (
    <div className="space-y-10 pb-6">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Portfolio</p>
        <h1 className="text-4xl font-semibold uppercase text-text sm:text-5xl">Projects</h1>
        <p className="max-w-3xl text-zinc-300 md:text-lg">
          A curated set of delivered products built as a Full Stack Developer
          with Bubble, Webflow, and API Integrations.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </div>
  );
}
