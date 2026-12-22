import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = { title: "Press", description: "Facts about BornMate and how journalists can reach us." };

export default function Press() {
  return (
    <Doc title="Press" lead="Writing about BornMate? Here are the basics and how to reach us.">
      <h2>About BornMate</h2>
      <p>{site.description} The app is made by {site.company} for iPhone and Android, and is for people aged 18 and over.</p>
      <h2>Using our name</h2>
      <ul>
        <li>Write it as BornMate, one word with a capital B and M</li>
        <li>The company is {site.company}</li>
        <li>Our tagline is “{site.tagline}”</li>
      </ul>
      <h2>Logos, screenshots and interviews</h2>
      <p>Email us with your outlet, what you need and your deadline.</p>
      <p><a className="btn btn-primary" href={mailto("Press request", "Outlet:\nWhat I need:\nDeadline:\n")}>Email a press request</a></p>
    </Doc>
  );
}
