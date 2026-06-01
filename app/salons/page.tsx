"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, Star, MapPin, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SalonCard from "@/components/SalonCard";
import { salons, categories, mumbaiAreas } from "@/lib/mock-data";

const priceRanges = ["₹", "₹₹", "₹₹₹"];
const sortOptions  = [
  { label: "Most Popular",   value: "popular"   },
  { label: "Highest Rated",  value: "rating"    },
  { label: "Price: Low–High",value: "price-asc" },
  { label: "Price: High–Low",value: "price-desc"},
];

function SalonsContent() {
  const searchParams = useSearchParams();
  const [query,     setQuery    ] = useState("");
  const [selCat,    setSelCat   ] = useState<string[]>([]);
  const [selArea,   setSelArea  ] = useState<string[]>([]);
  const [selPrice,  setSelPrice ] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy,    setSortBy   ] = useState("popular");
  const [showFilter,setShowFilter] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    const area = searchParams.get("area");

    if (q) setQuery(q);
    if (cat) setSelCat([cat]);
    if (area) {
      setSelArea([area]);
      setShowFilter(true);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...salons];

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.area.toLowerCase().includes(q) ||
          s.category.some((c) => c.toLowerCase().includes(q)) ||
          s.services.some((sv) => sv.name.toLowerCase().includes(q))
      );
    }
    if (selCat.length)   list = list.filter((s) => selCat.some((c) => s.category.includes(c)));
    if (selArea.length)  list = list.filter((s) => selArea.includes(s.area));
    if (selPrice.length) list = list.filter((s) => selPrice.includes(s.priceRange));
    if (minRating > 0)   list = list.filter((s) => s.rating >= minRating);

    if (sortBy === "rating")     list.sort((a, b) => b.rating - a.rating);
    if (sortBy === "price-asc")  list.sort((a, b) => Math.min(...a.services.map((s) => s.price)) - Math.min(...b.services.map((s) => s.price)));
    if (sortBy === "price-desc") list.sort((a, b) => Math.min(...b.services.map((s) => s.price)) - Math.min(...a.services.map((s) => s.price)));
    if (sortBy === "popular")    list.sort((a, b) => b.reviewCount - a.reviewCount);

    return list;
  }, [query, selCat, selArea, selPrice, minRating, sortBy]);

  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) =>
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);

  const activeFilters = selCat.length + selArea.length + selPrice.length + (minRating > 0 ? 1 : 0);

  const clearAll = () => { setSelCat([]); setSelArea([]); setSelPrice([]); setMinRating(0); setQuery(""); };

  return (
    <div className="min-h-screen bg-[#FAF6F1] pt-20">

      {/* ── Page Header ── */}
      <div className="bg-white border-b border-[#E8E0D6]">
        <div className="container-xl py-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1C1E] mb-1">
            Salons in Mumbai
          </h1>
          <p className="text-[#6B6B73] text-sm">{filtered.length} salons found</p>
        </div>
      </div>

      <div className="container-xl py-8">
        {/* ── Search + Sort Bar ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex items-center gap-3 flex-1 bg-white border border-[#E8E0D6] rounded-xl px-4 py-3 focus-within:border-[#7C1D35] transition-colors">
            <Search className="w-4 h-4 text-[#6B6B73] shrink-0" />
            <input
              id="salon-search"
              type="text"
              placeholder="Search salon, area, or service…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 text-sm text-[#1C1C1E] outline-none placeholder:text-[#6B6B73] bg-transparent"
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X className="w-4 h-4 text-[#6B6B73]" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-[#E8E0D6] rounded-xl px-4 py-3 pr-9 text-sm text-[#1C1C1E] outline-none cursor-pointer hover:border-[#7C1D35] transition-colors"
            >
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B73] pointer-events-none" />
          </div>

          {/* Filter toggle */}
          <button
            id="filter-toggle"
            onClick={() => setShowFilter(!showFilter)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
              activeFilters > 0
                ? "border-[#7C1D35] bg-[#F7ECF0] text-[#7C1D35]"
                : "border-[#E8E0D6] bg-white text-[#1C1C1E] hover:border-[#7C1D35]"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters {activeFilters > 0 && <span className="bg-[#7C1D35] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{activeFilters}</span>}
          </button>
        </div>

        {/* ── Filter Panel ── */}
        <AnimatePresence>
          {showFilter && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white border border-[#E8E0D6] rounded-2xl p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                  {/* Category */}
                  <div>
                    <p className="text-xs font-bold text-[#1C1C1E] uppercase tracking-wide mb-3">Category</p>
                    <div className="flex flex-wrap gap-2">
                      {categories.map(({ name }) => (
                        <button
                          key={name}
                          onClick={() => toggle(selCat, setSelCat, name)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            selCat.includes(name)
                              ? "border-[#7C1D35] bg-[#F7ECF0] text-[#7C1D35]"
                              : "border-[#E8E0D6] text-[#6B6B73] hover:border-[#7C1D35]"
                          }`}
                        >
                          {name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Area */}
                  <div>
                    <p className="text-xs font-bold text-[#1C1C1E] uppercase tracking-wide mb-3">Area</p>
                    <div className="flex flex-wrap gap-2">
                      {mumbaiAreas.slice(0, 8).map((area) => (
                        <button
                          key={area}
                          onClick={() => toggle(selArea, setSelArea, area)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            selArea.includes(area)
                              ? "border-[#7C1D35] bg-[#F7ECF0] text-[#7C1D35]"
                              : "border-[#E8E0D6] text-[#6B6B73] hover:border-[#7C1D35]"
                          }`}
                        >
                          {area}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <p className="text-xs font-bold text-[#1C1C1E] uppercase tracking-wide mb-3">Price Range</p>
                    <div className="flex gap-2">
                      {priceRanges.map((r) => (
                        <button
                          key={r}
                          onClick={() => toggle(selPrice, setSelPrice, r)}
                          className={`w-12 h-10 rounded-xl text-sm font-semibold border transition-colors ${
                            selPrice.includes(r)
                              ? "border-[#7C1D35] bg-[#7C1D35] text-white"
                              : "border-[#E8E0D6] text-[#6B6B73] hover:border-[#7C1D35]"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <p className="text-xs font-bold text-[#1C1C1E] uppercase tracking-wide mb-3">Min. Rating</p>
                    <div className="flex gap-2">
                      {[4, 4.5, 4.8].map((r) => (
                        <button
                          key={r}
                          onClick={() => setMinRating(minRating === r ? 0 : r)}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            minRating === r
                              ? "border-[#C9952A] bg-[#C9952A] text-white"
                              : "border-[#E8E0D6] text-[#6B6B73] hover:border-[#C9952A]"
                          }`}
                        >
                          <Star className="w-3 h-3" /> {r}+
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {activeFilters > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#E8E0D6] flex justify-end">
                    <button onClick={clearAll} className="text-xs text-[#7C1D35] font-medium hover:underline">
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Active Filter Chips ── */}
        {(selCat.length > 0 || selArea.length > 0 || selPrice.length > 0) && (
          <div className="flex flex-wrap gap-2 mb-5">
            {[...selCat, ...selArea, ...selPrice].map((chip) => (
              <span key={chip} className="flex items-center gap-1.5 bg-[#F7ECF0] text-[#7C1D35] text-xs font-medium px-3 py-1.5 rounded-full border border-[#7C1D35]/30">
                {chip}
                <button onClick={() => {
                  toggle(selCat, setSelCat, chip);
                  toggle(selArea, setSelArea, chip);
                  toggle(selPrice, setSelPrice, chip);
                }}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* ── Results Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((salon, i) => (
              <SalonCard key={salon.id} salon={salon} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-serif text-xl font-bold text-[#1C1C1E] mb-2">No salons found</h3>
            <p className="text-[#6B6B73] text-sm mb-6">Try adjusting your filters or search term</p>
            <button onClick={clearAll} className="px-6 py-3 rounded-full gradient-burgundy text-white text-sm font-semibold">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SalonsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6F1] pt-32 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#7C1D35] border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-[#6B6B73] font-medium animate-pulse">Loading Mumbai's finest salons...</p>
          </div>
        </div>
      }
    >
      <SalonsContent />
    </Suspense>
  );
}
