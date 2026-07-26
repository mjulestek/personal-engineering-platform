import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="eng-404">
      <Compass size={40} color="var(--accent)" style={{ marginBottom: 16 }} />
      <div className="code">404</div>
      <h1 style={{ fontSize: "1.6rem", marginBottom: 10 }}>Page not found</h1>
      <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>This route doesn&apos;t exist yet — or never will.</p>
      <Link href="/" className="eng-btn eng-btn-primary">Back to home</Link>
    </div>
  );
}
