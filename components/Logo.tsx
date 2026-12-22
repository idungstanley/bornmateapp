import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={light ? "logo logo-light" : "logo"} aria-label="BornMate home">
      Born<span>Mate</span>
    </Link>
  );
}
