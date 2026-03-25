import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => {
  return projects.map((project) => ({ slug: project.slug }));
};

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-10 pb-6">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Works</p>
        <h1 className="text-4xl font-semibold text-text sm:text-5xl">{project.title}</h1>
        <p className="max-w-4xl text-zinc-300 md:text-lg">{project.intro}</p>
      </section>

      <section className="grid gap-5 rounded-2xl border border-zinc-800 bg-surface p-6 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-400">Client</p>
          <p className="mt-2 text-zinc-200">{project.client}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-400">Tool</p>
          <p className="mt-2 text-zinc-200">{project.tool}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-400">Visit here</p>
          {project.externalLink ? (
            <a
              href={project.externalLink}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex text-zinc-200 underline-offset-4 hover:text-accent hover:underline"
            >
              View Project
            </a>
          ) : (
            <p className="mt-2 text-zinc-500">Private project</p>
          )}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {project.images.map((image) => (
          <div key={image} className="relative h-60 overflow-hidden rounded-2xl border border-zinc-800 md:h-72">
            <Image
              src={image}
              alt={`${project.title} preview`}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <p className="text-zinc-300 md:text-lg">{project.description}</p>

        <div>
          <h2 className="text-2xl font-semibold text-text">Key Features</h2>
          <ul className="mt-4 grid list-inside list-disc gap-2 text-zinc-300 md:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-text">Technologies Used</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div>
        <Link
          href="/work"
          className="inline-flex rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
        >
          Back to Projects
        </Link>
      </div>
    </div>
  );
}
