import type { Metadata } from "next";
import Link from "next/link";
import { Doc } from "@/components/Doc";

export const metadata: Metadata = { title: "Legal", description: "BornMate’s terms, privacy policy, community rules and other policies." };

const PAGES = [
  ["/terms", "Terms of service", "The agreement between you and us"],
  ["/privacy", "Privacy policy", "What we collect, why, and your choices"],
  ["/community-rules", "Community rules", "How to behave, and what gets people banned"],
  ["/child-safety", "Child safety", "Our standards against child abuse and exploitation"],
  ["/delete-account", "Delete your account", "How to do it and what gets removed"],
  ["/cookies", "Cookies", "What this website stores in your browser"],
];

export default function Legal() {
  return (
    <Doc title="Legal" lead="The policies that apply when you use BornMate.">
      <h2>All policies</h2>
      <div className="cards">
        {PAGES.map(([href, title, sub]) => <Link key={href} href={href} className="card"><strong>{title}</strong><span>{sub}</span></Link>)}
      </div>
    </Doc>
  );
}
