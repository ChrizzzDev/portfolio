const randomNumber = (min: number, max: number) => {
    return (Math.random() * (max - min + 1) + min) | 0;
}

export const works: Work[] = [
    {
        name: "Portfolio",
        description: "My personal portfolio.",
        image: "https://pub-22557fdb2f574424a411d74da2227dd4.r2.dev/embedded/25df7997-8fb9-4c7a-b7b5-fd58e2fa8ad1-portfolio.webp",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        link: {
            href: "/",
            to: "website"
        },
        roles: ["Developer", "Designer"],
        accent: `col-span-3 from-purple-500/15 via-transparent to-transparent bg-linear-to-br`
    },
    {
        name: "Ultrawiki",
        description: "A wiki engine built with Next.js and Tailwind CSS.",
        image: "https://pub-22557fdb2f574424a411d74da2227dd4.r2.dev/embedded/e34adc8d-cb82-4026-8618-9a6984e97036-ultrawiki.webp",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        roles: ["Developer", "Designer"],
        link: {
            href: "https://ultrawiki-git-main-chrizzzdevs-projects.vercel.app",
            to: "website"
        },
        accent: `col-span-2 from-orange-500/15 via-transparent to-transparent bg-linear-to-bl`
    },
    {
        name: "Huddle",
        description: "Create, discover, and join events that matter. Whether it's a workshop, meetup, or conference",
        image: "https://pub-22557fdb2f574424a411d74da2227dd4.r2.dev/embedded/b5d8129b-1bbe-4d2b-bf58-5f38cfaa373e-huddle.webp",
        stack: ["SvelteKit", "TypeScript", "TailwindCSS", "Neon"],
        roles: ["Developer", "Designer"],
        link: {
            href: "https://huddle-six-brown.vercel.app",
            to: "demo"
        },
        accent: `col-span-3 from-purple-500/15 via-transparent to-transparent bg-linear-to-br`
    },
    {
        name: "es-next-tools",
        description: "A collection of tools for working with ESNext features.",
        image: "/images/works/es-next-tools.svg",
        stack: ["TypeScript", "Node.js"],
        roles: ["Developer"],
        link: {
            href: "https://github.com/ChrizzzDev/es-next-tools",
            to: "github"
        },
        accent: `col-span-2 from-yellow-500/15 via-transparent to-transparent bg-linear-to-br`
    },
    {
        name: "Work In Progress",
        description: "Currently working on new projects.",
        stack: [],
        accent: `col-span-3 from-green-500/15 via-transparent to-transparent bg-linear-to-bl`
    }
];

type Work = {
    name: string;
    description: string;
    image?: string;
    stack: string[];
    roles?: string[];
    link?: {
        href: string;
        to: 'github' | 'website' | 'demo';
    };
    accent: string;
}