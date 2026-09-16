/**
 * Single source of truth for every page on the site.
 * Mirrors Resume_of_Jubayer_Ahmed.pdf — keep the two in step.
 *
 * Nothing here may state a fact the CV does not support. Numbers,
 * dates, stacks, and placements are transcribed, not estimated.
 */

export type DateRange = {
    start: string;
    end: string;
};

export type LinkItem = {
    label: string;
    href: string;
};

export type ExperienceItem = {
    company: string;
    companyUrl?: string;
    logo?: string;
    role: string;
    location: string;
    mode: string;
    range: DateRange;
    /** One line. Used wherever the role is listed rather than expanded. */
    summary: string;
    highlights: string[];
    stack: string[];
};

export type ProjectCategory =
    | "Enterprise"
    | "Platform"
    | "Product"
    | "Education"
    | "Marketing";

export type ProjectImage = {
    src: string;
    alt: string;
    width: number;
    height: number;
};

export type ProjectItem = {
    slug: string;
    title: string;
    /** Short descriptor — sits beside the title in the index. */
    tagline: string;
    /** One paragraph of context. */
    description: string;
    /** What the work actually involved. Three to six lines. */
    bullets: string[];
    stack: string[];
    links: LinkItem[];
    /** Absent for work with no shareable capture yet; the index handles it. */
    images?: ProjectImage[];
    category: ProjectCategory;
    /** Small mono note in the index — status, or a missing link. */
    note?: string;
};

export type SkillGroup = {
    key: string;
    label: string;
    /** What the group means in practice — not a list of adjectives. */
    blurb: string;
    items: string[];
};

export const resume = {
    person: {
        name: "Jubayer Ahmed",
        firstName: "Jubayer",
        role: "Software Engineer",
        company: "GeekSSort",
        location: "Dhaka, Bangladesh",
        locationShort: "Dhaka, BD",
        email: "ahmedjubayer52@gmail.com",
        phone: "+8801785-720927",
        phoneHref: "tel:+8801785720927",
        whatsapp: "https://wa.me/8801785720927",
        resumeUrl: "/assets/Resume_of_Jubayer_Ahmed.pdf",
        /** Professional start — Vivasoft trainee programme, Apr 2025. */
        since: "Apr 2025",
        available: true,
        links: [
            { label: "GitHub", href: "https://github.com/jubayer17" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/jubayer26" },
            { label: "Codeforces", href: "https://codeforces.com/profile/_ultron" },
            { label: "LeetCode", href: "https://leetcode.com/u/Jubayer17" },
            { label: "CSES", href: "https://cses.fi/user/GalvaaaTroN" },
        ] satisfies LinkItem[],
    },

    /**
     * Hero copy. Broken into lines on purpose — the display type is set
     * line by line, so the break points are content, not styling.
     */
    hero: {
        statement: ["I build the backend systems", "products actually run on."],
        support:
            "Software engineer at GeekSSort, working across NestJS and Django REST — 325+ production APIs, a multi-tenant ERP, a retail POS platform, and the data models underneath them. Five years of competitive programming decides how I approach the hard parts.",
        spec: [
            { label: "Based", value: "Dhaka, Bangladesh" },
            { label: "Focus", value: "Backend architecture, AI integration" },
            { label: "Since", value: "Apr 2025" },
        ],
    },

    /** Narrative voice — first person, no filler, every line CV-backed. */
    about: {
        portrait: { src: "/assets/me.jpg", alt: "Jubayer Ahmed" },
        heading: "Backend depth, front-end craft",
        lead:
            "I work on the parts of a product most people never see — the APIs, the data models, and the caching layers that decide whether an app feels instant or sluggish.",
        paragraphs: [
            "Most of my work lives in Django, NestJS, and PostgreSQL. At GeekSSort that has meant a multi-tenant ERP with subdomain tenancy and RBAC, a multi-branch retail POS, a production e-learning platform, and a barbershop system with biometric attendance. Redis and Celery sit under most of it.",
            "I care about clean architecture because it is what lets a codebase survive its second year. Five years of competitive programming shaped the rest — decompose the problem, find the real constraint, optimise what actually matters.",
            "Lately I have been extending that into LLM work: retrieval pipelines, embeddings, and semantic search built with LangChain and LangGraph.",
        ],
    },

    summary: [
        "Software Engineer specializing in full-stack systems with React, Next.js, Node.js, NestJS, Django, and PostgreSQL.",
        "Proven experience building scalable, high-performance REST APIs, microservices, and cloud-native architectures with CI/CD.",
        "Strong in AI/ML integration — LLM workflows, RAG pipelines, semantic search, vector databases, LangChain, and LangGraph-based systems.",
        "Skilled in system design, distributed systems, DevOps (Docker, AWS), and performance optimization, with a competitive programming foundation.",
    ],

    education: {
        school: "Patuakhali Science and Technology University",
        degree: "B.Sc. in Computer Science",
        range: { start: "Jan 2020", end: "Oct 2025" },
        grade: "CGPA 3.35 / 4.00",
    },

    skills: [
        {
            key: "backend",
            label: "Backend",
            blurb:
                "Where most of the work happens — API design, service boundaries, and the contracts between them.",
            items: [
                "Django",
                "Django REST Framework",
                "NestJS",
                "Node.js",
                "REST APIs",
                "GraphQL",
                "WebSockets",
                "Celery",
            ],
        },
        {
            key: "data",
            label: "Data",
            blurb:
                "Schemas that hold up under growth, indexed queries, and a caching layer that does real work.",
            items: [
                "PostgreSQL",
                "Redis",
                "MongoDB",
                "MySQL",
                "Prisma",
                "TypeORM",
                "Firebase",
            ],
        },
        {
            key: "frontend",
            label: "Frontend",
            blurb:
                "Interfaces built for the render path first — server rendering, measured bundles, accessible markup.",
            items: [
                "React.js",
                "Next.js",
                "Astro",
                "TypeScript",
                "Redux Toolkit",
                "Tailwind CSS",
            ],
        },
        {
            key: "ai",
            label: "AI & ML",
            blurb:
                "Retrieval and LLM pipelines treated as systems — grounded, evaluated, and cheap to run.",
            items: [
                "LLMs",
                "RAG",
                "Context Engineering",
                "Embeddings",
                "Semantic Search",
                "LangChain",
                "LangGraph",
            ],
        },
        {
            key: "infrastructure",
            label: "Infrastructure",
            blurb:
                "Containerised services, reproducible builds, and pipelines that ship without ceremony.",
            items: [
                "Docker",
                "Kubernetes",
                "AWS (EC2, S3)",
                "CI/CD (GitHub Actions)",
                "Vercel",
            ],
        },
        {
            key: "languages",
            label: "Languages & Tooling",
            blurb:
                "The daily set, including the two languages the contest years were written in.",
            items: [
                "TypeScript",
                "JavaScript (ES6+)",
                "Python",
                "C++",
                "C",
                "Git",
                "Postman",
                "ESLint",
                "Prettier",
                "Inngest",
            ],
        },
    ] satisfies SkillGroup[],

    experience: [
        {
            company: "GeekSSort",
            companyUrl: "https://www.linkedin.com/company/geekssort/posts/?feedView=all",
            logo: "/assets/GS.png",
            role: "Software Engineer",
            location: "Mirpur, Dhaka",
            mode: "Full-time",
            range: { start: "Mar 2026", end: "Present" },
            summary:
                "Backend architecture and delivery across ERP, retail, and e-learning products.",
            highlights: [
                "Developed and maintained 325+ production APIs across NestJS and Django/DRF using PostgreSQL, Redis, Prisma, TypeORM, Celery, and Docker, following scalable backend architecture and clean coding practices.",
                "Delivered a multi-tenant ERP platform with subdomain-based tenancy, RBAC, multi-branch operations, HRM, Inventory, POS, and Finance using Django, DRF, PostgreSQL, Redis, Celery, Docker, and Next.js.",
                "Developed SortPi, a multi-branch retail POS and store operations platform using Next.js, TypeScript, Django REST Framework, PostgreSQL, Redis, and Celery.",
                "Built Compass German, a production e-learning platform using Astro, Next.js, Django DRF, PostgreSQL, Redis, Docker, and CI/CD, supporting course management, enrollment, assessments, and content administration.",
                "Built an enterprise barbershop management system with appointments, billing, inventory, attendance, and ZKTeco biometric integration using NestJS, PostgreSQL, Prisma, and Redis.",
                "Developed and restructured the GeekSSort company website using Astro, Sanity CMS, TypeScript, GSAP, Zustand, Zod, shadcn/ui, and Tailwind CSS, focusing on performance and modern UI/UX.",
            ],
            stack: [
                "Django",
                "DRF",
                "NestJS",
                "PostgreSQL",
                "Redis",
                "Celery",
                "Docker",
                "Next.js",
            ],
        },
        {
            company: "GeekSSort",
            companyUrl: "https://www.linkedin.com/company/geekssort/posts/?feedView=all",
            logo: "/assets/GS.png",
            role: "Junior Software Engineer",
            location: "Mirpur, Dhaka",
            mode: "Full-time",
            range: { start: "Oct 2025", end: "Feb 2026" },
            summary:
                "Backend services and modular API structures on client-facing production applications.",
            highlights: [
                "Developed backend services using NestJS, GraphQL, Prisma, and PostgreSQL, contributing to production applications with clean and maintainable code.",
                "Designed and implemented modular API structures and backend workflows, improving maintainability and supporting scalable application development.",
                "Implemented Redis caching and modular service patterns to improve backend performance and reduce repetitive database operations.",
                "Contributed to Shopify, Headless Shopify, and Framer projects, delivering frontend and integration tasks in a client-facing development environment.",
            ],
            stack: ["NestJS", "GraphQL", "Prisma", "PostgreSQL", "Redis", "Shopify"],
        },
        {
            company: "Vivasoft Ltd.",
            companyUrl: "https://vivasoftltd.com",
            role: "Software Engineer Trainee",
            location: "Dhaka, Bangladesh",
            mode: "Remote",
            range: { start: "Apr 2025", end: "Sep 2025" },
            summary:
                "Six-month trainee programme on a production-oriented e-learning platform.",
            highlights: [
                "Completed a 6-month remote trainee program, contributing to a production-oriented e-learning platform through backend and frontend development.",
                "Developed and enhanced NestJS backend services and Next.js frontend features supporting course delivery, user access, and core learning workflows.",
                "Integrated and maintained RESTful APIs, authentication flows, and client-server data communication using TypeScript, with a focus on reliable and maintainable implementations.",
                "Worked with PostgreSQL, Prisma, Git, and Postman, participating in code reviews, debugging, API testing, and collaborative task-based development.",
            ],
            stack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Prisma", "Postman"],
        },
    ] satisfies ExperienceItem[],

    projects: [
        {
            slug: "sortpi",
            title: "SortPi",
            tagline: "Multi-branch retail POS & store operations",
            category: "Platform",
            note: "In production",
            description:
                "Point-of-sale and store operations platform for retailers running more than one branch, covering the counter, the stockroom, and the reporting that sits above both.",
            bullets: [
                "Built the platform around multi-branch operations, so stock, sales, and reporting stay scoped to a branch while rolling up across the business.",
                "Implemented the API layer in Django REST Framework over PostgreSQL, with Redis caching the reads the POS screen hits on every transaction.",
                "Moved the slow work — reporting, reconciliation, scheduled jobs — onto Celery so the counter never waits on it.",
                "Delivered the operator interface in Next.js and TypeScript, built for the speed a POS screen is actually used at.",
            ],
            stack: [
                "Next.js",
                "TypeScript",
                "Django REST Framework",
                "PostgreSQL",
                "Redis",
                "Celery",
            ],
            links: [{ label: "Live", href: "https://sortpi.com/signup" }],
        },
        {
            slug: "compass-german",
            title: "Compass German",
            tagline: "German language e-learning platform",
            category: "Education",
            note: "In production",
            description:
                "Production e-learning platform for a German language institute — a public site for course discovery and enrolment, backed by an administration layer that runs courses, assessments, and content.",
            bullets: [
                "Built the platform across two surfaces: a public Astro site tuned for course discovery, and a Next.js administration layer for the people running the institute.",
                "Implemented course management, enrolment, and assessment flows against a Django REST Framework API over PostgreSQL.",
                "Used Redis to keep catalogue and schedule reads cheap, and Docker with CI/CD to make deployment routine rather than an event.",
                "Modelled content administration so course material, batches, and results are edited by staff without a developer in the loop.",
            ],
            stack: [
                "Astro",
                "Next.js",
                "Django",
                "Django REST Framework",
                "PostgreSQL",
                "Redis",
                "Docker",
                "CI/CD",
            ],
            links: [{ label: "Live", href: "https://cgibdcu.com/" }],
            images: [
                {
                    src: "/assets/german-compass-web.png",
                    alt: "Compass German public site — course levels and live batch tracker",
                    width: 1920,
                    height: 3413,
                },
                {
                    src: "/assets/german-compass-lms.png",
                    alt: "Compass German admin dashboard — learner stats, upcoming classes, and batch table",
                    width: 1920,
                    height: 1466,
                },
            ],
        },
        {
            slug: "sortorium",
            title: "Sortorium",
            tagline: "Multi-tenant ERP — HR, inventory & operations",
            category: "Enterprise",
            note: "In production",
            description:
                "Multi-tenant ERP platform covering HR, inventory, point of sale, and finance, built on subdomain tenancy with role-based access across multiple branches.",
            bullets: [
                "Architected subdomain-based tenancy so each organisation gets an isolated workspace out of a single deployment.",
                "Implemented RBAC and multi-branch support, so permissions and data scope both follow the user’s role and location.",
                "Built the HRM, Inventory, POS, and Finance modules on Django and DRF over PostgreSQL, with Celery for background work and Redis for caching.",
                "Delivered the operator frontend in Next.js with Redux Toolkit, shipped through Docker and CI/CD.",
            ],
            stack: [
                "Next.js",
                "Redux Toolkit",
                "Django",
                "Django REST Framework",
                "PostgreSQL",
                "Redis",
                "Celery",
                "Docker",
                "CI/CD",
            ],
            links: [{ label: "Live", href: "https://sortorium.com/" }],
            images: [
                {
                    src: "/assets/sortorium.png",
                    alt: "Sortorium ERP platform dashboard",
                    width: 1920,
                    height: 2910,
                },
            ],
        },
        {
            slug: "geekssort",
            title: "GeekSSort",
            tagline: "Company website — restructure",
            category: "Marketing",
            note: "In production",
            description:
                "Full restructure of the GeekSSort company website, rebuilt for performance and editable by the team without a deploy.",
            bullets: [
                "Rebuilt the site on Astro so the marketing pages ship as static HTML with the minimum of client-side JavaScript.",
                "Moved content into Sanity CMS, so copy, case studies, and services are edited by the team rather than committed.",
                "Built the motion layer with GSAP, tied to section structure instead of applied as decoration.",
                "Typed the data layer end to end with TypeScript and Zod, with Zustand handling the small amount of client state the site needs.",
            ],
            stack: [
                "Astro",
                "Sanity CMS",
                "TypeScript",
                "GSAP",
                "Zustand",
                "Zod",
                "shadcn/ui",
                "Tailwind CSS",
            ],
            links: [{ label: "Live", href: "https://geekssort.com/" }],
        },
        {
            slug: "hirebd",
            title: "HireBD",
            tagline: "Job marketplace — candidates & employers",
            category: "Platform",
            description:
                "Job marketplace serving two audiences from one codebase: candidates browsing and applying, employers posting listings and tracking applicants.",
            bullets: [
                "Built candidate discovery and employer applicant management as two role-scoped surfaces over a shared data model.",
                "Implemented a GraphQL API with NestJS and Prisma for type-safe querying across listings and applications.",
                "Handled authentication with JWT sessions and role-based routing, keeping the two surfaces separate by permission rather than by URL.",
                "Wired the Next.js frontend to the API through Apollo Client for cache-aware fetching and optimistic application flows.",
            ],
            stack: [
                "Next.js",
                "NestJS",
                "TypeScript",
                "GraphQL",
                "PostgreSQL",
                "Prisma ORM",
                "Apollo Client",
                "JWT",
            ],
            links: [{ label: "Live", href: "http://13.140.141.131:3030/" }],
            images: [
                {
                    src: "/assets/hirebd-SS.png",
                    alt: "HireBD job marketplace — search, live job ticker, and listings",
                    width: 1920,
                    height: 3413,
                },
            ],
        },
        {
            slug: "tapered",
            title: "Tapered",
            tagline: "Clothing e-commerce storefront",
            category: "Product",
            description:
                "Shopify storefront for a clothing brand, customised in Liquid from collection browsing through to checkout.",
            bullets: [
                "Customised the theme in Liquid to carry the brand through product discovery, collection pages, and checkout.",
                "Built responsive collection and product templates with image galleries and a streamlined cart-to-checkout path.",
                "Configured the Shopify admin for inventory, orders, and customer analytics, handing over a storefront the owner runs themselves.",
            ],
            stack: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
            links: [{ label: "Live", href: "https://taperedbd.com/" }],
            images: [
                {
                    src: "/assets/tapered.png",
                    alt: "Tapered clothing storefront",
                    width: 1920,
                    height: 5192,
                },
            ],
        },
        {
            slug: "edulecta",
            title: "Edulecta",
            tagline: "MERN e-learning — auth & progress tracking",
            category: "Education",
            description:
                "E-learning platform on the MERN stack with authentication, role-separated dashboards, and per-lesson progress tracking.",
            bullets: [
                "Built learner and instructor dashboards over one API, separated by role-based access control.",
                "Implemented JWT authentication and persisted per-lesson progress against each enrolment.",
                "Managed client state with Redux and server communication over a REST API with Axios.",
            ],
            stack: [
                "React",
                "Node.js",
                "Express.js",
                "MongoDB",
                "JWT",
                "REST APIs",
                "RBAC",
                "Redux",
                "Axios",
            ],
            links: [{ label: "Live", href: "https://client-sigma-rust.vercel.app" }],
            images: [
                {
                    src: "/assets/edulectaSS.png",
                    alt: "Edulecta e-learning platform",
                    width: 1347,
                    height: 597,
                },
            ],
        },
    ] satisfies ProjectItem[],

    problemSolving: [
        {
            platform: "Codeforces",
            handle: "_ultron",
            href: "https://codeforces.com/profile/_ultron",
            count: "600+",
            detail:
                "Problems solved across difficulty levels — algorithms, data structures, and optimisation.",
        },
        {
            platform: "LeetCode",
            handle: "Jubayer17",
            href: "https://leetcode.com/u/Jubayer17",
            count: "200+",
            detail: "Problems focused on data structures and recurring patterns.",
        },
        {
            platform: "CSES",
            handle: "GalvaaaTroN",
            href: "https://cses.fi/user/GalvaaaTroN",
            count: "40+",
            detail: "Problem set work on algorithmic thinking.",
        },
    ],

    achievements: [
        {
            title: "ICPC Dhaka Regional",
            year: "2025",
            detail: "Represented the team at the Dhaka Regional and solved 3 problems.",
        },
        {
            title: "DUET IUPC",
            year: "2025",
            detail: "Honourable position, solving 4 problems.",
        },
        {
            title: "Meta Hacker Cup",
            year: "2025",
            detail: "Solved 2 problems in Meta’s global coding competition.",
        },
        {
            title: "PSTU IT Carnival",
            year: "2025",
            detail: "3rd position, solving 4 problems.",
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

/** Home shows a subset; /projects shows everything. */
export const FEATURED_PROJECT_SLUGS = [
    "sortpi",
    "compass-german",
    "sortorium",
    "geekssort",
    "hirebd",
] as const;

export const visibleProjects = resume.projects;

export const featuredProjects = FEATURED_PROJECT_SLUGS.map(
    (slug) => resume.projects.find((p) => p.slug === slug)!
);

export const projectBySlug = (slug: string) =>
    visibleProjects.find((p) => p.slug === slug);

export const skillGroup = (key: string) =>
    resume.skills.find((g) => g.key === key)?.items ?? [];
