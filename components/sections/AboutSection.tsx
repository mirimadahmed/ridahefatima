const stats = [
  { label: "Customers", value: "25" },
  { label: "Awards", value: "3" },
  { label: "Projects", value: "26" }
];

export const AboutSection = () => {
  return (
    <section className="animate-fade-in space-y-10 py-12">
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-zinc-800 bg-surface p-6 text-center"
          >
            <p className="text-4xl font-semibold text-text md:text-5xl">{stat.value}</p>
            <p className="mt-2 text-sm uppercase tracking-wide text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Get To Know</p>
        <h2 className="text-3xl font-semibold uppercase text-text md:text-4xl">About</h2>
        <p className="max-w-4xl text-zinc-300 md:text-lg">
          I am a creative problem-solver who brings ideas to life through no-code
          development, crafting intuitive and impactful digital experiences.
          As a Full Stack Developer, I focus on practical systems, scalable
          workflows, and modern interfaces that create measurable business value.
        </p>
      </div>
    </section>
  );
};
