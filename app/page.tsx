import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import Timeline from "@/components/Timeline";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/Icons";
import {
  education,
  experience,
  hobbies,
  profile,
  projects,
  quotes,
  recommendations,
  references,
  referencesNote,
  skills,
} from "@/lib/content";

// Recommendations share the References section: a nav item of their own would
// no longer fit in the header at tablet widths.
const hasReferences = references.length > 0 || recommendations.length > 0;

const nav = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  ...(hasReferences ? [{ id: "references", label: "References" }] : []),
  { id: "hobbies", label: "Hobbies" },
  ...(projects.length > 0 ? [{ id: "projects", label: "Projects" }] : []),
];

export default function Home() {
  return (
    <>
      <Header nav={nav} />

      <main id="top" className="mx-auto max-w-3xl px-6">
        {/* ---------------------------------------------------------- hero */}
        <section className="pt-10 pb-4 sm:pt-16">
          <Reveal>
            {profile.available && (
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3.5 pl-2.5 font-mono text-xs text-muted">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                {profile.availableText}
              </p>
            )}

            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              {profile.name}
            </h1>

            <p className="mt-2 text-lg text-accent sm:text-xl">
              {profile.role}
            </p>

            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              {profile.bio}
            </p>

            {profile.location && (
              <p className="mt-4 font-mono text-xs text-faint">
                {profile.location}
              </p>
            )}
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                <MailIcon />
                Get in touch
              </a>

              {/* There are two GitHub accounts, so each button carries its
                  username — a pair of bare icons would be ambiguous. */}
              {profile.github.map((account) => (
                <a
                  key={account.url}
                  href={account.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`GitHub ${account.label}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <GitHubIcon />
                  {account.label}
                </a>
              ))}

              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedInIcon />
                </a>
              )}
            </div>
          </Reveal>
        </section>

        {/* ---------------------------------------------------- experience */}
        <Section id="experience" index="01" title="Experience">
          <Timeline
            items={experience.map((job) => ({
              title: job.role,
              subtitle: job.company,
              subtitleUrl: job.companyUrl,
              period: job.period,
              location: job.location,
              points: job.points,
              links: job.links,
              tags: job.stack,
            }))}
          />
        </Section>

        {/* ----------------------------------------------------- education */}
        <Section id="education" index="02" title="Education">
          <Timeline
            items={education.map((school) => ({
              title: school.degree,
              subtitle: school.school,
              subtitleUrl: school.schoolUrl,
              period: school.period,
              location: school.location,
              points: school.details,
              record: school.thesisRecord && {
                title: "Thesis record",
                fields: school.thesisRecord,
              },
              links: school.links,
            }))}
          />
        </Section>

        {/* -------------------------------------------------------- skills */}
        <Section id="skills" index="03" title="Skills">
          <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {skills.map((group, i) => (
              <Reveal key={group.group} delay={i * 60}>
                <dt className="font-mono text-xs tracking-wider text-faint uppercase">
                  {group.group}
                </dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-surface px-2.5 py-1 text-[13px] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </Reveal>
            ))}
          </dl>
        </Section>

        {/* ---------------------------------------------------- references */}
        {hasReferences && (
          <Section id="references" index="04" title="References">
            {recommendations.length > 0 && (
              <>
                <Reveal>
                  <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-mono text-xs tracking-wider text-faint uppercase">
                      Recommendations on LinkedIn
                    </h3>
                    {profile.linkedin && (
                      <a
                        href={`${profile.linkedin.replace(/\/$/, "")}/details/recommendations/`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-xs text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        View on LinkedIn
                        <ArrowUpRightIcon className="size-3" />
                      </a>
                    )}
                  </div>
                </Reveal>

                {/* Columns rather than a grid: the texts differ a lot in
                    length, and a grid would leave tall gaps beside short cards. */}
                <ul className="gap-4 sm:columns-2">
                  {recommendations.map((rec, i) => (
                    <li key={rec.name} className="mb-4 break-inside-avoid">
                      <Reveal delay={Math.min(i, 3) * 60}>
                        <RecommendationCard rec={rec} />
                      </Reveal>
                    </li>
                  ))}
                </ul>

                {references.length > 0 && (
                  <Reveal>
                    <h3 className="mt-10 mb-5 font-mono text-xs tracking-wider text-faint uppercase">
                      Reference contacts
                    </h3>
                  </Reveal>
                )}
              </>
            )}

            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {references.map((person, i) => (
                <li key={person.name}>
                  <Reveal delay={Math.min(i, 5) * 50}>
                    {person.url ? (
                      <a
                        href={person.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 font-medium tracking-tight underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {person.name}
                        <ArrowUpRightIcon className="size-3" />
                      </a>
                    ) : (
                      <p className="font-medium tracking-tight">{person.name}</p>
                    )}
                    <p className="mt-0.5 text-sm text-muted">
                      {person.title}
                      {person.company && (
                        <>
                          <span className="mx-1.5 text-border">·</span>
                          {person.company}
                        </>
                      )}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>

            {referencesNote && (
              <Reveal>
                <p className="mt-8 font-mono text-xs text-faint">
                  {referencesNote}
                </p>
              </Reveal>
            )}
          </Section>
        )}

        {/* ------------------------------------------------------- hobbies */}
        <Section id="hobbies" index="05" title="Hobbies">
          <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {hobbies.map((group, i) => (
              <Reveal key={group.group} delay={i * 60}>
                <dt className="font-mono text-xs tracking-wider text-faint uppercase">
                  {group.group}
                </dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-surface px-2.5 py-1 text-[13px] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </Reveal>
            ))}
          </dl>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {quotes.map((quote, i) => (
              <li
                key={quote.text}
                /* An odd number of quotes would leave a hole in the last row,
                   so the final card stretches across both columns. */
                className={
                  quotes.length % 2 === 1 && i === quotes.length - 1
                    ? "sm:col-span-2"
                    : undefined
                }
              >
                <Reveal delay={i * 60} className="h-full">
                  <figure className="flex h-full flex-col rounded-xl border border-border bg-surface p-5">
                    <blockquote className="leading-relaxed text-pretty italic">
                      &ldquo;{quote.text}&rdquo;
                    </blockquote>
                    {/* mt-auto pins the attribution to the bottom, so the
                        captions line up across a row of uneven quotes. */}
                    <figcaption className="mt-auto pt-4 font-mono text-[11px] text-faint">
                      {quote.author}
                      {quote.source && <> &middot; {quote.source}</>}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        {/* ------------------------------------------------------ projects */}
        {projects.length > 0 && (
          <Section id="projects" index="06" title="Projects">
            <ul className="grid gap-4 sm:grid-cols-2">
              {projects.map((project, i) => (
                <li key={project.name}>
                  <Reveal delay={i * 60} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* ------------------------------------------------------- contact */}
        <section className="border-t border-border py-14 text-center sm:py-20">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Let&rsquo;s work together
            </h2>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
              I&rsquo;m always happy to talk about interesting problems, new
              roles, or anything you are building.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <MailIcon />
              {profile.email}
            </a>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-6 py-6 font-mono text-xs text-faint sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}

const recommendationDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function RecommendationCard({
  rec,
}: {
  rec: (typeof recommendations)[number];
}) {
  // First letter of the first and last name: "Gürcan Ünsal" → "GÜ".
  const words = rec.name.split(/\s+/);
  const initials = (words[0][0] + (words.length > 1 ? words.at(-1)![0] : ""))
    .toLocaleUpperCase("tr");

  return (
    <figure className="rounded-xl border border-border bg-surface p-5">
      <blockquote className="space-y-3 text-sm leading-relaxed text-pretty">
        {rec.text.map((paragraph, i) => (
          <p key={i}>
            {i === 0 && <>&ldquo;</>}
            {paragraph}
            {i === rec.text.length - 1 && <>&rdquo;</>}
          </p>
        ))}
      </blockquote>
      <figcaption className="mt-4 flex items-start gap-3 border-t border-border pt-4">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-[11px] font-medium text-accent"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium tracking-tight">{rec.name}</p>
          <p className="mt-0.5 text-xs leading-snug text-muted">
            {rec.headline}
          </p>
          <p className="mt-1.5 text-[11px] leading-snug text-faint">
            <time dateTime={rec.date} className="font-mono">
              {recommendationDate.format(new Date(rec.date))}
            </time>
            <span className="mx-1.5 text-border">·</span>
            {rec.relationship}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const inner = (
    <>
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold tracking-tight">{project.name}</h3>
        {project.url && (
          <ArrowUpRightIcon className="size-4 text-faint transition-colors group-hover:text-accent" />
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.description}
      </p>
      {project.stack && project.stack.length > 0 && (
        <p className="mt-4 font-mono text-[11px] text-faint">
          {project.stack.join(" · ")}
        </p>
      )}
    </>
  );

  const className =
    "group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent";

  return project.url ? (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer noopener"
      className={className}
    >
      {inner}
    </a>
  ) : (
    <div className={className}>{inner}</div>
  );
}
