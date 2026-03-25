import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center gap-5 text-center">
      <p className="text-sm uppercase tracking-[0.25em] text-zinc-400">404</p>
      <h1 className="text-3xl font-semibold text-text">Project Not Found</h1>
      <p className="max-w-md text-zinc-300">
        The project you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/work"
        className="inline-flex rounded-full border border-zinc-700 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-zinc-200 transition-all duration-300 hover:border-accent hover:text-accent"
      >
        Browse Projects
      </Link>
    </div>
  );
}
