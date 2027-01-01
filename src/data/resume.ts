/**
 * Everything the site says, in one place.
 *
 * Nothing here may state a fact that the CV, the product's public site or the
 * commit history does not support.
 */

export type DateRange = {
    start: string;
    end: string;
};

export type LinkItem = {
    label: string;
    href: string;
};

export type Point = {
    title: string;
    text: string;
};

export type ExperienceItem = {
    company: string;
    companyUrl?: string;
    role: string;
    location: string;
    mode: string;
    range: DateRange;
    /** One or two sentences. Used wherever the role is listed rather than expanded. */
    summary: string;
    highlights: Point[];
};

export type ProjectImage = {
    src: string;
    alt: string;
    /** What it shows, in a few words, written under the picture. */
    caption?: string;
};

export type Project = {
    slug: string;
    title: string;
    /** Whose product it is. */
    kind: "GeekSSort" | "Client" | "Personal";
    /** What it is, in one line anyone can follow. */
    tagline: string;
    /** What it does and what I did, in full sentences. */
    description: string;
    /** Projects with points get a section of their own on the first page. */
    points: Point[];
    stack: string[];
    links: LinkItem[];
    /** 1600 by 1000 pictures in public/work. */
    images: ProjectImage[];
    /** Said next to the links, when there is something to say. */
    note?: string;
};

export type SkillGroup = {
    key: string;
    label: string;
    items: string[];
};

export const resume = {
    person: {
        name: "Jubayer Ahmed",
        role: "Software Engineer",
        company: "GeekSSort",
        location: "Dhaka, Bangladesh",
        email: "ahmedjubayer52@gmail.com",
        phone: "+8801785-720927",
        phoneHref: "tel:+8801785720927",
        whatsapp: "https://wa.me/8801785720927",
        resumeUrl: "/assets/Resume_of_Jubayer_Ahmed.pdf",
        links: [
            { label: "GitHub", href: "https://github.com/jubayer17" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/jubayer26" },
            { label: "Codeforces", href: "https://codeforces.com/profile/_ultron" },
            { label: "LeetCode", href: "https://leetcode.com/u/Jubayer17" },
        ] satisfies LinkItem[],
    },

    hero: {
        statement:
            "I build whole software products, and shops in Bangladesh and Papua New Guinea run on them.",
        support:
            "I am a software engineer at GeekSSort in Dhaka. I make the interface, the server and the data model behind it, and I take the product through release.",
        openTo: "I am open to Forward Deployed, AI and Product Engineer roles, in Dhaka or remote.",
    },

    /** What I am looking for, not titles I have held. Each one names the work that speaks for it. */
    openTo: [
        {
            title: "Forward Deployed Engineer",
            text: "I build for one business until the software works in its conditions. For Bhuiya that meant weighing scales, receipt printers, cashiers who share a counter, and an internet line that drops in the middle of a sale.",
            slug: "bhuiya",
        },
        {
            title: "AI Engineer",
            text: "I built Nova, an assistant on a local language model inside a retail system. It looks things up with the permissions of the person asking, and it drops any number that its tools did not return.",
            slug: "bhuiya",
        },
        {
            title: "Product Engineer",
            text: "GeekRemote went from an empty folder to a live product on Windows, Mac and Linux. I made the program, the server, the website and the accounts and payments around them.",
            slug: "geekremote",
        },
    ] satisfies (Point & { slug: string })[],

    portrait: {
        src: "/work/jubayer.webp",
        width: 890,
        height: 1480,
        alt: "Jubayer Ahmed in a blazer and glasses, hands in his pockets, looking to the side",
    },

    about: [
        "I came to software through competitive programming. Five years of contests taught me to take a problem apart until the hard part is in plain view, and to test an answer before I trust it.",
        "At work I care about the same two things. I want code that is still easy to change in its second year, and I want to know that it holds up in the place it was made for: at a counter with a queue, in a kitchen at dinner time, in a shop whose internet has just gone.",
    ],

    education: {
        school: "Patuakhali Science and Technology University",
        degree: "B.Sc. in Computer Science",
        range: { start: "Jan 2020", end: "Oct 2025" },
        grade: "CGPA 3.35 / 4.00",
    },

    skills: [
        {
            key: "languages",
            label: "Languages",
            items: ["TypeScript", "JavaScript", "Python", "C#", "Rust", "C++", "C"],
        },
        {
            key: "interfaces",
            label: "Web, desktop and phone",
            items: [
                "React",
                "Next.js",
                "Astro",
                "Tailwind CSS",
                "Redux Toolkit",
                "Electron",
                "Tauri",
                "React Native",
                "Expo",
            ],
        },
        {
            key: "services",
            label: "Services and APIs",
            items: [
                "ASP.NET Core",
                "Django",
                "Django REST Framework",
                "NestJS",
                "Node.js",
                "GraphQL",
                "WebSockets",
                "Celery",
            ],
        },
        {
            key: "ai",
            label: "AI",
            items: [
                "Local models with llama.cpp",
                "Tool calling",
                "RAG",
                "Embeddings",
                "Semantic search",
                "Context engineering",
                "LangChain",
                "LangGraph",
            ],
        },
        {
            key: "data",
            label: "Data",
            items: [
                "PostgreSQL",
                "SQLite",
                "Redis",
                "MongoDB",
                "MySQL",
                "Prisma",
                "TypeORM",
                "Firebase",
            ],
        },
        {
            key: "delivery",
            label: "Release and operation",
            items: ["Docker", "GitHub Actions", "AWS EC2 and S3", "Kubernetes", "Vercel", "Git"],
        },
    ] satisfies SkillGroup[],

    experience: [
        {
            company: "GeekSSort",
            companyUrl: "https://geekssort.com",
            role: "Software Engineer",
            location: "Mirpur, Dhaka",
            mode: "Full-time",
            range: { start: "Mar 2026", end: "Present" },
            summary:
                "I build complete products for shops, supermarkets, restaurants, salons and a language institute: the screens, the services behind them, and the desktop and phone apps.",
            highlights: [
                {
                    title: "Bhuiya",
                    text: "Nearly all of a retail system for a supermarket group in Papua New Guinea: back office, server, offline till and the owner's phone app.",
                },
                {
                    title: "SortPi",
                    text: "Most of the web app, the API and the desktop till. I also moved the API from Django to ASP.NET Core on .NET 10, all 419 routes, and tested it against the original.",
                },
                {
                    title: "GeekRemote",
                    text: "A remote desktop product in Rust for Windows, Mac and Linux, with its server, website and payments.",
                },
                {
                    title: "SortPi Restro",
                    text: "A restaurant system with a till, kitchen screen, table service and delivery, on a Rust server.",
                },
                {
                    title: "Glaamora and Compass German",
                    text: "Most of a salon platform, and most of the website and learning platform of a German language institute.",
                },
                {
                    title: "PulseHR",
                    text: "Leave, payroll, recruitment and task modules across the API and the web app, and the phone app for employees.",
                },
            ],
        },
        {
            company: "GeekSSort",
            companyUrl: "https://geekssort.com",
            role: "Junior Software Engineer",
            location: "Mirpur, Dhaka",
            mode: "Full-time",
            range: { start: "Oct 2025", end: "Feb 2026" },
            summary:
                "I delivered features for client products that were already in use, from NestJS services to Shopify and Framer storefronts.",
            highlights: [
                {
                    title: "Services",
                    text: "NestJS and GraphQL services on Prisma and PostgreSQL, with Redis so that the same work is not done twice.",
                },
                {
                    title: "Structure",
                    text: "Larger APIs and workflows split into modules that are easier to maintain and extend.",
                },
                {
                    title: "Storefronts",
                    text: "Shopify, headless Shopify and Framer projects, handed over to the clients who run them.",
                },
            ],
        },
        {
            company: "Vivasoft Ltd.",
            companyUrl: "https://vivasoftltd.com",
            role: "Software Engineer Trainee",
            location: "Dhaka, Bangladesh",
            mode: "Remote",
            range: { start: "Apr 2025", end: "Sep 2025" },
            summary:
                "I spent six months in a remote trainee programme, building an online learning platform with a team.",
            highlights: [
                {
                    title: "Learning platform",
                    text: "NestJS services and Next.js screens for course delivery, access and learning.",
                },
                {
                    title: "Sign-in and shared types",
                    text: "REST APIs, authentication, and typed data between the browser and the server.",
                },
                {
                    title: "Working in a team",
                    text: "Code reviews, debugging and API tests, with PostgreSQL, Prisma, Git and Postman.",
                },
            ],
        },
    ] satisfies ExperienceItem[],

    projects: [
        {
            slug: "sortpi",
            title: "SortPi",
            kind: "GeekSSort",
            tagline: "The point of sale and back office that more than 60 shops in Bangladesh run on.",
            description:
                "The shopkeeper makes the sale, and SortPi keeps the stock, the money customers owe and the books in step behind it. I have written most of the web app, most of the API and most of the desktop till, so I follow a feature from the button a cashier presses to the row it leaves in the database.",
            points: [
                {
                    title: "From Django to .NET",
                    text: "I moved the whole API to ASP.NET Core on .NET 10, 419 routes in all, and tested the new one against the original before it took over.",
                },
                {
                    title: "A week without internet",
                    text: "The desktop till keeps selling for up to seven days offline. Sales wait on the computer and go to the server when the connection returns.",
                },
                {
                    title: "Many branches, one business",
                    text: "Each branch keeps its own stock, sales and staff, and the owner sees all of them together.",
                },
            ],
            stack: ["Next.js", "TypeScript", "ASP.NET Core", "C#", "PostgreSQL", "Redis", "Electron"],
            links: [{ label: "sortpi.com", href: "https://sortpi.com/" }],
            images: [
                {
                    src: "/work/sortpi-1.webp",
                    caption: "The SortPi website",
                    alt: "SortPi home page: an illustrated Dhaka street with a grocery, a pharmacy and a cloth shop",
                },
                {
                    src: "/work/sortpi-2.webp",
                    caption: "One receipt, four books updated",
                    alt: "SortPi on a phone next to a printed receipt, showing sales, cash, profit and stock after one sale",
                },
            ],
        },
        {
            slug: "bhuiya",
            title: "Bhuiya",
            kind: "Client",
            tagline: "A complete retail system for a supermarket group in Papua New Guinea.",
            description:
                "Bhuiya runs supermarkets and wholesale in Port Moresby. I have written nearly all of the software behind their counters: the back office in the browser, the server, the till program for the cashiers, and a phone app that shows the owner sales, profit and stock. Purchasing, customer accounts, staff and bookkeeping live in the same system.",
            points: [
                {
                    title: "A till for a real counter",
                    text: "It reads barcodes and weighing scales, prints receipts, opens the cash drawer and splits payments. Its database is encrypted, and sales go on when the internet does not.",
                },
                {
                    title: "An assistant that knows its limits",
                    text: "Nova answers staff questions on a local language model. It looks things up with the permissions of the person asking and drops any number its tools did not return. It is built, and not yet switched on in the shops.",
                },
                {
                    title: "The owner's figures, anywhere",
                    text: "The phone app reads the same server as the tills, so the profit on the owner's screen is the profit in the books.",
                },
            ],
            stack: [
                "Next.js",
                "TypeScript",
                "Django",
                "PostgreSQL",
                "Electron",
                "SQLite",
                "React Native",
                "llama.cpp",
            ],
            links: [],
            images: [
                {
                    src: "/work/bhuiya-1.webp",
                    caption: "The till, in the middle of a sale",
                    alt: "The Bhuiya till in the middle of a sale: seven products, a total of 178.40 kina and the payment buttons",
                },
                {
                    src: "/work/bhuiya-2.webp",
                    caption: "The back office",
                    alt: "The Bhuiya back office: net sales, gross profit, cash and stock value for one branch",
                },
            ],
            note: "A private system, shown here with sample data.",
        },
        {
            slug: "geekremote",
            title: "GeekRemote",
            kind: "GeekSSort",
            tagline: "Remote help for any computer. Type its number, and you are there.",
            description:
                "GeekRemote lets you see and control another computer over the internet, on Windows, Mac and Linux. I built all of it: the desktop program in Rust, the server and relay that bring two computers together, the public website, and the accounts and payments around them. It is live, in English and Bangla.",
            points: [
                {
                    title: "Easy for the person who needs help",
                    text: "On Windows there is nothing to install. They open one file, read out a number, and nobody gets in until they press Let in.",
                },
                {
                    title: "Made for thin connections",
                    text: "When the line is weak, speech and clicks go ahead of the picture, so the session stays usable. I measured it over a real connection to America.",
                },
                {
                    title: "Talking while you fix it",
                    text: "Calls and chat run inside the session. The microphone opens only after somebody at that computer has allowed it.",
                },
            ],
            stack: ["Rust", "Tauri", "React", "TypeScript", "PostgreSQL"],
            links: [{ label: "remote.geekssort.com", href: "https://remote.geekssort.com/" }],
            images: [
                {
                    src: "/work/geekremote-1.webp",
                    caption: "The GeekRemote website",
                    alt: "GeekRemote home page: Type the number. Be there. The number 482 193 550 stands in giant digits",
                },
                {
                    src: "/work/geekremote-2.webp",
                    caption: "A session on a shop's computer",
                    alt: "A GeekRemote session on the computer of a shop, where a message says that the printer has stopped",
                },
                {
                    src: "/work/geekremote-3.webp",
                    caption: "The program, on the computer being helped",
                    alt: "The GeekRemote window of the person being helped: who is connected, what they may do, and buttons to call, chat and end the session",
                },
            ],
        },
        {
            slug: "sortpi-restro",
            title: "SortPi Restro",
            kind: "GeekSSort",
            tagline: "The till, the kitchen and the tables of a restaurant in one system.",
            description:
                "The waiter takes the order at the table, the kitchen works from live tickets, drivers follow their own deliveries, and the owner reads the day while it happens. I wrote nearly all of the interface and of the Rust server, which also runs inside a desktop app, so a restaurant can work on its own Wi-Fi.",
            points: [
                {
                    title: "Eight roles, one set of rules",
                    text: "Owner, manager, cashier, waiter, chef, driver, accountant and guest each get their own screens. What a role may do is decided on the server, in one place.",
                },
                {
                    title: "Guests order from the table",
                    text: "A guest opens the menu on a phone, orders and follows the dish. The staff approve the order before the kitchen starts.",
                },
                {
                    title: "Bills that cannot be tampered with",
                    text: "The server works out every price, tax and total from the menu and ignores any amount that is sent to it.",
                },
            ],
            stack: ["Rust", "SQLite", "React", "TypeScript", "Tailwind CSS", "Tauri"],
            links: [],
            images: [
                {
                    src: "/work/sortpi-restro-1.webp",
                    caption: "The restaurant till",
                    alt: "SortPi Restro point of sale: photographs of the dishes, and an order with ribeye, butter chicken and salad",
                },
                {
                    src: "/work/sortpi-restro-2.webp",
                    caption: "The kitchen screen",
                    alt: "SortPi Restro kitchen screen: three tickets with their waiting times and the dishes still to cook",
                },
            ],
            note: "Shown with its demo restaurant.",
        },
        {
            slug: "glaamora",
            title: "Glaamora",
            kind: "GeekSSort",
            tagline: "Booking, checkout, stock and payroll for salons.",
            description:
                "Glaamora carries a salon through its day, from the first appointment to the monthly pay, and every salon works in a space of its own. I have written most of the API and nearly all of the web app, and the link to the biometric terminals that record when the staff arrive.",
            points: [
                {
                    title: "Bookings that fit",
                    text: "Appointments are booked, moved and handed to a stylist against the chairs that are actually free.",
                },
                {
                    title: "One checkout",
                    text: "Services and products are paid for in a single transaction, and the stock changes with it, so the shelf and the books agree.",
                },
                {
                    title: "Attendance at the door",
                    text: "ZKTeco terminals send every arrival straight into the attendance and payroll reports.",
                },
            ],
            stack: ["Next.js", "TypeScript", "NestJS", "TypeORM", "PostgreSQL", "Redis", "WebSockets"],
            links: [{ label: "glaamora.com", href: "https://glaamora.com/" }],
            images: [
                {
                    src: "/work/glaamora-1.webp",
                    caption: "The Glaamora website",
                    alt: "Glaamora home page with the salon dashboard: revenue, appointments, clients and stock alerts",
                },
                {
                    src: "/work/glaamora-2.webp",
                    caption: "Revenue, invoices and checkout",
                    alt: "Glaamora modules: revenue trend, invoice details, income and expense, and checkout",
                },
            ],
        },
        {
            slug: "compass-german",
            title: "Compass German",
            kind: "GeekSSort",
            tagline: "The website and learning platform of a German language institute.",
            description:
                "Students find their course, from A1 to B2, on a public site in Bangla and English. Behind it the institute runs its classes, tests and certificates in a dashboard of its own. I wrote most of the site, the dashboard and the API that both of them share.",
            points: [
                {
                    title: "Two front ends, one API",
                    text: "The public site is built with Astro so that it opens fast on a phone. The staff work in a Next.js dashboard on the same data.",
                },
                {
                    title: "No developer needed",
                    text: "The staff edit courses, batches and results themselves, and the public site follows.",
                },
                {
                    title: "Routine releases",
                    text: "Docker and an automated pipeline make a new version an ordinary event.",
                },
            ],
            stack: ["Astro", "Next.js", "Django", "PostgreSQL", "Redis", "Celery", "Docker"],
            links: [{ label: "cgibdcu.com", href: "https://cgibdcu.com/" }],
            images: [
                {
                    src: "/work/compass-german-1.webp",
                    caption: "The institute's website",
                    alt: "Compass German home page: Learn German, build career in Germany, with course cards",
                },
                {
                    src: "/work/compass-german-2.webp",
                    caption: "The staff dashboard",
                    alt: "Compass German dashboard: learners, running batches, upcoming classes and approvals",
                },
            ],
        },
        {
            slug: "pulsehr",
            title: "PulseHR",
            kind: "GeekSSort",
            tagline: "Attendance, leave and pay, read straight from the fingerprint machine.",
            description:
                "I added leave, payroll, onboarding, recruitment, performance and tasks to the API and the web app, and built the phone app for employees.",
            points: [],
            stack: ["Next.js", "Django", "PostgreSQL", "Celery", "React Native", "Expo"],
            links: [{ label: "pulsehr.geekssort.com", href: "https://pulsehr.geekssort.com/" }],
            images: [
                {
                    src: "/work/pulsehr.webp",
                    alt: "PulseHR dashboard: who is present, absent or late today, and the attendance of the last 30 days",
                },
            ],
        },
        {
            slug: "madrasah-manager",
            title: "Madrasah Manager",
            kind: "GeekSSort",
            tagline: "School management for madrasahs that works without internet.",
            description:
                "I wrote the .NET API and the first version of the desktop app, which runs the whole school from one computer and syncs with the live server in the background.",
            points: [],
            stack: ["ASP.NET Core", "C#", "SQLite", "Electron", "Next.js"],
            links: [],
            images: [
                {
                    src: "/work/madrasah.webp",
                    alt: "Madrasah Manager dashboard: students, teachers, attendance, fees and the notice board",
                },
            ],
            note: "Shown with sample data.",
        },
        {
            slug: "fitssort",
            title: "FitSSort",
            kind: "GeekSSort",
            tagline: "Software for gyms: members, payments, packages and classes.",
            description:
                "I added the finance and point of sale pages, set up automatic releases, and cut the server's test run from about 33 minutes to a minute and a half.",
            points: [],
            stack: ["React", "TypeScript", "Django", "PostgreSQL", "GitHub Actions"],
            links: [{ label: "fitssort.com", href: "https://fitssort.com/" }],
            images: [
                {
                    src: "/work/fitssort.webp",
                    alt: "FitSSort dashboard: monthly revenue, active members, payments and packages",
                },
            ],
        },
        {
            slug: "geek-estates",
            title: "Geek Estates",
            kind: "GeekSSort",
            tagline: "A real estate site with listings, search and project pages.",
            description:
                "Buyers and investors browse listings that are rendered on the server, with a GraphQL API behind the search.",
            points: [],
            stack: ["Next.js", "NestJS", "GraphQL", "PostgreSQL", "Prisma", "TypeScript"],
            links: [{ label: "Open the site", href: "https://geek-estates.vercel.app/" }],
            images: [
                {
                    src: "/work/geek-estates.webp",
                    alt: "Geek Estates home page: Elevate Your Lifestyle, over a brick apartment building at dusk",
                },
            ],
        },
        {
            slug: "tapered",
            title: "Tapered",
            kind: "Client",
            tagline: "A Shopify store for a clothing brand.",
            description:
                "I built the theme in Liquid, from the collection pages to the checkout, and handed it over to an owner who runs it alone.",
            points: [],
            stack: ["Shopify", "Liquid", "JavaScript"],
            links: [{ label: "taperedbd.com", href: "https://taperedbd.com/" }],
            images: [
                {
                    src: "/work/tapered.webp",
                    alt: "Tapered home page: white fabric falling through the air in front of a red curtain",
                },
            ],
        },
        {
            slug: "hirebd",
            title: "HireBD",
            kind: "Personal",
            tagline: "A job marketplace for candidates and employers.",
            description:
                "Candidates browse and apply, and employers post jobs and follow their applicants. Each side has its own screens over one GraphQL API.",
            points: [],
            stack: ["Next.js", "NestJS", "GraphQL", "PostgreSQL", "Prisma", "TypeScript"],
            links: [{ label: "Read the code", href: "https://github.com/jubayer17/Job-Board" }],
            images: [
                {
                    src: "/work/hirebd.webp",
                    alt: "HireBD: the latest job listings with salary, place and skills",
                },
            ],
        },
        {
            slug: "cf-ladder",
            title: "CF Ladder",
            kind: "Personal",
            tagline: "A practice desk for Codeforces.",
            description:
                "It sorts problems into ladders by rating, keeps contest and topic archives, and remembers what you have solved.",
            points: [],
            stack: ["Next.js", "TypeScript", "Express.js", "MongoDB"],
            links: [
                { label: "Open the site", href: "https://cf-ladder-pro.vercel.app/" },
                { label: "Read the code", href: "https://github.com/jubayer17/cf-ladder" },
            ],
            images: [
                {
                    src: "/work/cf-ladder.webp",
                    alt: "CF Ladder: Pick a rating, get to work, above rating steps from 800 to 3500",
                },
            ],
        },
        {
            slug: "geekssort-v3",
            title: "GeekSSort v3",
            kind: "GeekSSort",
            tagline: "The next version of the company website.",
            description:
                "The team edits the content itself in Sanity, and I built the motion section by section with GSAP.",
            points: [],
            stack: ["Next.js", "TypeScript", "Sanity CMS", "GSAP", "Tailwind CSS"],
            links: [],
            images: [],
            note: "Not launched yet.",
        },
    ] satisfies Project[],

    problemSolving: [
        {
            platform: "Codeforces",
            handle: "_ultron",
            href: "https://codeforces.com/profile/_ultron",
            count: "500+",
        },
        {
            platform: "LeetCode",
            handle: "Jubayer17",
            href: "https://leetcode.com/u/Jubayer17",
            count: "200+",
        },
        {
            platform: "CSES",
            handle: "GalvaaaTroN",
            href: "https://cses.fi/user/311860",
            count: "more",
        },
    ],

    achievements: [
        {
            title: "ICPC Dhaka Regional",
            year: "2025",
            detail: "3 problems solved with the university team",
        },
        {
            title: "DUET IUPC",
            year: "2025",
            detail: "4 problems solved",
        },
        {
            title: "Meta Hacker Cup",
            year: "2025",
            detail: "2 problems solved",
        },
        {
            title: "PSTU IT Carnival",
            year: "2025",
            detail: "3rd place, 4 problems solved",
        },
    ],

    certifications: [
        { title: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp" },
        { title: "Backend Development and APIs", issuer: "freeCodeCamp" },
        { title: "AWS Cloud Practitioner Essentials", issuer: "AWS Skill Builder" },
        { title: "Docker Essentials", issuer: "IBM SkillsBuild" },
        { title: "Git & GitHub Fundamentals", issuer: "GitHub Learning Lab" },
    ],
} as const;

export const projects: readonly Project[] = resume.projects;

/** The products that get a section of their own. */
export const products = projects.filter((p) => p.points.length > 0);

/** Everything else, listed under "More work". */
export const otherWork = projects.filter((p) => p.points.length === 0);

/** The name of a project, from its slug. */
export const titleOf = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug;

/** "Apr to Sep 2025", "Oct 2025 to Feb 2026", "Mar 2026 to now". */
export function years({ start, end }: DateRange) {
    if (end === "Present") return `${start} to now`;
    const [month, year] = start.split(" ");
    return end.endsWith(year) ? `${month} to ${end}` : `${start} to ${end}`;
}
