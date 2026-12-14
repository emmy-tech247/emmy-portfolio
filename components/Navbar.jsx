

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const links = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Testimonials",
  "Contact",
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950 shadow-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        {/* Revotech Branding */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-xl font-bold text-white">
            R
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              Revotech
            </h1>
            <p className="text-xs tracking-wider text-gray-400">
              GLOBAL TECHNOLOGIES
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <ul className="hidden items-center gap-8 text-sm md:flex">
          {links.map((link, index) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={`pb-2 transition hover:text-sky-400 ${
                  index === 0
                    ? "border-b-2 border-blue-600 text-sky-400"
                    : "text-slate-200"
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Hire Me Button */}
        <a
          href="mailto:alaoemmanuel1978@gmail.com"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Hire Me
          <ArrowRight size={14} />
        </a>

      </nav>
    </header>
  );
}
