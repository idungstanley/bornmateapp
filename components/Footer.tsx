import Link from "next/link";
import { footerLinks, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Logo light />
            <p>{site.tagline}</p>
          </div>
          {footerLinks.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-note">
          © 2026 {site.company}{site.registrationNumber ? ` · CAC No. ${site.registrationNumber}` : ""} · BornMate is for people aged 18 and over
        </p>
      </div>
    </footer>
  );
}
