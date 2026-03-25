export const HeroSection = () => {
  return (
    <section className="animate-fade-in space-y-8 py-10 md:py-14">
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">The</p>
      <div className="space-y-6">
        <h1 className="max-w-4xl text-4xl font-semibold uppercase leading-[1.05] text-text sm:text-5xl lg:text-7xl">
          Full Stack Developer
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-zinc-300 md:text-lg">
          Offering no-code and low-code solutions tailored to streamline business
          processes and boost efficiency. I build modern, high-impact products
          using Bubble, Webflow, and API integrations.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {[
          "Bubble",
          "Webflow",
          "API Integrations",
          "No-code/Low-code Development"
        ].map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-zinc-700 px-3 py-1 text-sm text-zinc-200"
          >
            {skill}
          </span>
        ))}
      </div>

      <a
        href="https://wa.me/+923305863582"
        target="_blank"
        rel="noreferrer"
        aria-label="Get in touch on WhatsApp"
        className="inline-flex items-center rounded-full border border-accent bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-canvas transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffe4a1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        Get in Touch
      </a>
    </section>
  );
};
