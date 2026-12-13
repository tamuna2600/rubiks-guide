"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/notation", label: "Notation", color: "var(--pink)" },
  { href: "/2x2", label: "2×2", color: "var(--blue)" },
  { href: "/3x3", label: "3×3", color: "var(--yellow)" },
  { href: "/4x4", label: "4×4 & up", color: "var(--green)" },
];

const MARK = ["--red", "--yellow", "--green", "--blue", "--white", "--orange", "--green", "--red", "--blue"];

export default function SiteHeader() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden>
            {MARK.map((c, i) => (
              <i key={i} style={{ background: `var(${c})` }} />
            ))}
          </span>
          <span>Twist&nbsp;&amp;&nbsp;Solve</span>
        </Link>
        <nav aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={path === l.href ? "active" : undefined}
              style={{ ["--c" as string]: l.color }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
