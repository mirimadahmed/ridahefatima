const faqItems = [
  {
    question: "What types of services do you offer?",
    answer:
      "I offer custom no-code and low-code development services including web app creation, API integrations, dashboard systems, and workflow automation."
  },
  {
    question: "What do you need from me to start a project?",
    answer:
      "I need your goals, expected features, audience, timeline, and any design or product references. This helps align both strategy and implementation quickly."
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Delivery depends on project complexity, required integrations, and content readiness. After discovery, I provide a clear execution roadmap and milestones."
  },
  {
    question: "Do you offer revisions?",
    answer:
      "Yes. Revisions are part of my process to ensure quality and product-market fit before final delivery."
  }
];

const testimonials = [
  {
    quote:
      "She has been managing the development with incredible skill and precision. Her expertise in Bubble, attention to detail, and dedication are truly impressive.",
    author: "Edouard Romeus",
    role: "CEO Buyerfolio"
  },
  {
    quote:
      "She possesses remarkable skills that help her efficiently manage complex tasks and ensure timely completion.",
    author: "Mir Imad Ahmed",
    role: "CEO Digital Nucleus"
  },
  {
    quote:
      "Her professionalism, attention to detail, and commitment to delivering high-quality results make her an outstanding expert.",
    author: "Ali Azan",
    role: "Bubble Developer"
  }
];

export default function AboutPage() {
  return (
    <div className="space-y-14 pb-6">
      <section className="animate-fade-in space-y-5">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Get To Know</p>
        <h1 className="text-4xl font-semibold uppercase text-text sm:text-5xl">About</h1>
        <p className="max-w-4xl text-zinc-300 md:text-lg">
          I am a creative problem-solver who brings ideas to life through no-code
          development, crafting intuitive and impactful digital experiences.
          I work as a Full Stack Developer focused on practical innovation and
          strong execution.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          { label: "Customers", value: "25" },
          { label: "Awards", value: "3" },
          { label: "Projects", value: "26" }
        ].map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-zinc-800 bg-surface p-6 text-center"
          >
            <p className="text-4xl font-semibold text-text md:text-5xl">{stat.value}</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-zinc-400">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="space-y-5 rounded-2xl border border-zinc-800 bg-surface p-8">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">My Story</p>
        <h2 className="text-3xl font-semibold uppercase text-text">The Story of My Development Journey</h2>
        <p className="leading-relaxed text-zinc-300">
          My journey started with curiosity about technology and its power to
          simplify lives. That curiosity became a purpose-driven career where I
          build user-centered digital systems using Bubble, Webflow, and API
          integrations. I enjoy transforming complex requirements into clear,
          scalable products that teams can confidently manage.
        </p>
        <div className="grid gap-4 pt-2 text-zinc-200 md:grid-cols-2">
          <p>
            <span className="text-zinc-400">Location:</span> Islamabad, Pakistan
          </p>
          <p>
            <span className="text-zinc-400">Phone:</span> +92-3305863582
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-3xl font-semibold uppercase text-text">Testimonials</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.author}
              className="rounded-2xl border border-zinc-800 bg-surface p-6"
            >
              <p className="text-sm leading-relaxed text-zinc-300">{item.quote}</p>
              <p className="mt-5 text-sm font-semibold text-text">{item.author}</p>
              <p className="text-xs uppercase tracking-wide text-zinc-400">{item.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">All You Need to Know</p>
        <h2 className="text-3xl font-semibold uppercase text-text">FAQ</h2>
        <div className="space-y-4">
          {faqItems.map((item) => (
            <article key={item.question} className="rounded-2xl border border-zinc-800 bg-surface p-6">
              <h3 className="text-lg font-medium text-text">{item.question}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
