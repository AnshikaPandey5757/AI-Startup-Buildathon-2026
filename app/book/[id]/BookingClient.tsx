"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Check, ChevronLeft, ChevronRight, User, AlertCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Salon, Service, generateTimeSlots } from "@/lib/mock-data";

interface BookingClientProps {
  salon: Salon;
}

const stylists = [
  { name: "Any Stylist", role: "No preference (Assigned on arrival)", avatar: "✨", rating: null },
  { name: "Amit Sharma", role: "Master Hair Stylist & Colorist", avatar: "💇‍♂️", rating: 4.9 },
  { name: "Neha Patel", role: "Bridal Makeup & Skincare Expert", avatar: "💄", rating: 4.8 },
  { name: "Priya Sen", role: "Senior Stylist & Grooming Specialist", avatar: "💇‍♀️", rating: 4.7 }
];

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function BookingClient({ salon }: BookingClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Search Param Initializer for Service
  const serviceParam = searchParams.get("service");

  // Initial States
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedStylist, setSelectedStylist] = useState(stylists[0]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Calendar navigation states
  const todayDate = new Date();
  const [currentMonth, setCurrentMonth] = useState(todayDate.getMonth());
  const [currentYear, setCurrentYear] = useState(todayDate.getFullYear());

  // Setup initial service selection from query parameters
  useEffect(() => {
    if (serviceParam) {
      const found = salon.services.find(
        (s) => s.name.toLowerCase() === decodeURIComponent(serviceParam).toLowerCase()
      );
      if (found) setSelectedService(found);
    } else if (salon.services.length > 0) {
      // Default to first service if none in params
      setSelectedService(salon.services[0]);
    }
  }, [serviceParam, salon.services]);

  // Handle service price conversion
  const basePrice = selectedService ? selectedService.price : 0;
  const gstPrice = Math.round(basePrice * 0.18);
  const totalPrice = basePrice + gstPrice;

  // Calendar logic
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDateSelect = (day: number) => {
    const chosen = new Date(currentYear, currentMonth, day);
    const checkDate = new Date(todayDate);
    checkDate.setHours(0, 0, 0, 0);

    if (chosen >= checkDate) {
      setSelectedDate(chosen);
      setSelectedSlot(null); // Reset slot choice when date changes
      setErrorMsg("");
    }
  };

  // Slots generation
  const slots = generateTimeSlots();
  const morningSlots = slots.filter((s) => s.time.includes("10:") || s.time.includes("11:"));
  const afternoonSlots = slots.filter((s) => s.time.includes("12:") || s.time.includes("01:") || s.time.includes("02:") || s.time.includes("03:"));
  const eveningSlots = slots.filter((s) => s.time.includes("04:") || s.time.includes("05:") || s.time.includes("06:") || s.time.includes("07:"));

  const formatDateString = (date: Date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleBookingSubmit = () => {
    if (!selectedService) {
      setErrorMsg("Please select a service.");
      return;
    }
    if (!selectedDate) {
      setErrorMsg("Please select a date from the calendar.");
      return;
    }
    if (!selectedSlot) {
      setErrorMsg("Please select a time slot.");
      return;
    }

    // Save Booking to LocalStorage
    try {
      const formattedDate = formatDateString(selectedDate);
      const newBk = {
        id: `bk-${Math.floor(1000 + Math.random() * 9000)}`,
        salonId: salon.id,
        salonName: salon.name,
        salonImage: salon.images[0],
        service: selectedService.name,
        servicePrice: selectedService.price,
        date: formattedDate,
        timeSlot: selectedSlot,
        stylist: selectedStylist.name,
        status: "confirmed",
        area: salon.area
      };

      const existingData = localStorage.getItem("glowbook_bookings");
      const currentBookings = existingData ? JSON.parse(existingData) : [];
      currentBookings.unshift(newBk);
      localStorage.setItem("glowbook_bookings", JSON.stringify(currentBookings));

      // Show gorgeous success state
      setShowSuccess(true);
    } catch (e) {
      setErrorMsg("Failed to book appointment. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F1] pt-24 pb-16">
      <div className="container-xl relative z-10">

        {/* Back Link */}
        <Link
          href={`/salons/${salon.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C1D35] hover:text-[#B5304A] mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to {salon.name}
        </Link>

        {/* Header */}
        <div className="mb-10">
          <span className="text-[#C9952A] text-xs font-bold tracking-widest uppercase mb-2 block">
            Book Appointment
          </span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1C1C1E] mb-2">
            Configure Your Experience
          </h1>
          <p className="text-[#6B6B73] text-sm max-w-md">
            At {salon.name} · {salon.area}, Mumbai
          </p>
        </div>

        {/* Error Callout */}
        {errorMsg && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-xl mb-8 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="text-sm font-medium">{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Left Columns - Form Configurations */}
          <div className="lg:col-span-2 space-y-8">

            {/* 1. SELECT SERVICE */}
            <div className="bg-white border border-[#E8E0D6] rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-[#FAF6F1] text-[#7C1D35] font-bold text-sm flex items-center justify-center border border-[#E8E0D6]">
                  1
                </span>
                <h2 className="font-serif text-xl font-bold text-[#1C1C1E]">
                  Select Service
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {salon.services.map((svc) => {
                  const isSelected = selectedService?.id === svc.id;
                  return (
                    <button
                      key={svc.id}
                      onClick={() => {
                        setSelectedService(svc);
                        setErrorMsg("");
                      }}
                      className={`text-left p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between h-32 ${
                        isSelected
                          ? "border-[#7C1D35] bg-[#F7ECF0] shadow-sm"
                          : "border-[#E8E0D6] bg-white hover:border-[#7C1D35]/50 hover:shadow-xs"
                      }`}
                    >
                      <div className="w-full flex justify-between gap-2 items-start">
                        <p className="font-semibold text-sm text-[#1C1C1E] line-clamp-1">
                          {svc.name}
                        </p>
                        {isSelected && (
                          <span className="w-5 h-5 rounded-full bg-[#7C1D35] flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 text-white" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#6B6B73] line-clamp-2 mt-1">
                        {svc.description}
                      </p>
                      <div className="w-full flex items-center justify-between mt-auto pt-2">
                        <span className="text-xs text-[#6B6B73] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {svc.duration}
                        </span>
                        <span className="text-sm font-bold text-[#7C1D35]">
                          ₹{svc.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. SELECT DATE (CALENDAR) */}
            <div className="bg-white border border-[#E8E0D6] rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-[#FAF6F1] text-[#7C1D35] font-bold text-sm flex items-center justify-center border border-[#E8E0D6]">
                  2
                </span>
                <h2 className="font-serif text-xl font-bold text-[#1C1C1E]">
                  Select Date
                </h2>
              </div>

              {/* Visual Calendar */}
              <div className="max-w-md mx-auto border border-[#E8E0D6] rounded-2xl overflow-hidden bg-white">
                <div className="flex items-center justify-between px-4 py-3 bg-[#FAF6F1] border-b border-[#E8E0D6]">
                  <h3 className="font-serif font-bold text-sm text-[#1C1C1E]">
                    {months[currentMonth]} {currentYear}
                  </h3>
                  <div className="flex gap-1">
                    <button
                      onClick={prevMonth}
                      disabled={currentMonth === todayDate.getMonth() && currentYear === todayDate.getFullYear()}
                      className="p-1.5 rounded-lg border border-[#E8E0D6] bg-white hover:bg-[#FAF6F1] disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4 text-[#1C1C1E]" />
                    </button>
                    <button
                      onClick={nextMonth}
                      className="p-1.5 rounded-lg border border-[#E8E0D6] bg-white hover:bg-[#FAF6F1]"
                    >
                      <ChevronRight className="w-4 h-4 text-[#1C1C1E]" />
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  {/* Grid Days of Week */}
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#6B6B73] uppercase mb-2">
                    {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                      <div key={day} className="py-1">{day}</div>
                    ))}
                  </div>

                  {/* Days grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDayIndex }).map((_, i) => (
                      <div key={`empty-${i}`} />
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const dayNum = i + 1;
                      const dateObj = new Date(currentYear, currentMonth, dayNum);
                      const checkToday = new Date(todayDate);
                      checkToday.setHours(0,0,0,0);

                      const isPast = dateObj < checkToday;
                      const isSelected =
                        selectedDate &&
                        selectedDate.getDate() === dayNum &&
                        selectedDate.getMonth() === currentMonth &&
                        selectedDate.getFullYear() === currentYear;

                      const isToday =
                        todayDate.getDate() === dayNum &&
                        todayDate.getMonth() === currentMonth &&
                        todayDate.getFullYear() === currentYear;

                      return (
                        <button
                          key={dayNum}
                          disabled={isPast}
                          onClick={() => handleDateSelect(dayNum)}
                          className={`aspect-square rounded-lg flex flex-col items-center justify-center text-xs font-semibold relative transition-colors ${
                            isSelected
                              ? "bg-[#7C1D35] text-white"
                              : isPast
                              ? "text-[#E8E0D6] line-through cursor-not-allowed"
                              : isToday
                              ? "bg-[#F7ECF0] text-[#7C1D35] hover:bg-[#FAF6F1] border border-[#7C1D35]/30"
                              : "text-[#1C1C1E] hover:bg-[#FAF6F1]"
                          }`}
                        >
                          {dayNum}
                          {isToday && !isSelected && (
                            <span className="w-1 h-1 rounded-full bg-[#7C1D35] absolute bottom-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. SELECT TIME SLOT */}
            <div className="bg-white border border-[#E8E0D6] rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-[#FAF6F1] text-[#7C1D35] font-bold text-sm flex items-center justify-center border border-[#E8E0D6]">
                  3
                </span>
                <h2 className="font-serif text-xl font-bold text-[#1C1C1E]">
                  Select Time Slot
                </h2>
              </div>

              {!selectedDate ? (
                <div className="text-center py-6 border-2 border-dashed border-[#E8E0D6] rounded-xl">
                  <p className="text-xs text-[#6B6B73]">
                    Please select a date above first to view available times.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Morning */}
                  <div>
                    <h3 className="text-xs font-bold text-[#C9952A] uppercase tracking-wider mb-3">
                      🌅 Morning (10:00 AM – 12:00 PM)
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {morningSlots.map((slot) => {
                        const isChosen = selectedSlot === slot.time;
                        return (
                          <button
                            key={slot.time}
                            disabled={!slot.available}
                            onClick={() => {
                              setSelectedSlot(slot.time);
                              setErrorMsg("");
                            }}
                            className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition-colors ${
                              isChosen
                                ? "bg-[#7C1D35] border-[#7C1D35] text-white"
                                : !slot.available
                                ? "border-[#FAF6F1] bg-[#FAF6F1]/50 text-[#E8E0D6] line-through cursor-not-allowed"
                                : "border-[#E8E0D6] bg-white text-[#1C1C1E] hover:border-[#7C1D35]"
                            }`}
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Afternoon */}
                  <div>
                    <h3 className="text-xs font-bold text-[#C9952A] uppercase tracking-wider mb-3">
                      ☀️ Afternoon (12:00 PM – 04:00 PM)
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {afternoonSlots.map((slot) => {
                        const isChosen = selectedSlot === slot.time;
                        return (
                          <button
                            key={slot.time}
                            disabled={!slot.available}
                            onClick={() => {
                              setSelectedSlot(slot.time);
                              setErrorMsg("");
                            }}
                            className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition-colors ${
                              isChosen
                                ? "bg-[#7C1D35] border-[#7C1D35] text-white"
                                : !slot.available
                                ? "border-[#FAF6F1] bg-[#FAF6F1]/50 text-[#E8E0D6] line-through cursor-not-allowed"
                                : "border-[#E8E0D6] bg-white text-[#1C1C1E] hover:border-[#7C1D35]"
                            }`}
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Evening */}
                  <div>
                    <h3 className="text-xs font-bold text-[#C9952A] uppercase tracking-wider mb-3">
                      🌙 Evening (04:00 PM – 08:00 PM)
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {eveningSlots.map((slot) => {
                        const isChosen = selectedSlot === slot.time;
                        return (
                          <button
                            key={slot.time}
                            disabled={!slot.available}
                            onClick={() => {
                              setSelectedSlot(slot.time);
                              setErrorMsg("");
                            }}
                            className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition-colors ${
                              isChosen
                                ? "bg-[#7C1D35] border-[#7C1D35] text-white"
                                : !slot.available
                                ? "border-[#FAF6F1] bg-[#FAF6F1]/50 text-[#E8E0D6] line-through cursor-not-allowed"
                                : "border-[#E8E0D6] bg-white text-[#1C1C1E] hover:border-[#7C1D35]"
                            }`}
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. SELECT STYLIST */}
            <div className="bg-white border border-[#E8E0D6] rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-[#FAF6F1] text-[#7C1D35] font-bold text-sm flex items-center justify-center border border-[#E8E0D6]">
                  4
                </span>
                <h2 className="font-serif text-xl font-bold text-[#1C1C1E]">
                  Select Stylist
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stylists.map((st) => {
                  const isSelected = selectedStylist.name === st.name;
                  return (
                    <button
                      key={st.name}
                      onClick={() => setSelectedStylist(st)}
                      className={`p-4 rounded-xl border text-center flex flex-col items-center justify-center gap-2 transition-all ${
                        isSelected
                          ? "border-[#C9952A] bg-[#FAF6F1] shadow-xs"
                          : "border-[#E8E0D6] bg-white hover:border-[#C9952A]/50"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl border bg-white ${
                        isSelected ? "border-[#C9952A]" : "border-[#E8E0D6]"
                      }`}>
                        {st.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#1C1C1E]">{st.name}</p>
                        <p className="text-[10px] text-[#6B6B73] line-clamp-1 mt-0.5">{st.role}</p>
                        {st.rating && (
                          <div className="flex items-center justify-center gap-0.5 mt-1">
                            <span className="text-yellow-500 text-[10px]">★</span>
                            <span className="text-[10px] font-bold text-[#1C1C1E]">{st.rating}</span>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column - Booking Summary Sticky */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">

              <div className="bg-white rounded-2xl border border-[#E8E0D6] shadow-lg p-6">
                <h3 className="font-serif text-lg font-bold text-[#1C1C1E] mb-4 pb-4 border-b border-[#E8E0D6]">
                  Booking Summary
                </h3>

                {/* Selected Details */}
                <div className="space-y-4 mb-6">
                  {/* Service */}
                  <div className="flex items-start justify-between gap-3 text-sm">
                    <div>
                      <p className="text-[#6B6B73] text-xs">Selected Service</p>
                      <p className="font-semibold text-[#1C1C1E] mt-0.5">
                        {selectedService ? selectedService.name : "Not selected"}
                      </p>
                      {selectedService && (
                        <p className="text-[10px] text-[#6B6B73] mt-0.5">
                          Duration: {selectedService.duration}
                        </p>
                      )}
                    </div>
                    {selectedService && (
                      <span className="font-bold text-[#1C1C1E]">
                        ₹{selectedService.price.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  {/* Date & Time */}
                  <div className="flex items-start justify-between gap-3 text-sm border-t border-[#E8E0D6]/60 pt-4">
                    <div>
                      <p className="text-[#6B6B73] text-xs">Appointment Details</p>
                      {selectedDate && selectedSlot ? (
                        <p className="font-semibold text-[#1C1C1E] mt-0.5">
                          {selectedDate.toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                          })}
                          <span className="block text-xs font-normal text-[#6B6B73] mt-0.5 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#7C1D35]" /> {selectedSlot}
                          </span>
                        </p>
                      ) : (
                        <p className="text-xs text-red-500 mt-1 italic">
                          Please select date & time slot
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Stylist */}
                  <div className="flex items-start justify-between gap-3 text-sm border-t border-[#E8E0D6]/60 pt-4">
                    <div>
                      <p className="text-[#6B6B73] text-xs">Stylist assigned</p>
                      <p className="font-semibold text-[#1C1C1E] mt-0.5 flex items-center gap-1.5">
                        <span className="text-sm">{selectedStylist.avatar}</span>
                        {selectedStylist.name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pricing Details */}
                <div className="border-t border-[#E8E0D6] pt-4 space-y-2 mb-6">
                  <div className="flex justify-between text-xs text-[#6B6B73]">
                    <span>Base Price</span>
                    <span>₹{basePrice.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#6B6B73]">
                    <span>GST (18%)</span>
                    <span>₹{gstPrice.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#6B6B73]">
                    <span>Booking Fee</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#1C1C1E] pt-2 border-t border-dashed border-[#E8E0D6]">
                    <span>Total Payable</span>
                    <span className="text-lg text-[#7C1D35]">
                      ₹{totalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleBookingSubmit}
                  className="shimmer-btn w-full flex items-center justify-center gap-2 py-4 rounded-xl gradient-burgundy text-white font-bold text-base hover:opacity-95 transition-all shadow-md"
                >
                  Confirm Appointment
                </button>

                <p className="text-[10px] text-[#6B6B73] text-center mt-3 leading-relaxed">
                  No payment required right now. You will pay directly at {salon.name} after your services.
                </p>
              </div>

              {/* GlowBook Trust details */}
              <div className="bg-[#F7ECF0] rounded-2xl p-5 border border-[#7C1D35]/10">
                <h4 className="font-serif font-bold text-xs text-[#7C1D35] uppercase tracking-wider mb-2">
                  🛡️ GlowBook Safety Guarantee
                </h4>
                <ul className="space-y-2 text-[11px] text-[#6B6B73]">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#7C1D35] shrink-0">✓</span>
                    <span><strong>Free Cancellation:</strong> Cancel anytime up to 24 hours prior to appointment from your dashboard.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#7C1D35] shrink-0">✓</span>
                    <span><strong>Verified Stylists:</strong> All treatments are conducted by industry-vetted professionals using genuine premium brands.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Success Confetti/Overlay */}
      <AnimatePresence>
        {showSuccess && selectedService && selectedDate && selectedSlot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1C1C1E]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center border border-[#E8E0D6] relative overflow-hidden"
            >
              {/* Gold sparkles background */}
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#C9952A]/10 blur-xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#7C1D35]/10 blur-xl" />

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#7C1D35] to-[#B5304A] text-white flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg relative z-10 animate-bounce">
                🎉
              </div>

              <span className="text-xs font-bold text-[#C9952A] uppercase tracking-widest block mb-2">
                Booking Confirmed
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#1C1C1E] mb-2">
                Your glow-up is scheduled!
              </h2>
              <p className="text-xs text-[#6B6B73] mb-6">
                Your appointment ID is <strong>GB-{Math.floor(100000 + Math.random() * 900000)}</strong>
              </p>

              {/* Receipt Box */}
              <div className="bg-[#FAF6F1] border border-[#E8E0D6] rounded-2xl p-4 text-left text-xs text-[#6B6B73] space-y-2 mb-6">
                <div className="flex justify-between">
                  <span>Salon:</span>
                  <span className="font-bold text-[#1C1C1E]">{salon.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service:</span>
                  <span className="font-semibold text-[#1C1C1E]">{selectedService.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span className="font-semibold text-[#1C1C1E]">
                    {selectedDate.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Time Slot:</span>
                  <span className="font-semibold text-[#1C1C1E]">{selectedSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span>Stylist:</span>
                  <span className="font-semibold text-[#1C1C1E]">{selectedStylist.name}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-dashed border-[#E8E0D6] font-bold text-sm text-[#1C1C1E]">
                  <span>Total (Pay at Salon):</span>
                  <span className="text-[#7C1D35]">₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => router.push("/dashboard")}
                  className="shimmer-btn w-full py-3.5 rounded-xl gradient-burgundy text-white font-bold text-sm shadow-md hover:opacity-95"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => router.push("/salons")}
                  className="w-full py-3.5 rounded-xl border border-[#E8E0D6] text-xs font-semibold text-[#6B6B73] bg-white hover:bg-[#FAF6F1]"
                >
                  Browse Other Salons
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
