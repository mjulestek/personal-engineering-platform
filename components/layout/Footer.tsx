import Link from "next/link";

export function Footer() {
  return (
    <footer className="eng-footer">
      <div className="eng-container eng-footer-inner">
        <span className="eng-footer-copy">Personal Engineering Platform &middot; 2026</span>
        <div className="eng-footer-links">
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
