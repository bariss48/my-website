import Reveal from "./Reveal";
import { ArrowUpRightIcon } from "./Icons";

export type TimelineItem = {
  /** Job title or degree. */
  title: string;
  /** Company or school. */
  subtitle: string;
  subtitleUrl?: string;
  period: string;
  location?: string;
  points?: string[];
  /** Publications, papers, demos — anything worth linking out to. */
  links?: { label: string; url: string }[];
  /** A titled list of label/value pairs, e.g. a thesis's catalogue record. */
  record?: { title: string; fields: { label: string; value: string }[] };
  tags?: string[];
};

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="space-y-0">
      {items.map((item, i) => {
        const isFirst = i === 0;
        const isLast = i === items.length - 1;
        // The panel's padding-top plus half a line, so the node lines up with
        // the title rather than the top edge of the panel.
        const nodeTop = 27;

        return (
        <li
          key={`${item.title}-${item.subtitle}`}
          className={`relative pl-7 ${isLast ? "" : "pb-4"}`}
        >
          {/* Rail. Runs the full height of middle entries — the node is opaque
              and covers the part behind it — and stops at the final node. */}
          {!(isFirst && isLast) && (
            <span
              aria-hidden="true"
              className="absolute left-[5px] w-px bg-border"
              style={{
                top: isFirst ? nodeTop : 0,
                ...(isLast ? { height: nodeTop } : { bottom: 0 }),
              }}
            />
          )}
          {/* Node */}
          <span
            aria-hidden="true"
            className="absolute left-0 size-[11px] rounded-full border-2 border-accent bg-bg"
            style={{ top: nodeTop }}
          />

          <Reveal
            delay={i * 60}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold tracking-tight">{item.title}</h3>
              <span className="shrink-0 font-mono text-xs text-faint">
                {item.period}
              </span>
            </div>

            <p className="mt-0.5 text-sm text-muted">
              {item.subtitleUrl ? (
                <a
                  href={item.subtitleUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-text underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {item.subtitle}
                  <ArrowUpRightIcon className="size-3" />
                </a>
              ) : (
                <span className="text-text">{item.subtitle}</span>
              )}
              {item.location && (
                <>
                  <span className="mx-2 text-border">·</span>
                  {item.location}
                </>
              )}
            </p>

            {item.points && item.points.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:top-[0.6em] before:left-0 before:size-1 before:rounded-full before:bg-faint"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {item.record && item.record.fields.length > 0 && (
              <div className="mt-4 rounded-lg border border-border bg-bg p-4">
                <p className="font-mono text-[11px] tracking-wider text-faint uppercase">
                  {item.record.title}
                </p>
                <dl className="mt-3 grid gap-y-2.5 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:gap-y-1.5">
                  {item.record.fields.map((field) => (
                    <div key={field.label} className="sm:contents">
                      <dt className="text-faint">{field.label}</dt>
                      <dd className="leading-relaxed text-muted">{field.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {item.links && item.links.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs text-accent transition-colors hover:border-accent"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {item.tags && item.tags.length > 0 && (
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </li>
        );
      })}
    </ol>
  );
}
