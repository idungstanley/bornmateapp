import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, Doc, Email } from "@/components/Doc";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "How to reach the BornMate team for help, safety reports, privacy requests, business and press." };

const TOPICS = [
  ["Help with the app", "Accounts, gifts, calls, Premium", "Help with BornMate"],
  ["Report a safety problem", "Harassment, scams, fake profiles, anyone under 18", "Safety report"],
  ["Privacy request", "Get a copy of your data, correct it or delete it", "Privacy request"],
  ["Press and partnerships", "Interviews, logos, working together", "Press or partnership"],
];

export default function Contact() {
  return (
    <Doc title="Contact us" lead={<>Email <Email /> and a person on our team will reply. Choosing a topic below fills in the subject for you.</>}>
      <h2>What’s it about?</h2>
      <div className="cards">
        {TOPICS.map(([title, sub, subject]) => (
          <a key={title} className="card" href={mailto(subject)}><strong>{title}</strong><span>{sub}</span></a>
        ))}
      </div>
      <p>Many questions are already answered in the <Link href="/help">help centre</Link>. If someone is in immediate danger, call your local emergency number first.</p>
      <h2 id="businesses">Sell on BornMate</h2>
      <p>We’re signing up bakers, venues, decorators, photographers and gift shops. Email us your business name, city, what you sell and a link to your work, and we’ll tell you how to get started.</p>
      <p><a className="btn btn-primary" href={mailto("I want to sell on BornMate", "Business name:\nCity:\nWhat we sell:\nLink to our work:\n")}>Email us about selling</a></p>
      <h2>Company details</h2>
      <CompanyDetails />
      <p>{site.name} is owned and run by {site.company}.</p>
    </Doc>
  );
}
