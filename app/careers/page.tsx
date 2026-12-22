import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = { title: "Careers", description: `Working at ${site.company}, the company behind BornMate.` };

export default function Careers() {
  return (
    <Doc title="Careers" lead="We don’t have any open roles right now.">
      <h2>Introduce yourself</h2>
      <p>If you’d like to work on BornMate later, send a short note about what you do and a link to something you’ve made. We’ll keep it for when we’re hiring.</p>
      <p><a className="btn btn-primary" href={mailto("Working at Birthly")}>Email us</a></p>
      <p>We never ask applicants to pay a fee. If someone does so in our name, it isn’t us, and we’d like to know.</p>
    </Doc>
  );
}
