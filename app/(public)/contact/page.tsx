"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hector Morett about backend architecture, product engineering, and thoughtful software projects.",
  alternates: { canonical: "/contact" },
};

const EMAIL = "altamiranomoretthectorarturo@gmail.com";

const contacts = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: "+52 (342) 108 1373",
    href: "https://wa.me/523421081373",
    icon: Phone,
  },
  {
    label: "Discord",
    value: "@ttomer_dev",
    href: "https://discord.com/users/753158579053264907",
    icon: MessageCircle,
  },
] as const;

export default function Contact() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(message.trim())}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <main className="mx-auto max-w-350 px-5 pb-32 pt-16 md:px-8 md:pt-20">
      <header className="max-w-4xl border-b border-black/10 pb-12 dark:border-white/10 md:pb-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
          Contact Hector Morett
        </p>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] text-neutral-950 sm:text-6xl md:text-8xl dark:text-white">
          Have something worth building?
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-400 md:text-lg">
          Tell me what you are working on, what is not working yet, or what you
          want to make clearer. I will get back to you by email.
        </p>
      </header>

      <div className="grid gap-14 py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] md:gap-24 md:py-24">
        <section aria-labelledby="message-heading">
          <div className="mb-8">
            <h2
              id="message-heading"
              className="text-2xl font-semibold tracking-[-0.04em] text-neutral-950 dark:text-white md:text-3xl"
            >
              Start with an email
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
              This opens a draft in your email client. No account or form setup
              required.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="space-y-2">
              <label
                htmlFor="subject"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="What would you like to build?"
                maxLength={160}
                required
                className="w-full border-x-0 border-t-0 border-b border-black/20 px-0 py-3 text-base text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-0 dark:border-white/20 dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-white bg-card/85 backdrop-blur-xs"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={7}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="A little context is enough to get started."
                maxLength={5000}
                required
                className="w-full resize-y border-x-0 border-t-0 border-b border-black/20 px-0 py-3 text-base leading-7 text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-0 dark:border-white/20 dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-white bg-card/85 backdrop-blur-xs"
              />
            </div>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="group inline-flex h-12 w-fit items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-neutral-950"
              >
                {sent ? "Email draft ready" : "Open email draft"}
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
              <span className="text-xs text-neutral-400">
                Sent to {EMAIL}
              </span>
            </div>
          </form>
        </section>

        <aside className="md:pt-1">
          <div className="border-t border-black/10 pt-5 dark:border-white/10">
            <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">
              Prefer another channel?
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
              Email is best for project details. These channels work well for a
              quick question or an introduction.
            </p>
          </div>

          <div className="mt-10 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
            {contacts.map(({ label, value, href, icon: Icon }) => {
              const external = href.startsWith("http");

              return (
                <Link
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-5 transition-colors hover:text-neutral-500 dark:hover:text-neutral-300"
                >
                  <Icon size={17} strokeWidth={1.7} className="text-neutral-400" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                      {label}
                    </span>
                    <span className="mt-1 block truncate text-sm text-neutral-800 dark:text-neutral-200">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              );
            })}
          </div>
        </aside>
      </div>
    </main>
  );
}