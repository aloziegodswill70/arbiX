"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  const navLinks = session
    ? [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/profile", label: "Profile" },
      ]
    : [
        { href: "/about", label: "About" },
        { href: "/terms", label: "Terms" },
        { href: "/faq", label: "FAQ" },
        { href: "/contact", label: "Contact" },
      ];

  return (
    <header className="bg-black border-b border-sky-500">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-sky-400">
          ArbiX
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-gray-300">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-sky-400"
            >
              {link.label}
            </Link>
          ))}
          {session ? (
            <button
              onClick={() => signOut()}
              className="px-4 py-2 bg-sky-500 text-black rounded-lg hover:bg-sky-400 transition"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="px-4 py-2 bg-sky-500 text-black rounded-lg hover:bg-sky-400 transition"
            >
              Sign In
            </button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-sky-400"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <nav className="flex flex-col p-4 space-y-4 text-gray-300">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-sky-400"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {session ? (
              <button
                onClick={() => {
                  setIsOpen(false);
                  signOut();
                }}
                className="px-4 py-2 bg-sky-500 text-black rounded-lg hover:bg-sky-400 transition"
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsOpen(false);
                  signIn("google");
                }}
                className="px-4 py-2 bg-sky-500 text-black rounded-lg hover:bg-sky-400 transition"
              >
                Sign In
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
