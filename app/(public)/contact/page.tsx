"use client";
import { useState } from "react";
import StatusWidget from "@/components/StatusWidget";
import { cn } from "@/lib/utils";
import { Terminal, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function Contact() {
  const [activeLog, setActiveLog] = useState(
    "System idle. Awaiting connection...",
  );

  const contacts = [
    {
      protocol: "SMTP",
      cmd: "MAIL TO",
      address: "altamiranomoretthectorarturo@gmail.com",
      link: "mailto:altamiranomoretthectorarturo@gmail.com",
      log: "Payload package prepared for secure SMTP relay...",
    },
    {
      protocol: "WSS",
      cmd: "WHATSAPP",
      address: "+52 (342) 108 1373",
      link: "https://wa.me/523421081373",
      log: "Handshake initiated. Opening WebSocket secure gateway...",
    },
    {
      protocol: "SSH",
      cmd: "DISCORD",
      address: "@ttomer_dev",
      link: "https://discord.com/users/",
      log: "TTY allocated. Establishing encrypted shell connection...",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-24 px-6">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div
          className={cn(
            "lg:col-span-2 p-6 rounded-[32px] border flex flex-col justify-between min-h-85",
            "dark:border-white/10 dark:bg-neutral-500/5 bg-white/50 border-black/5 backdrop-blur-2xl",
          )}
        >
          <div>
            <div className="flex items-center gap-2 mb-4 text-black/40 dark:text-white/30 font-mono text-xs">
              <Terminal size={14} />
              <span>COMMUNICATION ROUTER V3.0</span>
            </div>

            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2 tracking-tight">
              Get in Touch
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed">
              Select a transmission protocol to bridge an external connection to
              my terminal. No server middleware required.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-1 dark:bg-white/5 bg-black/2 rounded-2xl inline-block">
              <StatusWidget />
            </div>

            <div className="p-4 rounded-xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5 font-mono text-[11px] text-neutral-600 dark:text-emerald-400/90 leading-normal min-h-12.5">
              <span className="text-neutral-400 dark:text-emerald-600 mr-1">
                &gt;
              </span>{" "}
              {activeLog}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          {contacts.map((item) => (
            <a
              target="_blank"
              rel="noopener noreferrer"
              key={item.protocol}
              href={item.link}
              onMouseEnter={() => setActiveLog(item.log)}
              onMouseLeave={() =>
                setActiveLog("System idle. Awaiting connection...")
              }
              className={cn(
                "group min-h-30 flex items-center justify-between p-5 rounded-2xl border transition-all duration-300",
                "dark:border-white/10 dark:bg-neutral-500/10 dark:hover:bg-white/5",
                "border-black/5 bg-white/40 hover:bg-white/70 shadow-sm hover:shadow-md backdrop-blur-md",
                "hover:translate-x-1",
              )}
            >
              <div className="flex items-center gap-4">
                <div className="font-mono text-md text-blue-500 dark:text-blue-400 font-bold bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/20 w-16 text-center">
                  {item.protocol}
                </div>

                <div>
                  <h3 className="text-xl font-mono font-bold text-neutral-800 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                    {item.cmd}
                  </h3>
                  <p className="text-sm text-neutral-400 dark:text-neutral-500 mt-0.5">
                    {item.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-neutral-400 dark:text-neutral-600 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline">
                  EXECUTE DIRECTIVE
                </span>
                <ArrowUpRight
                  size={16}
                  className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </div>
            </a>
          ))}

          <div className="flex items-center gap-2 justify-end text-[10px] font-mono text-neutral-400 dark:text-neutral-600 px-2">
            <ShieldCheck size={12} />
            <span>End-to-End Client Routing Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
