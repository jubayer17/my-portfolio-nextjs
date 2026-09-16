import type { Metadata, Viewport } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { resume } from "@/data/resume";

/**
 * Three faces, three jobs, no overlap.
 *
 *   Newsreader — the masthead, project titles, and the large numerals. A
 *     variable newspaper serif with a real optical-size axis, so the same
 *     family can be set at 260px and at 18px and look correct at both. It
 *     replaced Instrument Serif, which has become the default "make this
 *     look editorial" face in generated templates.
 *
 *   IBM Plex Sans — every sentence, heading, and control. Drawn for IBM's
 *     engineering documentation, so it carries a technical register that
 *     Inter, the house sans of every AI product page, does not.
 *
 *   IBM Plex Mono — dates, counts, and stacks only. Same superfamily, so
 *     the data columns and the prose are visibly related rather than
 *     merely adjacent.
 */
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const SITE = "https://jubayer-ahmed.vercel.app";
const DESCRIPTION =
  "Jubayer Ahmed — software engineer in Dhaka building backend systems with Django, NestJS and PostgreSQL. 325+ production APIs, multi-tenant ERP, retail POS and e-learning platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: `${resume.person.name} — ${resume.person.role}`,
    template: `%s — ${resume.person.name}`,
  },
  description: DESCRIPTION,
  authors: [{ name: resume.person.name }],
  keywords: [
    "Software Engineer",
    "Backend Engineer",
    "Django",
    "NestJS",
    "Next.js",
    "PostgreSQL",
    "TypeScript",
    "Dhaka",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${resume.person.name} — ${resume.person.role}`,
    description: DESCRIPTION,
    type: "website",
    url: SITE,
    siteName: resume.person.name,
    // opengraph-image.tsx / twitter-image.tsx wire themselves in; listing
    // images here as well would emit a second og:image and race it.
  },
  twitter: {
    card: "summary_large_image",
    title: `${resume.person.name} — ${resume.person.role}`,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1efe8" },
    { media: "(prefers-color-scheme: dark)", color: "#12110e" },
  ],
};

/**
 * Runs before first paint. Two jobs:
 *  - Resolve the theme, so dark-mode visitors never see a paper flash.
 *    ThemeProvider re-reads the same key on mount, keeping the two in sync.
 *  - Mark the document as scripted. Every hidden-until-revealed style is
 *    scoped to html.js, so with scripting off the page renders visible
 *    rather than blank.
 */
const HEAD_INIT = `(function(){var e=document.documentElement;e.classList.add("js");try{var s=localStorage.getItem("theme");var d=s?s==="dark":matchMedia("(prefers-color-scheme: dark)").matches;e.classList.toggle("dark",d);e.dataset.theme=d?"dark":"light";}catch(_){}})();`;

/** Structured data — the same facts the page states, in a form crawlers read. */
const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: resume.person.name,
  jobTitle: resume.person.role,
  email: `mailto:${resume.person.email}`,
  url: SITE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  worksFor: { "@type": "Organization", name: resume.person.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: resume.education.school },
  sameAs: resume.person.links.map((l) => l.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The next/font variable classes belong on <html>: @theme resolves
    // --font-display against :root, so a source variable defined only on
    // <body> would make that declaration invalid and drop every face back
    // to system sans.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_INIT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
