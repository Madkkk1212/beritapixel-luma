"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/news", label: "Berita" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export function PixelNavbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Glassmorphism backdrop */}
      <div className="absolute inset-0 bg-primary-bg/70 backdrop-blur-md border-b-[3px] border-primary-fg/10" />
      
      <div className="container mx-auto px-4 h-20 flex items-center justify-between relative z-10">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-8 h-8 bg-neon-green pixel-corners flex items-center justify-center font-pixel text-primary-bg text-xl font-bold group-hover:bg-white transition-colors">
            L
          </div>
          <span className="font-pixel text-lg tracking-wider hidden sm:block text-primary-fg group-hover:text-neon-green transition-colors">
            LUMA<span className="text-neon-cyan">BERITA</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative font-pixel text-[11px] uppercase tracking-widest transition-colors hover:text-neon-cyan",
                  isActive ? "text-neon-green" : "text-primary-fg/80"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-neon-green pixel-corners"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle (Placeholder for now) */}
        <button className="md:hidden flex flex-col gap-1.5 p-2">
          <span className="block w-6 h-1 bg-primary-fg pixel-corners" />
          <span className="block w-6 h-1 bg-primary-fg pixel-corners" />
          <span className="block w-6 h-1 bg-primary-fg pixel-corners" />
        </button>
      </div>
    </header>
  );
}
