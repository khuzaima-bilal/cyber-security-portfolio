import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { contacts, profile, projects, skills } from "@/components/portfolio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Syed Khuzaima Bilal — Cyber Security Student" },
      { name: "description", content: "Portfolio of Syed Khuzaima Bilal, first-semester BS Cyber Security student." },
      { property: "og:title", content: "Syed Khuzaima Bilal — Cyber Security Student" },
      { property: "og:description", content: "Learning journey, skills and projects of a first-semester BS Cyber Security student." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="font-mono text-sm font-medium text-primary">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="font-display text-lg font-bold text-primary">SKB<span className="text-accent">.</span></a>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-1">
              {nav.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <button type="button" className="rounded-md border border-border px-3 py-2 text-sm font-medium md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border md:hidden">
            <ul className="mx-auto max-w-5xl px-5 py-2">
              {nav.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 font-medium hover:bg-secondary">{n.label}</a></li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main">
        <section id="home" className="scroll-mt-20 bg-hero text-hero-foreground">
          <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
            <p className="font-mono text-sm text-accent">$ whoami</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-4 text-xl text-hero-muted sm:text-2xl">{profile.program} student · {profile.semester}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-hero-muted">
              I'm at the start of my journey into cyber security and programming — learning how systems work, how networks talk, and how to keep them safe.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-md bg-accent px-5 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90">View projects</a>
              <a href="#contact" className="rounded-md border border-hero-muted/40 px-5 py-3 font-semibold transition-colors hover:bg-hero-foreground/10">Get in touch</a>
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="01 / about" title="About Me">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>I'm {profile.name}, a first-semester {profile.program} student. I'm drawn to cyber security because it combines curiosity about how technology works with the responsibility of protecting it.</p>
              <p>Right now I'm building strong foundations: programming in C++, understanding network traffic, and getting comfortable on the Linux command line. This site documents that learning as it grows.</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold">Interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((i) => <li key={i} className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">{i}</li>)}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="education" eyebrow="02 / education" title="Education">
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold">{profile.program}</h3>
                <p className="mt-1 text-muted-foreground">{profile.university} <span className="text-sm">(placeholder — confirm institution)</span></p>
              </div>
              <span className="w-fit rounded-full bg-accent/15 px-3 py-1 text-sm font-medium text-foreground">{profile.semester} · In progress</span>
            </div>
            <p className="mt-4 text-muted-foreground">Relevant coursework: <em>[add your current courses here]</em></p>
          </div>
        </Section>

        <Section id="skills" eyebrow="03 / skills" title="Technical Skills I'm Learning">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <li key={s.name} className="rounded-xl border border-border bg-card p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{s.area}</p>
                <h3 className="mt-2 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.note}</p>
                <p className="mt-4 text-xs font-medium text-primary">Status: Currently learning</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" eyebrow="04 / projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-transform hover:-translate-y-1">
                <div className="flex h-36 items-center justify-center bg-hero">
                  <span className="font-display text-3xl font-bold text-hero-foreground">{p.title}<span className="text-accent">.</span></span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="text-sm font-medium text-primary">{p.tagline}</p>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => <li key={t} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium">{t}</li>)}
                  </ul>
                  <div className="mt-5 flex gap-4 text-sm font-semibold">
                    {p.repo ? <a href={p.repo} target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">Source code</a> : <span className="text-muted-foreground">Source link coming soon</span>}
                    {p.demo ? <a href={p.demo} target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">Live demo</a> : <span className="text-muted-foreground">Demo coming soon</span>}
                  </div>
                </div>
              </article>
            ))}
            <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-border p-8 text-center text-muted-foreground">
              More projects will appear here as I learn.
            </div>
          </div>
        </Section>

        <Section id="achievements" eyebrow="05 / achievements" title="Certifications & Achievements">
          <p className="rounded-xl border border-border bg-muted p-6 text-muted-foreground">
            Nothing listed yet — certifications and achievements will be added here once earned.
          </p>
        </Section>

        <Section id="contact" eyebrow="06 / contact" title="Contact">
          <p className="max-w-2xl text-lg text-muted-foreground">Instructors, classmates and internship reviewers are welcome to connect through my public profiles.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noreferrer" className="block rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary">
                  <span className="font-semibold">{c.label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {profile.name} · <a href="#home" className="underline-offset-4 hover:underline">Back to top</a>
      </footer>
    </div>
  );
}
