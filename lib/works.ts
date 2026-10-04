export const works: Work[] = [
    {
        name: "Portfolio",
        description: "My personal portfolio.",
        image: "https://pub-22557fdb2f574424a411d74da2227dd4.r2.dev/embedded/da3bc950-d157-4ce1-b9c4-faeb5d50ac10-localhost_1.png",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        link: {
            href: "/",
            to: "website"
        },
        roles: ["Developer", "Designer"],
    },
    {
        name: "Scrobblr",
        description: "A music scrobbling app built with SvelteKit and Tailwind CSS.",
        image: "https://pub-22557fdb2f574424a411d74da2227dd4.r2.dev/embedded/8c5d8f88-a29c-4a3c-a4d4-f48dc436ca4a-scrobblr.png",
        stack: ["SvelteKit", "TypeScript", "Tailwind CSS"],
        roles: ["Designer"],
        link: {
            href: "https://scrobblr.vercel.app",
            to: "website"
        },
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
    },
    {
        name: "Work In Progress",
        description: "Currently working on new projects.",
        stack: [],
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
}
