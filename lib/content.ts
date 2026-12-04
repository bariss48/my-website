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

  location: "Muğla, Türkiye",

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
  /** Optional: the thesis's catalogue record, shown as a labelled list. */
  thesisRecord?: { label: string; value: string }[];
  /** Optional: the thesis, publications — anything worth linking out to. */
  links?: { label: string; url: string }[];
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
    // From the YÖK National Thesis Center record.
    thesisRecord: [
      { label: "Author", value: "Berk Barış Kara" },
      { label: "Year", value: "2026" },
      { label: "Type", value: "Master's thesis" },
      { label: "Language", value: "Turkish" },
      {
        label: "Subject",
        value: "Computer Engineering and Computer Science and Control",
      },
      {
        label: "Institution",
        value:
          "Pamukkale University / Graduate School of Natural and Applied Sciences / Department of Computer Engineering",
      },
      { label: "Supervisor", value: "Prof. Dr. Serdar İplikçi" },
    ],
    links: [
      {
        // ⚠️ Same session-bound YÖK link as in the experience section: opened
        // from outside YÖK's site it shows "Sonuç bulunamadı".
        label: "Read the thesis",
        url: "https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=5T1_CZ5-UGb9QCmoURec4HM4hXW5rmDi1GDUWasRGwu4CMFZVjXL5eNiNzKM0dPp",
      },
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
  {
    name: "Serdar İplikçi",
    title: "Professor, Faculty of Engineering",
    company: "Pamukkale University",
  },
  { name: "Bedirhan Urgun", title: "Computer Scientist, Software Security" },
  { name: "Oğulcan Gürçağlar", title: "Co-Founder", company: "CodeThreat" },
  { name: "Serhan Öztuna", title: "Founder", company: "CodeThreat" },
  {
    name: "Burak Sercan Önal",
    title: "Test & Senior Engineer",
    company: "Trendyol",
  },
  {
    name: "Doğukan Berat Karataş",
    title: "Senior Software Engineer",
    company: "Cubicl & Monkedo",
  },
  {
    name: "Alperen Özdemir",
    title: "Senior Software Engineer",
    company: "Invent AI",
  },
  { name: "Alhassan Al-Badri", title: "Software Engineer", company: "Radity" },
  { name: "Erkan Pulat", title: "Software Engineer" },
];

export const referencesNote = "Contact details available on request.";

/* ---------------------------------------------------------------------------
 *  RECOMMENDATIONS — received on LinkedIn, newest first
 *
 *  LinkedIn has no embed or API for recommendations, so they are copied here
 *  by hand. Keep each text word for word: they are other people's words.
 *  Profile photos are deliberately not copied — the cards show initials.
 *  The "View on LinkedIn" link lets visitors check them at the source.
 * -------------------------------------------------------------------------*/

export type Recommendation = {
  name: string;
  /** Their LinkedIn headline, shortened where it ran long. */
  headline: string;
  /** How you worked together, in LinkedIn's wording. */
  relationship: string;
  /** The date LinkedIn shows on the recommendation, as YYYY-MM-DD. */
  date: string;
  /** One string per paragraph. */
  text: string[];
};

export const recommendations: Recommendation[] = [
  {
    name: "Gürcan Ünsal",
    headline: "Software Engineer",
    relationship: "Gürcan reported directly to Barış",
    date: "2026-10-19",
    text: [
      "Barış is the kind of mentor every intern hopes for. At Monkedo, he was always available to help, gave honest and constructive feedback, and encouraged me to think independently. Thanks to him, I gained both technical skills and confidence in my own abilities. He would be a valuable asset to any team.",
    ],
  },
  {
    name: "Mert Fazla",
    headline: "Full-Stack Software Engineer at EPROM Software and Automation",
    relationship: "Mert reported directly to Barış",
    date: "2026-10-18",
    text: [
      "During my internship at Monkedo, Barış was the person I could always count on. Whenever I got stuck, he guided me toward the solution instead of just handing it to me, which helped me become a better problem solver. He is technically strong, calm under pressure, and a great communicator. I recommend him without hesitation.",
    ],
  },
  {
    name: "Deniz Tuna Onguner",
    headline:
      "Computer Engineering Graduate from Bilkent University | Junior Software Engineer at Ziraat Teknoloji",
    relationship: "Deniz Tuna reported directly to Barış",
    date: "2026-10-18",
    text: [
      "I completed my internship at Monkedo under Barış’s mentorship, and I couldn’t have asked for a better guide. He combines strong technical skills in full-stack development with genuine patience and kindness. He made learning enjoyable and helped me build a solid foundation for my career. I highly recommend him.",
    ],
  },
  {
    name: "Pınar Ersüren",
    headline:
      "Mobile App Developer | M.Sc. in Artificial Intelligence and Robotics",
    relationship: "Pınar reported directly to Barış",
    date: "2026-10-18",
    text: [
      "Barış was my mentor during my internship at Monkedo, and I learned a great deal from him. He has a deep understanding of backend development and a talent for breaking complex topics into simple, understandable pieces. He never made me feel hesitant to ask questions. Any team would benefit from his knowledge and leadership.",
    ],
  },
  {
    name: "Mustafa Esat Çaldır",
    headline: "Full-stack web developer, Karabük University graduate",
    relationship: "Mustafa Esat reported directly to Barış",
    date: "2026-10-06",
    text: [
      "I was fortunate to work under the supervision of Barış at Monkedo. He was incredibly patient in guiding and teaching me everything he knew. In just two months, I learned a great deal from him. He was always available whenever I needed help, and he went beyond professional support by also offering valuable career advice. Wherever my career takes me next, I will always be grateful for his dedication to my growth.",
    ],
  },
  {
    name: "Alhassan Al-Badri",
    headline: "Software Engineer @ Cherry | CS Graduate @ Bilkent University",
    relationship: "Alhassan worked with Barış on the same team",
    date: "2026-08-10",
    text: [
      "I had the pleasure of working with Barış for over a year. He was a supportive and collaborative teammate, always approachable and easy to work with. I appreciated the positive attitude he brought to the team and enjoyed working together throughout our time at the company.",
      "I especially valued his ability to bring alternative perspectives to problems and implementations, which often led to productive technical discussions. Wishing him continued success in what comes next, I bet bright things follow!",
    ],
  },
  {
    name: "Erkan Pulat",
    headline: "Software Engineer",
    relationship: "Erkan worked with Barış on the same team",
    date: "2026-08-07",
    text: [
      "I worked closely with Barış for nearly two years, and during that time I had the chance to witness his steady and impressive growth firsthand. He continuously builds on a strong technical foundation, works comfortably with a wide range of technologies, adapts quickly to new tools and environments, and is highly capable when it comes to solving complex problems.",
      "What truly sets Barış apart is that he does not look at a project only from a developer’s perspective. When evaluating technical decisions, he also considers the product as a whole, the user experience, business goals, priorities, and long-term impact. I have seen him approach many situations not only by asking, “How do we build this?” but also, “Why are we building this, is this the right decision, and can we do it better?” Alongside his technical strength, he has a strong product and management mindset. He pays close attention to detail, holds himself to high standards, and genuinely cares about the quality of the final result.",
      "I believe any company that brings Barış onto its team will gain far more than a strong and versatile software engineer. They will gain someone who can contribute to the product and the business as a whole, take ownership when needed, and raise the overall level of the team around him. With his technical ability, vision, and work ethic, I am confident that he can make a meaningful impact very quickly. I have no doubt that much greater responsibilities and achievements lie ahead for him. I recommend Barış without hesitation.",
    ],
  },
  {
    name: "Doğukan Berat Karataş",
    headline: "Software Engineer | Angular",
    relationship: "Doğukan Berat managed Barış directly",
    date: "2024-11-26",
    text: [
      "He is a skilled programmer with a very good ability to solve complex problems through coding and research. His dedication and technical expertise make him a effective team player. I truly appreciate his contributions and am confident he will achieve great success in his career journey.",
    ],
  },
];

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
