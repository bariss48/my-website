# my-website

A simple, single-page software engineering portfolio — built with Next.js 15,
React 19, TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install     # once
npm run dev     # http://localhost:3000
```

## Make it yours

**Everything you need to edit is in one file: [`lib/content.ts`](lib/content.ts).**

Open it, replace the placeholder text with your own, and save — the page updates
straight away. It holds:

| Part of the file | What it controls |
| --- | --- |
| `profile` | Your name, role, bio, location, email and social links |
| `experience` | The Experience timeline (newest first) |
| `education` | The Education timeline (newest first) |
| `skills` | The grouped skill chips |
| `projects` | The project cards — set it to `[]` to hide the section |

Nothing else needs to change. Add or delete as many entries as you like; the
layout adapts.

### Two small extras

- **Résumé button** — drop your PDF at `public/resume.pdf`. To hide the button
  instead, set `resume: ""` in `profile`.
- **"Open to new opportunities" badge** — set `available: false` in `profile` to
  hide it.

## Design notes

- Light and dark themes. It follows the system setting, and the toggle in the
  header overrides it (saved to `localStorage`, applied before first paint so
  there is no flash).
- Sections fade up as you scroll; this is disabled automatically for anyone with
  "reduce motion" turned on.
- Colours live as CSS variables at the top of [`app/globals.css`](app/globals.css).
  Change `--accent` there to recolour the whole site.

## Structure

```
app/
  layout.tsx      fonts, metadata, no-flash theme script
  page.tsx        the page itself — hero and all sections
  globals.css     colour tokens and base styles
components/
  Header.tsx      sticky nav with active-section highlighting
  Timeline.tsx    the Experience / Education timeline
  Section.tsx     numbered section heading
  Reveal.tsx      scroll-into-view animation
  ThemeToggle.tsx light/dark switch
  Icons.tsx       inline SVGs (no icon dependency)
lib/
  content.ts      👈 your content
```

## Deploy

**Vercel** — push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new).
No configuration needed.

**GitHub Pages / any static host** — uncomment the two `output: "export"` lines in
[`next.config.ts`](next.config.ts), run `npm run build`, and publish the generated
`out/` folder.
