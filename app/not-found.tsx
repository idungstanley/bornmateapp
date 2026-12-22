import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="center-page">
      <div>
        <h1>We can’t find that page</h1>
        <p>The link may be old or mistyped.</p>
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
      </div>
    </main>
  );
}
