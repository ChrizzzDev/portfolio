"use client";

import { useState } from "react";
import StatusWidget from "@/components/StatusWidget";
import { cn } from "@/lib/utils";
import { Terminal, ArrowUpRight, ShieldCheck, Send, AtSign } from "lucide-react";

const EMAIL = "altamiranomoretthectorarturo@gmail.com";

const contacts = [
  {
    protocol: "SMTP",
    cmd: "MAIL TO",
    address: EMAIL,
    link: `mailto:${EMAIL}`,
    log: "SMTP relay configured. Routing via port 587...",
  },
  {
    protocol: "WSS",
    cmd: "WHATSAPP",
    address: "+52 (342) 108 1373",
    link: "https://wa.me/523421081373",
    log: "WebSocket handshake initiated. Peer-to-peer tunnel opening...",
  },
  {
    protocol: "SSH",
    cmd: "DISCORD",
    address: "@ttomer_dev",
    link: "https://discord.com/users/753158579053264907",
    log: "TTY allocated. Establishing encrypted shell session...",
  },
];

export default function Contact() {
  const [activeLog, setActiveLog] = useState(
    "System idle. Awaiting connection...",
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(message);
    const subj = encodeURIComponent(subject);
    window.open(`mailto:${EMAIL}?subject=${subj}&body=${body}`, "_blank");
    setSent(true);
    setActiveLog("Payload transmitted. Awaiting acknowledgment...");
    setTimeout(() => {
      setSent(false);
    }, 5000);
  };

  const handleFocus = (field: string) => {
    setActiveLog(`Composing field: [${field.toUpperCase()}]...`);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 space-y-10">
      {/* Terminal header */}
      <header className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
          <Terminal size={14} />
          <span>DIR://ROOT/CONTACT</span>
        </div>
        <div className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-bold">
          NODE_ID: CMD_02
        </div>
      </header>

      {/* Intro */}
      <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
          Open a channel
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
          Select a transmission protocol or compose a message directly via the
          inline terminal. No middleware.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column — composer */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card">
            <div className="flex items-center gap-2 pb-4 mb-5 border-b border-black/5 dark:border-white/5">
              <Terminal size={14} className="text-neutral-400" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                TERMINAL_COMPOSER // v1.0
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* TO field */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                  TO
                </label>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-black/5 dark:border-white/5 bg-white/40 dark:bg-neutral-900/30 font-mono text-sm text-neutral-500 dark:text-neutral-400 overflow-hidden">
                  <AtSign size={13} className="text-neutral-400 shrink-0" />
                  <span className="truncate min-w-0">{EMAIL}</span>
                </div>
              </div>

              {/* SUBJECT field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="subject"
                  className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold"
                >
                  SUBJECT
                </label>
                <input
                  id="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  onFocus={() => handleFocus("subject")}
                  placeholder="Enter message subject..."
                  className="w-full font-mono text-sm"
                />
              </div>

              {/* MESSAGE field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold"
                >
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => handleFocus("message body")}
                  placeholder="Type your message..."
                  className="w-full font-mono text-sm resize-none"
                />
              </div>

              {/* Send button */}
              <button
                type="submit"
                disabled={!subject && !message}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-sm font-bold transition-all duration-300",
                  "bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10",
                  "hover:bg-black/10 dark:hover:bg-white/10 hover:translate-y-[-1px]",
                  "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:translate-y-0",
                  "text-neutral-700 dark:text-neutral-300",
                )}
              >
                <Send size={14} />
                <span>{sent ? "TRANSMITTED" : "TRANSMIT"}</span>
              </button>
            </form>
          </div>

          {/* Terminal log */}
          <div className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-black/40 font-mono text-xs text-neutral-600 dark:text-emerald-400/90 leading-relaxed min-h-[4.5rem] flex items-center">
            <span className="text-neutral-400 dark:text-emerald-600 mr-2 shrink-0">
              &gt;
            </span>
            <span className="animate-pulse">{activeLog}</span>
          </div>
        </div>

        {/* Right column — protocols */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-white/20 dark:bg-neutral-900/20 backdrop-blur-sm">
              <StatusWidget />
          </div>
          <div className="space-y-4">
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
                  "group min-h-[7.5rem] flex items-center gap-3 p-5 rounded-2xl border transition-all duration-300 overflow-hidden",
                  "dark:border-white/10 dark:bg-neutral-500/10 dark:hover:bg-white/5",
                  "border-black/5 bg-white/40 hover:bg-white/70 shadow-sm hover:shadow-md backdrop-blur-md",
                  "hover:translate-x-1",
                )}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="font-mono text-md text-blue-500 dark:text-blue-400 font-bold bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/20 w-16 text-center shrink-0">
                    {item.protocol}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-mono font-bold text-neutral-800 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors truncate">
                      {item.cmd}
                    </h3>
                    <p className="text-sm text-neutral-400 dark:text-neutral-500 mt-0.5 truncate">
                      {item.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 ml-auto shrink-0 text-neutral-400 dark:text-neutral-600 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                  <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline whitespace-nowrap">
                    EXECUTE DIRECTIVE
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 justify-end text-[10px] font-mono text-neutral-400 dark:text-neutral-600 px-2">
              <ShieldCheck size={12} />
              <span>End-to-End Client Routing Active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
