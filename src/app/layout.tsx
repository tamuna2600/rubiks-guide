import type { Metadata } from "next";
import Link from "next/link";
import { Fredoka, Nunito } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const display = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-body" });

export const metadata: Metadata = {
  title: {
    default: "Twist & Solve — learn to solve the Rubik's Cube",
    template: "%s · Twist & Solve",
  },
  description:
    "Friendly, step-by-step guides to solving the 2×2, 3×3, 4×4 and bigger cubes, with interactive animated algorithms.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="stripe" aria-hidden>
            <i /><i /><i /><i /><i /><i />
          </div>
          <div className="wrap footer-inner">
            <p>
              <strong>Every algorithm here is machine-checked</strong> by a cube simulator — tap any move to step through it.
            </p>
            <nav aria-label="Footer">
              <Link href="/notation">Notation</Link>
              <Link href="/2x2">2×2</Link>
              <Link href="/3x3">3×3</Link>
              <Link href="/4x4">4×4 &amp; up</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
