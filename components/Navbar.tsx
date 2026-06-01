"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, User, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Find Salons", href: "/salons" },
  { label: "Categories", href: "/salons" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = isHome && !scrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        transparent
          ? "bg-transparent"
          : "bg-white/96 backdrop-blur-xl border-b border-[#E8E0D6] shadow-sm"
      }`}
    >
      <div className="container-xl">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl gradient-burgundy flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-4.5 h-4.5 text-[#E8D5A3]" />
            </div>
            <span
              className={`font-serif font-bold text-xl tracking-tight transition-colors ${
                transparent ? "text-white" : "text-[#1C1C1E]"
              }`}
            >
              Glow<span className="text-[#C9952A]">Book</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-[#7C1D35]"
                    : transparent
                    ? "text-white/80 hover:text-white"
                    : "text-[#6B6B73] hover:text-[#1C1C1E]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/dashboard"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                transparent
                  ? "text-white/90 hover:text-white hover:bg-white/10"
                  : "text-[#6B6B73] hover:text-[#1C1C1E]"
              }`}
            >
              <User className="w-4 h-4" />
              My Account
            </Link>
            <Link
              href="/salons"
              className="shimmer-btn flex items-center gap-1.5 px-5 py-2.5 rounded-full gradient-burgundy text-white text-sm font-semibold shadow-lg hover:opacity-90 transition-opacity"
            >
              <Calendar className="w-4 h-4" />
              Book Now
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              transparent ? "text-white" : "text-[#1C1C1E]"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-white border-t border-[#E8E0D6] overflow-hidden"
          >
            <div className="container-xl py-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "bg-[#F7ECF0] text-[#7C1D35]"
                      : "text-[#1C1C1E] hover:bg-[#FAF6F1]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-[#E8E0D6]">
                <Link
                  href="/salons"
                  onClick={() => setMobileOpen(false)}
                  className="shimmer-btn w-full flex items-center justify-center gap-2 py-3.5 rounded-xl gradient-burgundy text-white font-semibold text-sm"
                >
                  <Calendar className="w-4 h-4" />
                  Book a Salon
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
