import {
  ArrowRight,
  Award,
  BarChart3,
  BrainCircuit,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Code2,
  Coffee,
  Database,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Lightbulb,
  LineChart,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  PieChart,
  Sparkles,
  Terminal,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

import { ContactForm } from "./contact-form";
import { Reveal, SectionHeading } from "./reveal";

const container = "mx-auto max-w-7xl px-5 sm:px-8";
const section = "py-20 md:py-28";
const card = "rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8";

function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-2xl bg-secondary text-primary",
        className,
      )}
    >
      <Icon className="size-6" aria-hidden="true" />
    </span>
  );
}

/** Shown where a personal detail has not been provided yet. */
function ToBeAdded({ label }: { label: string }) {
  return <span className="italic text-muted-foreground">{label} to be added</span>;
}

/* ---------------------------------- Hero ---------------------------------- */

const floatingTech: { label: string; icon: LucideIcon; position: string; delay: string }[] = [
  { label: "Python", icon: Terminal, position: "-left-3 top-10 sm:-left-10", delay: "0s" },
  { label: "Java", icon: Coffee, position: "-right-3 top-24 sm:-right-10", delay: "1.2s" },
  { label: "SQL", icon: Database, position: "-left-2 bottom-24 sm:-left-12", delay: "2.1s" },
  { label: "Data Analytics", icon: BarChart3, position: "-right-2 bottom-8 sm:-right-8", delay: "0.6s" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
        <div className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-sky/30 blur-3xl" />
        <div className="absolute -left-40 bottom-0 size-[24rem] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className={cn(container, "relative grid items-center gap-16 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12")}>
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="size-4" aria-hidden="true" />
            Open to internships and entry-level roles
          </p>
          <p className="text-lg font-medium text-foreground/80">Hello, I'm</p>
          <h1 className="mt-2 text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
            Swayam <span className="text-gradient">Dinesh Naik</span>
          </h1>
          <ul className="mt-5 flex flex-col gap-x-3 gap-y-1 font-display text-base font-medium text-navy sm:flex-row sm:flex-wrap sm:items-center sm:text-lg">
            {site.roles.map((role, i) => (
              <li key={role} className="flex items-center gap-3">
                {role}
                {i < site.roles.length - 1 ? (
                  <span aria-hidden="true" className="hidden h-4 w-px bg-primary/40 sm:block" />
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href="#projects">
                Explore My Work
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="soft" size="pill">
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div aria-hidden="true" className="absolute -inset-4 -rotate-3 rounded-[2.5rem] bg-gradient-primary opacity-15" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-background bg-gradient-primary shadow-elegant">
            {site.photoUrl ? (
              <img
                src={site.photoUrl}
                alt={`Portrait of ${site.name}`}
                fetchPriority="high"
                className="size-full object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label={`${site.name} monogram`}
                className="relative grid size-full place-items-center"
              >
                <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-30 invert" />
                <span aria-hidden="true" className="absolute size-56 rounded-full bg-background/10 blur-2xl" />
                <span aria-hidden="true" className="relative font-display text-8xl font-bold tracking-tight text-primary-foreground">
                  {site.initials}
                </span>
              </div>
            )}
          </div>
          <ul aria-label="Technologies">
            {floatingTech.map((t) => (
              <li
                key={t.label}
                className={cn(
                  "glass animate-float absolute flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-navy",
                  t.position,
                )}
                style={{ animationDelay: t.delay }}
              >
                <t.icon className="size-4 text-primary" aria-hidden="true" />
                {t.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- About --------------------------------- */

const highlightIcons: LucideIcon[] = [GraduationCap, BarChart3, Lightbulb, Users, Sparkles];

export function About() {
  return (
    <section id="about" className={section}>
      <div className={container}>
        <SectionHeading eyebrow="Who I am" title="About Me" />
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <Reveal className="space-y-5 text-lg leading-relaxed text-foreground/85">
            {site.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={120}>
            <ul className="grid gap-3">
              {site.highlights.map((h, i) => {
                const Icon = highlightIcons[i] ?? Sparkles;
                return (
                  <li
                    key={h}
                    className="card-lift flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-card"
                  >
                    <IconTile icon={Icon} className="size-10 rounded-xl" />
                    <span className="font-semibold text-navy">{h}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Timelines ------------------------------- */

function TimelineItem({
  icon,
  children,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  const Icon = icon;
  return (
    <Reveal className="relative mx-auto max-w-3xl pl-16 sm:pl-20">
      <span aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-px bg-linear-to-b from-primary via-sky to-transparent sm:left-7" />
      <span className="absolute left-0 top-6 grid size-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant sm:size-14">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <article className={cn(card, "card-lift")}>{children}</article>
    </Reveal>
  );
}

export function Education() {
  const e = site.education;
  return (
    <section id="education" className={cn(section, "bg-secondary")}>
      <div className={container}>
        <SectionHeading eyebrow="Academic journey" title="Education" />
        <TimelineItem icon={GraduationCap}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-navy">
              <CalendarDays className="size-4 text-primary" aria-hidden="true" />
              {e.duration}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
              {e.status}
            </span>
          </div>
          <h3 className="mt-4 text-xl font-semibold sm:text-2xl">{e.degree}</h3>
          <p className="mt-2 text-muted-foreground">{e.institution}</p>
        </TimelineItem>
      </div>
    </section>
  );
}

export function Experience() {
  const x = site.experience;
  return (
    <section id="experience" className={cn(section, "bg-secondary")}>
      <div className={container}>
        <SectionHeading eyebrow="Hands-on learning" title="Experience" />
        <TimelineItem icon={Briefcase}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-navy">
              <CalendarDays className="size-4 text-primary" aria-hidden="true" />
              {x.duration || <ToBeAdded label="Internship dates" />}
            </span>
          </div>
          <h3 className="mt-4 text-xl font-semibold sm:text-2xl">{x.position}</h3>
          <p className="mt-2 font-medium text-foreground/80">
            {x.organization || <ToBeAdded label="Company name" />}
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{x.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {x.tags.map((t, i) => {
              const Icon = [Database, LineChart, BarChart3, PieChart][i] ?? BarChart3;
              return (
                <li
                  key={t}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-navy"
                >
                  <Icon className="size-4 text-primary" aria-hidden="true" />
                  {t}
                </li>
              );
            })}
          </ul>
        </TimelineItem>
      </div>
    </section>
  );
}

/* --------------------------------- Skills --------------------------------- */

const skillIcons: LucideIcon[] = [Code2, Globe, Database, BarChart3, Users];

export function Skills() {
  return (
    <section id="skills" className={section}>
      <div className={container}>
        <SectionHeading eyebrow="What I work with" title="Technical Skills" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {site.skills.map((group, i) => {
            const Icon = skillIcons[i] ?? Code2;
            return (
              <li key={group.title} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
                <Reveal delay={i * 80} className="h-full">
                  <article className={cn(card, "card-lift group h-full")}>
                    <div className="flex items-center gap-4">
                      <IconTile
                        icon={Icon}
                        className="transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                      />
                      <h3 className="text-lg font-semibold">{group.title}</h3>
                    </div>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-primary/15 bg-secondary px-3.5 py-1.5 text-sm font-medium text-navy transition-colors hover:border-primary/40 hover:bg-accent"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------- Services -------------------------------- */

export function Services() {
  const icons: LucideIcon[] = [PieChart, Database];
  return (
    <section id="services" className={section}>
      <div className={container}>
        <SectionHeading eyebrow="How I can help" title="Services" />
        <div className="grid gap-6 md:grid-cols-2">
          {site.services.map((s, i) => {
            const Icon = icons[i] ?? PieChart;
            return (
              <Reveal key={s.title} delay={i * 100}>
                <article className={cn(card, "card-lift group relative h-full overflow-hidden")}>
                  <span aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-sky/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-50" />
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-6 text-xl font-semibold sm:text-2xl">{s.title}</h3>
                  <ul className="relative mt-5 grid gap-3">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-foreground/85">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Projects -------------------------------- */

function ProjectLink({ href, icon: Icon, label, variant }: { href: string; icon: LucideIcon; label: string; variant: "hero" | "soft" }) {
  if (!href) {
    return (
      <Button variant={variant} size="pill-sm" disabled title="Link coming soon">
        <Icon aria-hidden="true" />
        {label}
      </Button>
    );
  }
  return (
    <Button asChild variant={variant} size="pill-sm">
      <a href={href} target="_blank" rel="noreferrer">
        <Icon aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}

export function Projects() {
  const p = site.project;
  const linksMissing = !p.liveUrl || !p.repoUrl;
  return (
    <section id="projects" className={cn(section, "bg-secondary")}>
      <div className={container}>
        <SectionHeading eyebrow="Selected work" title="Featured Project" />
        <Reveal>
          <article className="card-lift grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-card lg:grid-cols-2">
            <div className="group relative min-h-64 overflow-hidden bg-secondary">
              <img
                src={p.image}
                alt="Illustration for the AI Healthcare Assistant: a chat bubble with a medical cross, a reminder bell, a calendar and a heartbeat line"
                loading="lazy"
                width={1536}
                height={960}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-7 sm:p-10">
              <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <BrainCircuit className="size-4" aria-hidden="true" />
                {p.label}
              </p>
              <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">{p.name}</h3>
              <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <li key={t} className="rounded-full bg-navy px-3 py-1 text-xs font-semibold text-navy-foreground">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 leading-relaxed text-muted-foreground">{p.description}</p>
              <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider">Key Features</h4>
              <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm font-medium text-foreground/85">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ProjectLink href={p.liveUrl} icon={ExternalLink} label="View Project" variant="hero" />
                <ProjectLink href={p.repoUrl} icon={Github} label="GitHub Repository" variant="soft" />
              </div>
              {linksMissing ? (
                <p className="mt-3 text-sm italic text-muted-foreground">Project links to be added.</p>
              ) : null}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Achievements ------------------------------ */

export function Achievements() {
  const icons: LucideIcon[] = [GraduationCap, BarChart3, BrainCircuit, Code2, Users];
  return (
    <section id="highlights" className={section}>
      <div className={container}>
        <SectionHeading eyebrow="At a glance" title="Achievements & Professional Highlights" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {site.achievements.map((a, i) => {
            const Icon = icons[i] ?? Award;
            return (
              <li key={a}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="card-lift flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-card">
                    <IconTile icon={Icon} />
                    <p className="font-semibold leading-snug text-navy">{a}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------- Contact -------------------------------- */

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  const body = (
    <>
      <IconTile icon={icon} className="size-11 rounded-xl" />
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <span className="block truncate pr-1 font-semibold text-navy">
          {value || <ToBeAdded label={label} />}
        </span>
      </span>
    </>
  );
  const cls =
    "flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-card";
  return value && href ? (
    <a href={href} className={cn(cls, "card-lift")} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Contact() {
  const c = site.contact;
  return (
    <section id="contact" className={cn(section, "relative overflow-hidden bg-secondary")}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 size-96 rounded-full bg-sky/25 blur-3xl" />
      <div className={cn(container, "relative")}>
        <SectionHeading eyebrow="Get in touch" title="Let's Connect!" description={site.contactIntro} />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <ul className="grid gap-3">
              <li><ContactCard icon={Mail} label="Email" value={c.email} href={`mailto:${c.email}`} /></li>
              <li><ContactCard icon={Phone} label="Phone" value={c.phone} href={`tel:${c.phone.replace(/\s/g, "")}`} /></li>
              <li><ContactCard icon={Linkedin} label="LinkedIn" value={c.linkedin.replace(/^https?:\/\/(www\.)?/, "")} href={c.linkedin} /></li>
              <li><ContactCard icon={Github} label="GitHub" value={c.github.replace(/^https?:\/\/(www\.)?/, "")} href={c.github} /></li>
              <li><ContactCard icon={MapPin} label="Location" value={c.location} /></li>
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass rounded-[2rem] p-6 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Footer --------------------------------- */

export function Footer() {
  const c = site.contact;
  const quick = [
    ["home", "Home"],
    ["about", "About"],
    ["skills", "Skills"],
    ["projects", "Projects"],
    ["contact", "Contact"],
  ] as const;
  const socials = [
    { label: "LinkedIn", href: c.linkedin, icon: Linkedin },
    { label: "GitHub", href: c.github, icon: Github },
    { label: "Email", href: c.email ? `mailto:${c.email}` : "", icon: Mail },
  ].filter((s) => s.href);
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className={cn(container, "grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_auto] md:items-start")}>
        <div>
          <p className="font-display text-2xl font-semibold">{site.name}</p>
          <p className="mt-2 text-navy-foreground/75">Computer Science Student | Data Analytics Intern</p>
        </div>
        <nav aria-label="Quick links">
          <p className="text-sm font-semibold uppercase tracking-wider text-navy-foreground/60">Quick Links</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {quick.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-navy-foreground/85 transition-colors hover:text-sky">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                aria-label={s.label}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="grid size-11 place-items-center rounded-full border border-navy-foreground/20 transition-all hover:-translate-y-0.5 hover:border-sky hover:text-sky"
              >
                <s.icon className="size-5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-navy-foreground/15">
        <p className={cn(container, "py-5 text-center text-sm text-navy-foreground/70")}>
          © 2026 {site.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
