import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";

import "./globals.css";
import Header from "@/components/Header";
import { resume } from "@/data/resume";
import { SITE_URL } from "@/data/site";
import { site } from "@/data/tones";
import { BEFORE_PAINT } from "@/stage/direct";

/** One family, two voices: very wide and very heavy for names, plain for everything else. */
const mona = Mona_Sans({
    subsets: ["latin"],
    axes: ["wdth"],
    variable: "--font-mona",
    display: "swap",
});

const { person } = resume;
const TITLE = `${person.name}, ${person.role}`;
const DESCRIPTION =
    "Jubayer Ahmed is a software engineer in Dhaka who builds whole products: point of sale for shops and restaurants, a retail system for supermarkets in Papua New Guinea, and a remote desktop written in Rust. Open to Forward Deployed, AI and Product Engineer roles.";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: TITLE, template: `%s | ${person.name}` },
    description: DESCRIPTION,
    authors: [{ name: person.name }],
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        url: "/",
        siteName: person.name,
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: site.studio,
};

/** The facts on the page, in a form that search engines read. */
const PERSON = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    email: `mailto:${person.email}`,
    url: SITE_URL,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    worksFor: { "@type": "Organization", name: person.company },
    alumniOf: { "@type": "CollegeOrUniversity", name: resume.education.school },
    sameAs: person.links.map((link) => link.href),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        // The script below adds a class to this element before React arrives.
        <html lang="en" className={mona.variable} suppressHydrationWarning>
            <body>
                {/* Not in the head: Netlify adds a comment there, and React then finds text where it
                    expects this script, and draws the whole page again. */}
                <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }}
                />
                <a className="skip" href="#content">
                    Skip to content
                </a>
                <Header name={person.name} resumeUrl={person.resumeUrl} />
                {children}
            </body>
        </html>
    );
}
