import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { education, profile, skills } from "@/lib/content";
import { siteOrigin, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  // Turns every relative URL below into an absolute one, which is what
  // crawlers and link previews need.
  metadataBase: new URL(siteOrigin),
  title: `${profile.name} — ${profile.role}`,
  description: profile.bio,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.bio,
    type: "profile",
    url: `${siteUrl}/`,
    siteName: profile.name,
  },
};

/**
 * Tells Google this page is a person rather than a generic document, which is
 * what lets a name search surface the role, the schools and the profiles.
 */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.bio,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: profile.location,
  sameAs: [...profile.github.map((a) => a.url), profile.linkedin],
  alumniOf: [...new Set(education.map((e) => e.school))].map((name) => ({
    "@type": "CollegeOrUniversity",
    name,
  })),
  knowsAbout: skills.flatMap((group) => group.items),
};

/**
 * Runs before paint so the saved theme is applied without a flash of the
 * wrong colours. Kept as a raw string on purpose — React cannot hydrate this.
 */
const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          {/* Scroll-reveal starts hidden; without JS it must never stay hidden. */}
          <style>{`.reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
      </head>
      <body className={`${inter.variable} ${mono.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
