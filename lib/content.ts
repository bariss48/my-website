/* ============================================================================
 *  👉 EDIT THIS FILE — it is the only file you need to touch.
 *
 *  Everything on the website is generated from the data below.
 *  Replace the text with your own, save, and the page updates.
 *  Delete any entry you don't need; add as many as you like.
 * ==========================================================================*/

export const profile = {
  name: "Barış Kara",
  role: "Software Engineer",

  // One or two sentences. Who you are and what you build.
  bio: "Software engineer with 6+ years of building products end to end from distributed, queue-driven backends to the interfaces on top of them. I have shipped 50+ third-party integrations, led code reviews for a small team, and architected a cloud-native big data platform for my master's thesis.",

  location: "Denizli, Türkiye",

  // Set to false to hide the green "Available for work" badge.
  available: true,
  availableText: "Open to new opportunities",

  email: "berkk.baris48@gmail.com",

  // Both GitHub accounts. `label` is the text shown on the button — rename it
  // to whatever tells them apart best (e.g. "Personal" / "Open source").
  github: [
    { label: "@bariss48", url: "https://github.com/bariss48" },
    { label: "@bariskara48", url: "https://github.com/bariskara48" },
  ],

  linkedin: "https://linkedin.com/in/berkbariskara",

  // Put your CV PDF at `public/resume.pdf`, or set this to "" to hide the button.
  resume: "/resume.pdf",
};

/* ---------------------------------------------------------------------------
 *  EXPERIENCE — newest first
 * -------------------------------------------------------------------------*/

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location?: string;
  /** 2–4 short bullets. Lead with impact, add a number where you can. */
  points: string[];
  /** Papers, publications, demos — shown as link chips under the bullets. */
  links?: { label: string; url: string }[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    role: "Founder",
    company: "RandevuSaatim",
    companyUrl: "https://randevusaatim.com",
    period: "05/2026 — Present",
    points: [
      "Building an online booking and business-management platform for appointment-based businesses: customers find a business by city and category, compare verified reviews, and book any open slot 24/7.",
    ],
    // TODO: add the stack you built it with, e.g. ["Next.js", "Nest.js", "MongoDB"]
  },
  {
    role: "Full-Stack Developer & System Architect",
    company: "High-Performance Distributed Big Data Analytics Platform",
    period: "10/2024 — 04/2026",
    location: "Master's thesis project",
    points: [
      "Engineered the analytical core with FP-Growth, Eclat and H-Mine to get past candidate-generation bottlenecks, using FP-Tree structures to keep memory in check under low support thresholds.",
      "Architected a scalable ecosystem around RabbitMQ, decoupling the API from the analytical engines and running Python workers asynchronously; RabbitMQ also load-balanced across worker containers for high availability under heavy concurrent traffic.",
      "Integrated Socket.io for live progress updates, so results stream in without page refreshes or a frozen UI.",
      "Developed a chunked-upload mechanism with Google Drive API integration to ingest datasets up to 1 TB, bypassing server-side storage limits, and used Redis for real-time state and job tracking.",
      "Implemented an OIDC-compliant authentication flow with Auth0, isolating data via Authorization Code Flow so sensitive datasets stay with authorized users only.",
    ],
    links: [
      {
        // ⚠️ This URL currently opens "Sonuç bulunamadı". YÖK's TezGoster
        // links are session-bound, so they do not work when shared. Replace it
        // with the permanent thesis record or the article's DOI / journal page.
        label: "Read the thesis",
        url: "https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=5T1_CZ5-UGb9QCmoURec4HM4hXW5rmDi1GDUWasRGwu4CMFZVjXL5eNiNzKM0dPp",
      },
    ],
    stack: ["Python", "RabbitMQ", "Redis", "Socket.io", "Auth0", "Docker"],
  },
  {
    role: "Full Stack Software Engineer",
    company: "Monkedo",
    companyUrl: "https://monkedo.com",
    period: "01/2023 — 10/2024",
    location: "Ankara, Türkiye",
    points: [
      "Developed an automation platform that simplifies complex workflows, working across the front end, the back end, bug fixing, Chrome extension development and containerization.",
      "Built and maintained 50+ API integrations, including Discord, Slack, Airtable, Notion, GitHub, GitLab, Google Drive and the Microsoft Office suite.",
      "Served as team lead for a small group of developers code reviews, pull request management and best practices and mentored junior developers.",
      "Ran 50+ international internship interviews, helping scale the engineering team with global talent.",
    ],
    stack: ["REST APIs", "Chrome Extension", "Docker"],
  },
  {
    role: "Junior Software Engineer",
    company: "CodeThreat",
    companyUrl: "https://codethreat.com",
    period: "04/2022 — 09/2022",
    location: "Istanbul, Türkiye",
    points: [
      "Worked across front end and back end through the full software development lifecycle.",
      "Designed and implemented APIs connecting the front-end and back-end systems.",
      "Wrote and ran unit tests to keep code quality and robustness up, and built real depth in web security principles and secure coding practices.",
    ],
    stack: ["REST APIs", "Unit Testing", "Web Security"],
  },
  {
    role: "Freelance Software Developer",
    company: "Upwork",
    companyUrl: "https://www.upwork.com",
    period: "02/2020 — 02/2022",
    location: "Remote",
    points: [
      "Delivered end-to-end solutions in the Turkish market: web design, Google SEO optimization and server maintenance.",
      "Expanded into international work during the pandemic, collaborating with NYC-based software firms for global clients.",
    ],
    stack: ["Web Design", "SEO", "Server Maintenance"],
  },
];

/* ---------------------------------------------------------------------------
 *  EDUCATION — newest first
 * -------------------------------------------------------------------------*/

export type Education = {
  degree: string;
  school: string;
  schoolUrl?: string;
  period: string;
  location?: string;
  /** Optional: GPA, honours, thesis, relevant coursework. */
  details?: string[];
};

export const education: Education[] = [
  {
    degree: "M.Sc. in Computer Engineering",
    school: "Pamukkale University",
    schoolUrl: "https://www.pau.edu.tr",
    period: "01/2023 — 04/2026",
    location: "Denizli, Türkiye",
    details: [
      "Focused on data mining, software architecture, distributed systems and high-performance web technologies.",
      "Thesis supervised by Prof. Dr. Serdar İplikçi: a cloud-native platform for big data mining, optimizing Association Rule Mining with distributed computing and asynchronous frameworks.",
      "Graduation GPA: 3.54 / 4.00",
    ],
  },
  {
    degree: "B.Sc. in Computer Engineering",
    school: "Pamukkale University",
    schoolUrl: "https://www.pau.edu.tr",
    period: "09/2018 — 06/2022",
    location: "Denizli, Türkiye",
    details: [
      "Built the foundation in software engineering, system design and web technologies.",
      "Coursework and hands-on projects centred on scalable web applications and bridging front-end and back-end architectures.",
      "Graduation GPA: 3.04 / 4.00",
    ],
  },
];

/* ---------------------------------------------------------------------------
 *  SKILLS
 * -------------------------------------------------------------------------*/

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["Next.js / React", "Angular", "HTML & CSS", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Nest.js", "MongoDB", "RabbitMQ", "Redis"],
  },
  {
    group: "Languages",
    items: ["JavaScript", "Java", "Python", "C / C++"],
  },
  {
    group: "Tools & Infra",
    items: ["Docker", "Kubernetes", "AWS", "Git"],
  },
];

/* ---------------------------------------------------------------------------
 *  HOBBIES
 * -------------------------------------------------------------------------*/

export const hobbies: { group: string; items: string[] }[] = [
  {
    group: "Sport",
    items: ["Cycling", "Swimming", "Fitness", "Tennis", "Running"],
  },
  {
    group: "Reading",
    items: ["Philosophy", "Psychology", "Stoicism"],
  },
];

/**
 * Two lines I keep coming back to. Both are from George Long's public-domain
 * translations, so they can be quoted here freely.
 */
export const quotes: { text: string; author: string; source: string }[] = [
  {
    // No chapter number on purpose: this wording is a modern condensation and
    // appears nowhere in Meditations. 8.47 below is the passage behind it.
    text: "You have power over your mind not outside events. Realize this, and you will find strength.",
    author: "Marcus Aurelius",
    source: "widely attributed",
  },
  {
    text: "The best revenge is to be unlike him who performed the injury.",
    author: "Marcus Aurelius",
    source: "Meditations, 6.6",
  },
  {
    // The genuine source of the "power over your mind, not events" idea. The
    // version that circulates online ("You have power over your mind — not
    // outside events…") appears nowhere in Meditations.
    text: "If you are pained by any external thing, it is not this thing that disturbs you, but your own judgement about it. And it is in your power to wipe out this judgement now.",
    author: "Marcus Aurelius",
    source: "Meditations, 8.47",
  },
  {
    text: "Some things are in our power, and others are not. In our power are opinion, impulse, desire, aversion in a word, whatever is our own doing.",
    author: "Epictetus",
    source: "Enchiridion, 1",
  },
  {
    text: "Do not seek to have events happen as you wish, but wish them to happen as they do, and your life will go well.",
    author: "Epictetus",
    source: "Enchiridion, 8",
  },
  {
    // A modern saying rather than a Stoic one. It gets pinned on half a dozen
    // different names online with no reliable origin, so it is left uncredited.
    text: "Stars can't shine without darkness.",
    author: "Anonymous",
    source: "",
  },
];

/* ---------------------------------------------------------------------------
 *  REFERENCES
 *
 *  Names, titles and companies only. The e-mail addresses from the CV are
 *  deliberately not here: they belong to other people, and a public page gets
 *  scraped by spam bots within days. `referencesNote` covers that instead —
 *  send the addresses privately when someone asks.
 * -------------------------------------------------------------------------*/

export type Reference = {
  name: string;
  title: string;
  company?: string;
  /** LinkedIn (or similar) profile. The name becomes a link when set. */
  url?: string;
};

export const references: Reference[] = [
  { name: "Serdar İplikçi", title: "Professor, Faculty of Engineering", company: "Pamukkale University" },
  { name: "Bedirhan Urgun", title: "Computer Scientist, Software Security" },
  { name: "Oğulcan Gürçağlar", title: "Co-Founder", company: "CodeThreat" },
  { name: "Serhan Öztuna", title: "Founder", company: "CodeThreat" },
  { name: "Burak Sercan Önal", title: "Test & Senior Engineer", company: "Trendyol" },
  { name: "Doğukan Berat Karataş", title: "Senior Software Engineer", company: "Cubicl & Monkedo" },
  { name: "Alperen Özdemir", title: "Senior Software Engineer", company: "Invent AI" },
  { name: "Zehra Demirhan", title: "Software Engineer", company: "Cherry" },
  { name: "Alhassan Al-Badri", title: "Software Engineer", company: "Radity" },
  { name: "Erkan Pulat", title: "Software Engineer" },
];

export const referencesNote = "Contact details available on request.";

/* ---------------------------------------------------------------------------
 *  PROJECTS — optional. The section hides itself while this array is empty.
 *
 *  Your CV has no separate project list, so nothing is invented here. Drop in
 *  two or three GitHub repositories you want people to look at:
 *
 *    { name: "Repo name",
 *      description: "One or two lines on what it does.",
 *      url: "https://github.com/bariskara48/repo",
 *      stack: ["Next.js", "MongoDB"] },
 * -------------------------------------------------------------------------*/

export type Project = {
  name: string;
  description: string;
  url?: string;
  stack?: string[];
};

export const projects: Project[] = [];
