'use client';
import StatusWidget from "@/components/StatusWidget";

export default function Contact() {
    const contacts = [
        { protocol: 'SMTP', cmd: 'SEND /email', link: 'mailto:altamiranomoretthectorarturo@gmail.com', log: 'Routing to personal inbox...' },
        { protocol: 'WSS', cmd: 'OPEN /whatsapp', link: 'https://wa.me/523421081373', log: 'Establishing secure handshake...' },
        { protocol: 'SSH', cmd: 'CONNECT /discord', link: 'https://discord.com/users/753158579053264907', log: 'Navigating to user profile...' }
    ];

    return (
        <div className="max-w-3xl mx-auto py-20 space-y-12">
            <h1 className="text-4xl font-bold text-center text-black dark:text-white">
                Get in Touch
            </h1>
            <span className="relative left-1/4"><StatusWidget /></span>
            <div className="space-y-8">
                {contacts.map((item) => (
                    <a
                        target="_blank"
                        rel="noopener noreferrer"
                        key={item.protocol}
                        href={item.link}
                        className="hover:scale-115 hover:shadow-xl scale-110 duration-500 transition-all group relative p-6 rounded-[32px] border border-white/10 bg-white/30 dark:bg-neutral-500/15 backdrop-blur-2xl overflow-hidden block"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-[10px] font-mono text-blue-400 border border-blue-400/30 px-2 py-0.5 rounded">
                                {item.protocol}
                            </span>
                            <span className="text-[10px] font-mono text-black/40 dark:text-white/30 group-hover:text-emerald-400 transition-colors">
                                {item.log}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold font-mono text-black/70 dark:text-white mt-2">
                            {item.cmd}
                        </h3>
                    </a>
                ))}
            </div>
        </div>
    );
}