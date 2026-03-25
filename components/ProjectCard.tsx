import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="group animate-fade-in overflow-hidden rounded-2xl border border-zinc-800 bg-surface/70 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600">
      <Link href={`/work/${project.slug}`} aria-label={`Open ${project.title} project details`}>
        <div className="relative h-52 w-full overflow-hidden md:h-56">
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <div className="space-y-3 p-6">
          <h3 className="text-xl font-semibold text-text">{project.title}</h3>
          <p className="text-sm leading-relaxed text-zinc-300">{project.shortDescription}</p>
          <span className="inline-flex rounded-full border border-zinc-600 px-3 py-1 text-xs uppercase tracking-wide text-zinc-200 transition-colors group-hover:border-accent group-hover:text-accent">
            View Project
          </span>
        </div>
      </Link>
    </article>
  );
};
