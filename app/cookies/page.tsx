import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Email } from "@/components/Doc";

export const metadata: Metadata = { title: "Cookies", description: "What the BornMate website stores in your browser." };

export default function Cookies() {
  return (
    <Doc title="Cookies" legal lead="This website doesn’t set any cookies, so there are no settings for you to change.">
      <h2>What that means</h2>
      <p>We don’t use advertising, tracking or analytics cookies here. Our fonts and images come from our own website, so your browser isn’t sent to another company to load them.</p>
      <p>Our hosting provider keeps short-term technical logs, such as IP addresses, to keep the site running and stop abuse.</p>
      <h2>Links to other websites</h2>
      <p>If you follow a link to the App Store, Google Play or another website, that site’s own cookie rules apply.</p>
      <h2>If this changes</h2>
      <p>If we ever add cookies that aren’t essential, we’ll ask you first and update this page. The <Link href="/privacy">privacy policy</Link> covers the app. Questions? Email <Email />.</p>
    </Doc>
  );
}
