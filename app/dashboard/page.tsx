"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, Heart, MapPin, Clock, XCircle, Trash2, ArrowRight, User as UserIcon, Sparkles, CheckCircle2, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Booking, savedSalons, myBookings, Salon } from "@/lib/mock-data";

export default function DashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [saved, setSaved] = useState<Salon[]>(savedSalons);
  const [activeTab, setActiveTab] = useState<"bookings" | "saved">("bookings");
  const [bkToCancel, setBkToCancel] = useState<Booking | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [notification, setNotification] = useState("");

  // Load Bookings from localStorage, fallback to default myBookings
  useEffect(() => {
    const localBk = localStorage.getItem("glowbook_bookings");
    if (localBk) {
      setBookings(JSON.parse(localBk));
    } else {
      localStorage.setItem("glowbook_bookings", JSON.stringify(myBookings));
      setBookings(myBookings);
    }
  }, []);

  // Split bookings into upcoming and past
  const upcomingBookings = bookings.filter((b) => b.status === "confirmed" || b.status === "pending");
  const pastBookings = bookings.filter((b) => b.status === "completed" || b.status === "cancelled");

  // Handle Booking Cancellation
  const handleCancelClick = (bk: Booking) => {
    setBkToCancel(bk);
    setShowCancelModal(true);
  };

  const confirmCancellation = () => {
    if (!bkToCancel) return;

    const updated = bookings.map((b) => {
      if (b.id === bkToCancel.id) {
        return { ...b, status: "cancelled" as const };
      }
      return b;
    });

    localStorage.setItem("glowbook_bookings", JSON.stringify(updated));
    setBookings(updated);
    setShowCancelModal(false);
    setBkToCancel(null);

    // Trigger toast notification
    setNotification("Appointment successfully cancelled.");
    setTimeout(() => setNotification(""), 4000);
  };

  // Remove saved salon
  const handleUnsaveSalon = (id: string) => {
    const updated = saved.filter((s) => s.id !== id);
    setSaved(updated);
    setNotification("Salon removed from saved list.");
    setTimeout(() => setNotification(""), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F1] pt-24 pb-16">
      <div className="container-xl relative z-10">

        {/* ── Notification Toast ── */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#7C1D35] text-white text-xs font-semibold px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#E8D5A3]" />
              {notification}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">

          {/* ── LEFT - USER PROFILE CARD ── */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-2xl border border-[#E8E0D6] shadow-sm p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 gradient-burgundy" />

              {/* Avatar circle */}
              <div className="w-20 h-20 rounded-full gradient-burgundy text-[#E8D5A3] font-serif font-bold text-3xl flex items-center justify-center mx-auto mb-4 border-2 border-white shadow-md relative z-10 mt-2">
                AP
              </div>

              <h2 className="font-serif text-xl font-bold text-[#1C1C1E] mb-1">
                Anshika Pandey
              </h2>
              <p className="text-xs text-[#6B6B73] mb-4">anshika@glowbook.in</p>

              <div className="pt-4 border-t border-[#E8E0D6] flex justify-around text-center">
                <div>
                  <p className="text-lg font-bold text-[#7C1D35]">{upcomingBookings.length}</p>
                  <p className="text-[10px] text-[#6B6B73] uppercase font-bold tracking-wide">Upcoming</p>
                </div>
                <div className="w-px bg-[#E8E0D6] self-stretch" />
                <div>
                  <p className="text-lg font-bold text-[#C9952A]">{saved.length}</p>
                  <p className="text-[10px] text-[#6B6B73] uppercase font-bold tracking-wide">Saved</p>
                </div>
              </div>
            </div>

            {/* Loyalty / Trust Mini Card */}
            <div className="bg-gradient-to-br from-[#2A0B16] to-[#4A1022] rounded-2xl p-5 text-white shadow-sm border border-white/5 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#C9952A]/10 blur-xl" />
              <span className="text-[10px] font-bold text-[#E8D5A3] bg-white/10 px-2 py-0.5 rounded-full border border-white/15 uppercase tracking-wider mb-2 inline-block">
                Glow Club Elite
              </span>
              <h3 className="font-serif text-base font-bold text-white mb-1">
                Unlock Gold Rewards
              </h3>
              <p className="text-[11px] text-white/70 leading-relaxed mb-3">
                Complete 1 more booking this month to unlock 10% cashback on luxury spa treatments!
              </p>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mb-2">
                <div className="bg-gradient-to-r from-[#C9952A] to-[#E8C850] h-full w-4/5 rounded-full" />
              </div>
              <div className="flex justify-between text-[9px] text-white/50 font-semibold">
                <span>4/5 Bookings</span>
                <span>80% complete</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT - DASHBOARD VIEWS ── */}
          <div className="lg:col-span-3 space-y-6">

            {/* Tab Controls */}
            <div className="flex border-b border-[#E8E0D6]">
              <button
                onClick={() => setActiveTab("bookings")}
                className={`py-3.5 px-6 font-serif font-bold text-sm border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === "bookings"
                    ? "border-[#7C1D35] text-[#7C1D35]"
                    : "border-transparent text-[#6B6B73] hover:text-[#1C1C1E]"
                }`}
              >
                <Calendar className="w-4 h-4" /> My Appointments
              </button>
              <button
                onClick={() => setActiveTab("saved")}
                className={`py-3.5 px-6 font-serif font-bold text-sm border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === "saved"
                    ? "border-[#7C1D35] text-[#7C1D35]"
                    : "border-transparent text-[#6B6B73] hover:text-[#1C1C1E]"
                }`}
              >
                <Heart className="w-4 h-4" /> Saved Salons
              </button>
            </div>

            {/* ── VIEW 1: MY APPOINTMENTS ── */}
            {activeTab === "bookings" && (
              <div className="space-y-8">
                {/* A. UPCOMING APPOINTMENTS */}
                <div>
                  <h3 className="text-xs font-bold text-[#C9952A] uppercase tracking-widest mb-4">
                    📅 Upcoming Appointments ({upcomingBookings.length})
                  </h3>

                  {upcomingBookings.length > 0 ? (
                    <div className="space-y-4">
                      {upcomingBookings.map((bk) => (
                        <motion.div
                          key={bk.id}
                          layout
                          className="bg-white border border-[#E8E0D6] rounded-2xl p-5 shadow-xs flex flex-col md:flex-row gap-5 items-start md:items-center hover:shadow-md transition-shadow"
                        >
                          <img
                            src={bk.salonImage}
                            alt={bk.salonName}
                            className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#FAF6F1]"
                          />
                          <div className="flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-serif font-bold text-base text-[#1C1C1E]">
                                {bk.salonName}
                              </h4>
                              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                                bk.status === "confirmed"
                                  ? "bg-green-50 border-green-300 text-green-700"
                                  : "bg-amber-50 border-amber-300 text-amber-700"
                              }`}>
                                {bk.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#6B6B73] flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-[#7C1D35]" /> {bk.area}, Mumbai
                            </p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1.5 text-xs text-[#6B6B73]">
                              <span className="font-semibold text-[#7C1D35] bg-[#F7ECF0] px-2 py-0.5 rounded-md">
                                {bk.service}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-[#C9952A]" />
                                {new Date(bk.date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric"
                                })}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {bk.timeSlot}
                              </span>
                            </div>
                          </div>
                          <div className="flex md:flex-col justify-between items-end w-full md:w-auto gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#E8E0D6]">
                            <div className="text-left md:text-right">
                              <p className="text-[10px] text-[#6B6B73]">Pay at Salon</p>
                              <p className="font-bold text-[#7C1D35] text-base">
                                ₹{bk.servicePrice.toLocaleString("en-IN")}
                              </p>
                            </div>
                            <button
                              onClick={() => handleCancelClick(bk)}
                              className="text-xs text-[#7C1D35] font-semibold border border-[#7C1D35]/30 bg-[#F7ECF0] hover:bg-[#7C1D35] hover:text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" /> Cancel Booking
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10 bg-white border border-[#E8E0D6] rounded-2xl p-6 shadow-sm">
                      <p className="text-2xl mb-2">🔍</p>
                      <h4 className="font-serif font-bold text-sm text-[#1C1C1E] mb-1">
                        No upcoming bookings
                      </h4>
                      <p className="text-xs text-[#6B6B73] mb-4">
                        Discover premium treatments and book in seconds.
                      </p>
                      <Link
                        href="/salons"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full gradient-burgundy text-white font-semibold text-xs shadow-md"
                      >
                        Explore Salons <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* B. PAST / COMPLETED APPOINTMENTS */}
                <div>
                  <h3 className="text-xs font-bold text-[#6B6B73] uppercase tracking-widest mb-4">
                    📜 Past Appointments ({pastBookings.length})
                  </h3>

                  {pastBookings.length > 0 ? (
                    <div className="space-y-4">
                      {pastBookings.map((bk) => (
                        <div
                          key={bk.id}
                          className="bg-white/60 border border-[#E8E0D6]/60 rounded-2xl p-5 flex flex-col md:flex-row gap-5 items-start md:items-center opacity-85"
                        >
                          <img
                            src={bk.salonImage}
                            alt={bk.salonName}
                            className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#FAF6F1]"
                          />
                          <div className="flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-serif font-bold text-base text-[#6B6B73]">
                                {bk.salonName}
                              </h4>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border ${
                                bk.status === "completed"
                                  ? "bg-gray-100 border-gray-300 text-gray-700"
                                  : "bg-red-50 border-red-200 text-red-600"
                              }`}>
                                {bk.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#6B6B73] flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" /> {bk.area}, Mumbai
                            </p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1.5 text-xs text-[#6B6B73]">
                              <span className="font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">
                                {bk.service}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {new Date(bk.date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric"
                                })}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {bk.timeSlot}
                              </span>
                            </div>
                          </div>
                          <div className="flex md:flex-col justify-between items-end w-full md:w-auto gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#E8E0D6]/60 text-right">
                            <div>
                              <p className="font-bold text-[#6B6B73] text-sm">
                                ₹{bk.servicePrice.toLocaleString("en-IN")}
                              </p>
                            </div>
                            {bk.status === "completed" ? (
                              <Link
                                href={`/salons/${bk.salonId}`}
                                className="text-xs text-[#C9952A] font-semibold hover:underline"
                              >
                                Book Again →
                              </Link>
                            ) : (
                              <Link
                                href={`/salons/${bk.salonId}`}
                                className="text-xs text-[#7C1D35] font-semibold hover:underline"
                              >
                                Rebook Slot →
                              </Link>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {/* ── VIEW 2: SAVED SALONS ── */}
            {activeTab === "saved" && (
              <div>
                {saved.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {saved.map((salon) => (
                      <div
                        key={salon.id}
                        className="bg-white border border-[#E8E0D6] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div className="relative h-40">
                          <img
                            src={salon.images[0]}
                            alt={salon.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <button
                            onClick={() => handleUnsaveSalon(salon.id)}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                            aria-label="Remove from saved"
                          >
                            <Heart className="w-4 h-4 fill-[#7C1D35] text-[#7C1D35]" />
                          </button>
                          <div className="absolute bottom-3 left-3 flex gap-1">
                            {salon.category.slice(0, 2).map((cat) => (
                              <span
                                key={cat}
                                className="bg-white/20 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-full border border-white/10"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-1 mb-4">
                            <h4 className="font-serif font-bold text-base text-[#1C1C1E] line-clamp-1">
                              {salon.name}
                            </h4>
                            <p className="text-xs text-[#6B6B73] flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" /> {salon.area}, Mumbai
                            </p>
                            <div className="flex items-center gap-1.5 pt-1">
                              <span className="text-yellow-500 text-xs">★</span>
                              <span className="text-xs font-bold text-[#1C1C1E]">{salon.rating}</span>
                              <span className="text-[10px] text-[#6B6B73]">({salon.reviewCount} reviews)</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-[#E8E0D6] pt-3 mt-auto">
                            <div>
                              <span className="text-[10px] text-[#6B6B73] block">Starting from</span>
                              <span className="font-bold text-[#7C1D35] text-sm">
                                ₹{Math.min(...salon.services.map((s) => s.price)).toLocaleString("en-IN")}
                              </span>
                            </div>
                            <Link
                              href={`/book/${salon.id}`}
                              className="px-4 py-2 rounded-full gradient-burgundy text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                            >
                              Book Appointment
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-white border border-[#E8E0D6] rounded-2xl p-6 shadow-sm">
                    <p className="text-2xl mb-2">❤️</p>
                    <h4 className="font-serif font-bold text-sm text-[#1C1C1E] mb-1">
                      No saved salons
                    </h4>
                    <p className="text-xs text-[#6B6B73] mb-4">
                      Explore salons and click the heart icon to save them to your profile.
                    </p>
                    <Link
                      href="/salons"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full gradient-burgundy text-white font-semibold text-xs shadow-md"
                    >
                      Browse Salons <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* ── CANCELLATION MODAL DIALOG ── */}
      <AnimatePresence>
        {showCancelModal && bkToCancel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1C1C1E]/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl border border-[#E8E0D6] text-center"
            >
              <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center text-xl mx-auto mb-4 border border-red-200 animate-pulse">
                ⚠️
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1C1C1E] mb-2">
                Cancel Appointment?
              </h3>
              <p className="text-xs text-[#6B6B73] leading-relaxed mb-6">
                Are you sure you want to cancel your appointment with <strong>{bkToCancel.salonName}</strong> for <strong>{bkToCancel.service}</strong> on {new Date(bkToCancel.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} at {bkToCancel.timeSlot}?
                This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowCancelModal(false);
                    setBkToCancel(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl border border-[#E8E0D6] text-xs font-semibold text-[#1C1C1E] bg-[#FAF6F1] hover:bg-[#E8E0D6]"
                >
                  Keep Booking
                </button>
                <button
                  onClick={confirmCancellation}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs"
                >
                  Yes, Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
