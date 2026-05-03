export const works: Work[] = [
    {
        name: "Portfolio",
        description: "My personal portfolio.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        link: {
            href: "/",
            to: "website"
        },
        roles: ["Developer", "Designer"],
        accent: "col-span-3 from-purple-500/15 via-transparent to-transparent bg-linear-to-br"
    },
    {
        name: "Ultrawiki",
        description: "A wiki engine built with Next.js and Tailwind CSS.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        roles: ["Developer", "Designer"],
        link: {
            href: "https://github.com/ChrizzzDev/ultrawiki",
            to: "github"
        },
        accent: "col-span-2 from-orange-500/10 via-transparent to-transparent bg-linear-to-tl"
    },
    {
        name: "es-next-tools",
        description: "A collection of tools for working with ESNext features.",
        stack: ["TypeScript", "Node.js"],
        roles: ["Developer"],
        link: {
            href: "https://github.com/ChrizzzDev/es-next-tools",
            to: "github"
        },
        accent: "col-span-2 from-yellow-500/20 via-transparent to-transparent bg-linear-to-tr"
    },
    {
        name: "Work In Progress",
        description: "Currently working on new projects.",
        stack: [],
        accent: "col-span-3 from-green-500/10 via-transparent to-transparent bg-linear-to-l"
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