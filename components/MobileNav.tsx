
"use client";

import { Home, User, FolderGit2, Mail } from "lucide-react";

const links = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Work", href: "#projects", icon: FolderGit2 },
  { label: "Contact", href: "#contact", icon: Mail },
];

export default function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {links.map(({ label, href, icon: Icon }, index) => (
        <a
          key={label}
          href={href}
          className={index === 0 ? "mobile-nav-link active" : "mobile-nav-link"}
        >
          <Icon size={19} strokeWidth={1.7} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
