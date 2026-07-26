"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/hooks/useTheme";
import { IconButton } from "@/components/ui/IconButton";
import { NavDropdown } from "./NavDropdown";
import { cx } from "@/lib/cx";

const PROFILE_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/certifications", label: "Certifications" },
  { href: "/timeline", label: "Timeline" },
  { href: "/resume", label: "Resume" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isProjects = pathname.startsWith("/projects");
  const isProfile = PROFILE_ITEMS.some((i) => pathname.startsWith(i.href));

  return (
    <header className="eng-header">
      <div className="eng-container eng-header-inner">
        <Link href="/" className="eng-brand">
          <span className="eng-brand-dot" /> engineering-platform<span className="eng-brand-faint">.dev</span>
        </Link>
        <nav className="eng-nav-desktop" aria-label="Primary">
          <Link href="/" className={cx("eng-nav-link", pathname === "/" && "active")} aria-current={pathname === "/" ? "page" : undefined}>
            Home
          </Link>
          <Link href="/projects" className={cx("eng-nav-link", isProjects && "active")} aria-current={isProjects ? "page" : undefined}>
            Projects
          </Link>
          <NavDropdown label="Profile" items={PROFILE_ITEMS} isActive={isProfile} />
          <Link href="/contact" className={cx("eng-nav-link", pathname === "/contact" && "active")} aria-current={pathname === "/contact" ? "page" : undefined}>
            Contact
          </Link>
        </nav>
        <div className="eng-header-actions">
          <IconButton icon={theme === "dark" ? Sun : Moon} label="Toggle color theme" onClick={toggleTheme} pressed={theme === "light"} />
          <button className="eng-mobile-toggle" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="eng-nav-mobile" aria-label="Primary mobile">
          <Link href="/" className="eng-nav-mobile-link" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/projects" className="eng-nav-mobile-link" onClick={() => setMobileOpen(false)}>Projects</Link>
          <div className="eng-nav-mobile-group">Profile</div>
          {PROFILE_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="eng-nav-mobile-link" onClick={() => setMobileOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="eng-nav-mobile-link" onClick={() => setMobileOpen(false)}>Contact</Link>
        </nav>
      )}
    </header>
  );
}
