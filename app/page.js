import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/20 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="text-lg font-semibold tracking-tight text-white"
          >
            Manish Rao
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-white md:flex">
            <a
              href="#about"
              className="transition hover:text-white/80 hover:underline"
            >
              About
            </a>
            <a
              href="#skills"
              className="transition hover:text-white/80 hover:underline"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="transition hover:text-white/80 hover:underline"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="transition hover:text-white/80 hover:underline"
            >
              Contact
            </a>
          </nav>
          <a
            href="#projects"
            className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-white/25 focus:outline-none focus:ring-2 focus:ring-white/30"
          >
            View work
          </a>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <section
          id="home"
          className="relative flex min-h-screen items-center justify-center px-6 py-24 text-white animate-fade-in"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-950 via-slate-950 to-indigo-900" />
          <div className="absolute inset-0 -z-10 bg-black/30" />
          <div className="mx-auto w-full max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="max-w-xl">
                <div className="rounded-3xl bg-black/35 p-10 shadow-lg shadow-black/30 backdrop-blur">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
                    <Image
                      src="/profile.jpg"
                      alt="Manish Rao"
                      width={100}
                      height={100}
                      priority
                      className="h-24 w-24 rounded-full border border-white/30 object-cover shadow-lg"
                    />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-white/70">
                        Hello, I&apos;m
                      </p>
                      <h1 className="mt-2 text-5xl font-semibold tracking-tight text-white drop-shadow-lg sm:text-6xl">
                        Manish Rao
                      </h1>
                      <p className="mt-3 max-w-lg text-lg leading-relaxed text-white/80 sm:text-xl">
                        I build modern web experiences with a focus on clean
                        design, performance, and delightful user interactions.
                      </p>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a
                          href="#projects"
                          className="inline-flex items-center justify-center rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-white/25"
                        >
                          See my work
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:bg-white/20"
                        >
                          Get in touch
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute -inset-x-20 -inset-y-28 blur-3xl" />
                <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-soft transition will-change-transform hover:-translate-y-1 hover:shadow-lg backdrop-blur">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-sm font-semibold text-[var(--muted)]">
                        Featured project
                      </p>
                      <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                        Modern Dashboard UI
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                        A high-performance dashboard built with Next.js,
                        Tailwind CSS, and real-time data visualization.
                      </p>
                      <a
                        href="#projects"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] hover:text-[var(--muted)]"
                      >
                        View project →
                      </a>
                    </div>
                    <div className="hidden h-28 w-28 rounded-2xl bg-slate-100 md:block" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="animate-fade-in border-t border-[var(--border)] py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                About me
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[var(--foreground)]">
                I am a product-focused developer who loves turning ideas into
                polished, accessible experiences. My background spans design,
                front-end engineering, and working closely with product teams to
                ship features that delight users.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[var(--foreground)]">
                When I&apos;m not coding, I enjoy exploring new design trends,
                experimenting with animation, and sharing knowledge with the
                community.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="animate-fade-in py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                  Skills
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--foreground)]">
                  A selection of tools and technologies I work with regularly.
                </p>
              </div>
              <div className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                {["HTML", "CSS", "JavaScript", "React", "Node.js", "DSA"].map(
                  (skill) => (
                    <div
                      key={skill}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-5 text-center shadow-soft transition hover:-translate-y-1 hover:shadow-lg backdrop-blur"
                    >
                      <p className="text-sm font-semibold text-[var(--foreground)]">
                        {skill}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="animate-fade-in border-t border-[var(--border)] py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Projects
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[var(--foreground)]">
                A few highlights from recent work — built with performance and
                simplicity in mind.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {[
                {
                  title: "Design System Kit",
                  description:
                    "A component library with accessible UI primitives and a robust design token system.",
                  tags: ["React", "Design System", "Storybook"],
                },
                {
                  title: "Analytics Dashboard",
                  description:
                    "Real-time charts and reporting tools for product analytics and user behavior.",
                  tags: ["Next.js", "Charts", "API"],
                },
                {
                  title: "E-commerce Storefront",
                  description:
                    "A fast, SEO-friendly storefront with shared cart and checkout flows.",
                  tags: ["Commerce", "Stripe", "Headless"],
                },
                {
                  title: "Portfolio CMS",
                  description:
                    "A lightweight portfolio CMS powered by markdown and Git-based workflows.",
                  tags: ["MDX", "Git", "Static"],
                },
              ].map((project) => (
                <article
                  key={project.title}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-lg backdrop-blur"
                >
                  <header>
                    <h3 className="text-xl font-semibold text-[var(--foreground)]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {project.description}
                    </p>
                  </header>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-[rgba(148,163,184,0.15)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <a
                      href="#contact"
                      className="inline-flex items-center text-sm font-semibold text-[var(--foreground)] hover:text-[var(--muted)]"
                    >
                      Let&apos;s talk →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="animate-fade-in py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                  Let&apos;s connect
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--foreground)]">
                  I&apos;m always open to new opportunities and collaborations.
                  Drop me a line and I&apos;ll get back to you as soon as I can.
                </p>
                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href="mailto:hello@example.com"
                    className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    hello@example.com
                  </a>
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    GitHub
                  </a>
                </div>
              </div>
              <form className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-soft backdrop-blur">
                <div className="grid gap-6">
                  <div>
                    <label className="text-sm font-medium text-[var(--muted)]">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] shadow-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[var(--muted)]">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] shadow-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[var(--muted)]">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="What would you like to build together?"
                      className="mt-2 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] shadow-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] shadow-sm transition hover:bg-[rgba(79,70,229,0.9)]"
                  >
                    Send message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <footer className="border-t border-[var(--border)] py-10">
          <div className="mx-auto max-w-6xl px-6 text-center text-sm text-[var(--muted)]">
            © {new Date().getFullYear()} Your Name. Built with Next.js and
            Tailwind CSS.
          </div>
        </footer>
      </main>
    </div>
  );
}
