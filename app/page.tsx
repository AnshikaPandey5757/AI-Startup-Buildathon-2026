"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, MapPin, ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import SalonCard from "@/components/SalonCard";
import { salons, categories, mumbaiAreas } from "@/lib/mock-data";

const featuredSalons = salons.filter((s) => s.featured);
const trustBadges = [
  { value: "10,000+", label: "Bookings Made"   },
  { value: "200+",    label: "Verified Salons"  },
  { value: "4.8★",    label: "Average Rating"   },
  { value: "50+",     label: "Areas Covered"    },
];

export default function HomePage() {
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/salons?q=${encodeURIComponent(query)}`;
  };

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden gradient-hero">
        {/* Background image overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2A0B16]/90 via-[#4A1022]/70 to-transparent" />

        {/* Floating accent circles */}
        <div className="absolute top-32 right-20 w-80 h-80 rounded-full bg-[#C9952A]/10 blur-3xl" />
        <div className="absolute bottom-40 right-40 w-48 h-48 rounded-full bg-[#B5304A]/15 blur-2xl" />

        <div className="container-xl relative z-10 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — Text */}
            <div>
              {/* Pill badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-[#C9952A] animate-pulse" />
                <span className="text-[#E8D5A3] text-sm font-medium">Now live across 50+ Mumbai areas</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
              >
                Mumbai's
                <span className="block gradient-text">Beauty,</span>
                Booked Instantly.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-white/70 text-lg leading-relaxed mb-8 max-w-md"
              >
                From bridal makeovers in Bandra to spa rituals in Worli — discover, compare
                and book 200+ premium salons in seconds.
              </motion.p>

              {/* Search Bar */}
              <motion.form
                onSubmit={handleSearch}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex items-center gap-0 bg-white rounded-2xl shadow-2xl overflow-hidden mb-6 max-w-xl"
              >
                <div className="flex items-center gap-3 flex-1 px-5 py-4">
                  <Search className="w-5 h-5 text-[#6B6B73] shrink-0" />
                  <input
                    id="hero-search"
                    type="text"
                    placeholder="Search salon, area, or service…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-1 text-[#1C1C1E] text-sm outline-none placeholder:text-[#6B6B73] bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="shimmer-btn m-2 px-5 py-3 rounded-xl gradient-burgundy text-white font-semibold text-sm whitespace-nowrap"
                >
                  Search
                </button>
              </motion.form>

              {/* Quick area chips */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 flex-wrap"
              >
                <span className="text-white/50 text-xs">Popular:</span>
                {["Bandra", "Juhu", "Andheri", "Colaba", "Worli"].map((area) => (
                  <Link
                    key={area}
                    href={`/salons?area=${area}`}
                    className="flex items-center gap-1 text-xs text-white/70 hover:text-[#E8D5A3] transition-colors"
                  >
                    <MapPin className="w-3 h-3" />
                    {area}
                  </Link>
                ))}
              </motion.div>
            </div>

            {/* Right — Image Collage */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {salons.slice(0, 4).map((s, i) => (
                <Link
                  href={`/salons/${s.id}`}
                  key={s.id}
                  className={`group relative overflow-hidden rounded-2xl shadow-xl ${i === 0 ? "row-span-2" : ""}`}
                  style={{ height: i === 0 ? "380px" : "180px" }}
                >
                  <img
                    src={s.images[0]}
                    alt={s.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white text-xs font-semibold line-clamp-1">{s.name}</p>
                    <p className="text-white/60 text-xs">{s.area}</p>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 fill-[#FAF6F1]">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ── TRUST BADGES ─────────────────────────────────────────────── */}
      <section className="py-10 bg-[#FAF6F1] border-b border-[#E8E0D6]">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <p className="font-serif text-3xl font-bold text-[#7C1D35] mb-1">{value}</p>
                <p className="text-sm text-[#6B6B73]">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-[#FAF6F1]">
        <div className="container-xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#C9952A] text-sm font-semibold tracking-widest uppercase mb-2">Browse by Category</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1C1E]">What are you looking for?</h2>
            </div>
            <Link href="/salons" className="hidden md:flex items-center gap-1.5 text-sm font-medium text-[#7C1D35] hover:gap-2.5 transition-all">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(({ name, emoji, color, count }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={`/salons?category=${name}`}
                  id={`cat-${name.toLowerCase()}`}
                  className="group flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-[#E8E0D6] hover:border-[#7C1D35]/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                    {emoji}
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-[#1C1C1E] text-sm">{name}</p>
                    <p className="text-xs text-[#6B6B73] mt-0.5">{count} salons</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED SALONS ──────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-[#F0E8DC]/40">
        <div className="container-xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#C9952A] text-sm font-semibold tracking-widest uppercase mb-2">Hand-picked for you</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1C1E]">Featured Salons</h2>
            </div>
            <Link href="/salons" className="hidden md:flex items-center gap-1.5 text-sm font-medium text-[#7C1D35] hover:gap-2.5 transition-all">
              See all 200+ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredSalons.map((salon, i) => (
              <SalonCard key={salon.id} salon={salon} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link href="/salons" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#7C1D35] text-[#7C1D35] font-semibold text-sm hover:bg-[#7C1D35] hover:text-white transition-colors">
              View all Salons <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-[#FAF6F1]">
        <div className="container-xl">
          <div className="text-center mb-14">
            <p className="text-[#C9952A] text-sm font-semibold tracking-widest uppercase mb-3">Simple & Fast</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1C1E]">Book in 3 Easy Steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-[#E8D5A3]" />
            {[
              { step: "01", title: "Discover", desc: "Browse 200+ vetted salons by location, category, or service. Read real reviews.", icon: "🔍" },
              { step: "02", title: "Choose",   desc: "Pick your service, stylist, and an available time slot that works for you.",    icon: "📅" },
              { step: "03", title: "Enjoy",    desc: "Get instant confirmation. Show up and enjoy a premium beauty experience.",       icon: "✨" },
            ].map(({ step, title, desc, icon }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="text-center relative"
              >
                <div className="w-20 h-20 rounded-2xl gradient-burgundy flex items-center justify-center text-3xl mx-auto mb-5 shadow-lg">
                  {icon}
                </div>
                <span className="text-[#C9952A] text-xs font-bold tracking-widest">{step}</span>
                <h3 className="font-serif text-xl font-bold text-[#1C1C1E] mt-1 mb-3">{title}</h3>
                <p className="text-[#6B6B73] text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULAR AREAS ────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-[#F0E8DC]/40">
        <div className="container-xl">
          <div className="mb-10">
            <p className="text-[#C9952A] text-sm font-semibold tracking-widest uppercase mb-2">Explore Mumbai</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1C1E]">Salons Near You</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {mumbaiAreas.map((area, i) => (
              <motion.div
                key={area}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  href={`/salons?area=${area}`}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-full border border-[#E8E0D6] text-sm text-[#1C1C1E] font-medium hover:border-[#7C1D35] hover:text-[#7C1D35] hover:shadow-md transition-all"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {area}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────── */}
      <section className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1583416750470-965b2707b355?w=1400&q=60')] bg-cover bg-center" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9952A] to-transparent" />
        <div className="container-xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Your next glow-up is<br />
              <span className="gradient-text">one tap away.</span>
            </h2>
            <p className="text-white/60 text-lg mb-8">Join 50,000+ beauty lovers booking smarter in Mumbai.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/salons"
                className="shimmer-btn px-8 py-4 rounded-full gradient-gold text-white font-bold text-base shadow-xl hover:opacity-90 transition-opacity"
              >
                Find Your Salon →
              </Link>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#C9952A]" />
                Free to use · Instant confirmation · No hidden fees
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
