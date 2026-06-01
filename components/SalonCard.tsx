"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Heart, Star, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Salon } from "@/lib/mock-data";

interface SalonCardProps {
  salon: Salon;
  index?: number;
}

export default function SalonCard({ salon, index = 0 }: SalonCardProps) {
  const [liked, setLiked] = useState(false);
  const minPrice = Math.min(...salon.services.map((s) => s.price));

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
      className="group"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm card-lift border border-[#E8E0D6]/60">

        {/* Image */}
        <Link href={`/salons/${salon.id}`} className="block relative h-52 overflow-hidden">
          <img
            src={salon.images[0]}
            alt={salon.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Dark vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Price Range */}
          <div className="absolute top-3 left-3 bg-black/35 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <span className="text-[#E8D5A3] text-xs font-semibold">{salon.priceRange}</span>
          </div>

          {/* Featured badge */}
          {salon.featured && (
            <div className="absolute top-3 left-14 gradient-gold px-2.5 py-1 rounded-full">
              <span className="text-white text-xs font-bold">⭐ Featured</span>
            </div>
          )}

          {/* Like button */}
          <button
            id={`like-${salon.id}`}
            onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform"
            aria-label={liked ? "Remove from saved" : "Save salon"}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${liked ? "fill-[#7C1D35] text-[#7C1D35]" : "text-[#6B6B73]"}`}
            />
          </button>

          {/* Category tags */}
          <div className="absolute bottom-3 left-3 flex gap-1.5 flex-wrap">
            {salon.category.slice(0, 2).map((cat) => (
              <span key={cat} className="bg-white/15 backdrop-blur-sm text-white text-xs px-2.5 py-0.5 rounded-full border border-white/20">
                {cat}
              </span>
            ))}
          </div>
        </Link>

        {/* Card Body */}
        <div className="p-4">
          <Link href={`/salons/${salon.id}`}>
            <h3 className="font-serif font-semibold text-[#1C1C1E] text-base leading-snug mb-1 group-hover:text-[#7C1D35] transition-colors line-clamp-1">
              {salon.name}
            </h3>
          </Link>

          <div className="flex items-center gap-1 text-[#6B6B73] mb-3">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="text-xs">{salon.area}, Mumbai</span>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#C9952A] text-[#C9952A]" />
              <span className="text-sm font-semibold text-[#1C1C1E]">{salon.rating}</span>
              <span className="text-xs text-[#6B6B73]">({salon.reviewCount.toLocaleString("en-IN")})</span>
            </div>
            <div className="flex items-center gap-1 text-[#6B6B73]">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs">{salon.openTime} – {salon.closeTime}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#E8E0D6]">
            <div>
              <span className="text-xs text-[#6B6B73]">Starting from</span>
              <p className="text-base font-bold text-[#7C1D35]">₹{minPrice.toLocaleString("en-IN")}</p>
            </div>
            <Link
              href={`/book/${salon.id}`}
              className="px-4 py-2 rounded-full gradient-burgundy text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
