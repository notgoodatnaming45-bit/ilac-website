"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Distributor", href: "/distributor" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="I LAC Logo" width={58} height={58} />
          <div>
            <h1 className="text-2xl font-bold text-blue-950 leading-none">I LAC</h1>
            <p className="text-xs text-blue-700 font-semibold">Nutrition</p>
          </div>
        </Link>

        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-blue-900">
              {link.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden md:block bg-blue-900 text-white px-5 py-3 rounded-full font-semibold"
        >
          Inquiry
        </Link>

        <button onClick={() => setOpen(!open)} className="md:hidden text-3xl">
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white px-6 pb-5 space-y-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-gray-700 font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}