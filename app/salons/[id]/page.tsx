import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Clock, Phone, Star, ArrowLeft, MessageCircle, ChevronRight } from "lucide-react";
import { salons } from "@/lib/mock-data";
import StarRating from "@/components/StarRating";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const salon = salons.find((s) => s.id === id);
  if (!salon) return { title: "Salon Not Found" };
  return {
    title: salon.name,
    description: `${salon.tagline} — Book ${salon.category.join(", ")} services at ${salon.name} in ${salon.area}, Mumbai.`,
  };
}

export default async function SalonDetailPage({ params }: Props) {
  const { id } = await params;
  const salon = salons.find((s) => s.id === id);
  if (!salon) notFound();

  const servicesByCategory = salon.services.reduce<Record<string, typeof salon.services>>(
    (acc, svc) => {
      if (!acc[svc.category]) acc[svc.category] = [];
      acc[svc.category].push(svc);
      return acc;
    },
    {}
  );

  return (
    <div className="min-h-screen bg-[#FAF6F1] pt-16">

      {/* ── Image Gallery ─────────────────────────────────────────── */}
      <div className="relative h-72 md:h-96 overflow-hidden bg-[#1C1C1E]">
        <img
          src={salon.images[0]}
          alt={salon.name}
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Back link */}
        <Link
          href="/salons"
          className="absolute top-6 left-6 flex items-center gap-2 glass text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-white/20 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> All Salons
        </Link>

        {/* Thumbnail strip */}
        {salon.images.length > 1 && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            {salon.images.slice(1).map((img, i) => (
              <div key={i} className="w-14 h-14 rounded-lg overflow-hidden border-2 border-white/50">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="container-xl py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Left / Main ─────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-8">

            {/* Salon Header */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {salon.category.map((cat) => (
                  <span key={cat} className="text-xs font-semibold text-[#7C1D35] bg-[#F7ECF0] px-3 py-1 rounded-full">
                    {cat}
                  </span>
                ))}
                {salon.featured && (
                  <span className="text-xs font-bold text-white gradient-gold px-3 py-1 rounded-full">
                    ⭐ Featured
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1C1E] mb-2">
                {salon.name}
              </h1>
              <p className="text-[#6B6B73] italic mb-4">{salon.tagline}</p>

              <div className="flex flex-wrap items-center gap-5 text-sm text-[#6B6B73]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#7C1D35]" />
                  {salon.address}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C9952A]" />
                  {salon.openTime} – {salon.closeTime}
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#6B6B73]" />
                  {salon.phone}
                </div>
              </div>

              <div className="mt-4">
                <StarRating rating={salon.rating} size="lg" showCount count={salon.reviewCount} />
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {salon.tags.map((tag) => (
                <span key={tag} className="text-xs text-[#6B6B73] border border-[#E8E0D6] px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            {/* ── Services ─────────────────────────────────────────── */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1C1C1E] mb-6">Services & Pricing</h2>
              <div className="space-y-6">
                {Object.entries(servicesByCategory).map(([cat, svcs]) => (
                  <div key={cat}>
                    <p className="text-xs font-bold text-[#C9952A] uppercase tracking-widest mb-3">{cat}</p>
                    <div className="space-y-3">
                      {svcs.map((svc) => (
                        <div
                          key={svc.id}
                          className="flex items-start justify-between gap-4 p-4 bg-white rounded-xl border border-[#E8E0D6] hover:border-[#7C1D35]/40 hover:shadow-sm transition-all group"
                        >
                          <div className="flex-1">
                            <p className="font-semibold text-[#1C1C1E] text-sm mb-1">{svc.name}</p>
                            <p className="text-xs text-[#6B6B73] leading-relaxed">{svc.description}</p>
                            <p className="text-xs text-[#6B6B73] mt-1.5 flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {svc.duration}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-bold text-[#7C1D35] text-base">₹{svc.price.toLocaleString("en-IN")}</p>
                            <Link
                              href={`/book/${salon.id}?service=${encodeURIComponent(svc.name)}`}
                              className="text-xs text-[#7C1D35] font-medium hover:underline mt-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              Book this →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Reviews ──────────────────────────────────────────── */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl font-bold text-[#1C1C1E]">
                  Reviews <span className="text-[#6B6B73] font-normal text-lg">({salon.reviewCount.toLocaleString("en-IN")})</span>
                </h2>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#C9952A] text-[#C9952A]" />
                  <span className="font-bold text-[#1C1C1E] text-lg">{salon.rating}</span>
                </div>
              </div>

              <div className="space-y-4">
                {salon.reviews.map((rev) => (
                  <div key={rev.id} className="p-5 bg-white rounded-2xl border border-[#E8E0D6]">
                    <div className="flex items-start gap-3 mb-3">
                      <img
                        src={rev.userAvatar}
                        alt={rev.userName}
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-[#1C1C1E] text-sm">{rev.userName}</p>
                          <span className="text-xs text-[#6B6B73]">
                            {new Date(rev.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        </div>
                        <StarRating rating={rev.rating} size="sm" />
                      </div>
                    </div>
                    <p className="text-sm text-[#1C1C1E] leading-relaxed">{rev.comment}</p>
                    <p className="text-xs text-[#C9952A] font-medium mt-2">Service: {rev.service}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Map ──────────────────────────────────────────────── */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1C1C1E] mb-4">Location</h2>
              <div className="rounded-2xl overflow-hidden border border-[#E8E0D6] h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823356!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Salon Location Map"
                />
              </div>
            </div>
          </div>

          {/* ── Right Sticky Panel ──────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">

              {/* Booking Card */}
              <div className="bg-white rounded-2xl border border-[#E8E0D6] shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-[#6B6B73]">Starting from</p>
                    <p className="font-serif text-2xl font-bold text-[#7C1D35]">
                      ₹{Math.min(...salon.services.map((s) => s.price)).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <span className="text-2xl font-semibold text-[#1C1C1E]">{salon.priceRange}</span>
                </div>

                <div className="space-y-3 mb-6 text-sm text-[#6B6B73]">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-[#C9952A] text-[#C9952A]" />
                    <span>{salon.rating} · {salon.reviewCount.toLocaleString("en-IN")} reviews</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Open {salon.openTime} – {salon.closeTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{salon.area}, Mumbai</span>
                  </div>
                </div>

                <Link
                  href={`/book/${salon.id}`}
                  id={`book-now-${salon.id}`}
                  className="shimmer-btn w-full flex items-center justify-center gap-2 py-4 rounded-xl gradient-burgundy text-white font-bold text-base hover:opacity-90 transition-opacity"
                >
                  Book Now <ChevronRight className="w-5 h-5" />
                </Link>

                {/* WhatsApp CTA */}
                <a
                  href={`https://wa.me/${salon.whatsapp}?text=Hi! I found ${encodeURIComponent(salon.name)} on GlowBook and would like to enquire about services.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-[#25D366] text-[#25D366] font-semibold text-sm hover:bg-[#25D366] hover:text-white transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Trust Mini Card */}
              <div className="bg-[#F7ECF0] rounded-2xl p-5">
                <p className="font-semibold text-[#1C1C1E] text-sm mb-3">Why book via GlowBook?</p>
                <ul className="space-y-2">
                  {[
                    "Instant confirmation",
                    "No booking fees ever",
                    "Free cancellation (24h)",
                    "Verified salon reviews",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[#6B6B73]">
                      <span className="w-4 h-4 rounded-full bg-[#7C1D35] flex items-center justify-center shrink-0">
                        <span className="text-white text-[8px]">✓</span>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
