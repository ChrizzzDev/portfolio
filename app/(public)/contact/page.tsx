import type { Metadata } from "next";
import Component from './Component';

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hector Morett about backend architecture, product engineering, and thoughtful software projects.",
  alternates: { canonical: "/contact" },
};


export default function Contact() {
  return <Component />;
}
