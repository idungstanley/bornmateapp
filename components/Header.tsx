import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const LINKS = [
  ["How it works", "/#how-it-works"],
  ["Features", "/#features"],
  ["Premium", "/#premium"],
  ["For businesses", "/#businesses"],
  ["Help", "/help"],
] as const;

export function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <Logo />
        <nav className="nav" aria-label="Main">
          {LINKS.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href="/#download" className="btn btn-primary">Get the app</Link>
        <MobileMenu links={LINKS} />
      </div>
    </header>
  );
}
