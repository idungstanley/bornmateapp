import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, Doc } from "@/components/Doc";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About Birthly", description: `${site.company} makes BornMate, the app that connects people who share a birthday.` };

export default function About() {
  return (
    <Doc title="About Birthly" lead={<>{site.company} makes BornMate, the app that connects people who share a birthday.</>}>
      <h2>Why we’re building BornMate</h2>
      <p>Somewhere, someone was born on the same day as you. You’ve blown out candles on the same night every year and never met. BornMate introduces you.</p>
      <p>A shared birthday is an easy reason to say hello. From there people can chat, call, join a club for their date, and plan a celebration together, whether they live across town or across the world.</p>
      <h2>What the app does</h2>
      <ul>
        <li>Shows you people born on your day, with filters for year, country and city</li>
        <li>Lets connected mates message, voice call and video call each other</li>
        <li>Runs birthday clubs and groups</li>
        <li>Delivers birthday wishes and gifts inside the chat</li>
        <li>Helps you order cakes, venues, decor and photography from local businesses</li>
      </ul>
      <h2>How we think about safety</h2>
      <p>BornMate is for adults aged 18 and over. You choose who can call you, and you can block or report anyone from their profile or from a chat. Our <Link href="/community-rules">community rules</Link> say what isn’t allowed and what happens when someone breaks them.</p>
      <h2>The company</h2>
      <CompanyDetails />
    </Doc>
  );
}
