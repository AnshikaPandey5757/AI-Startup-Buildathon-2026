import { notFound } from "next/navigation";
import { salons } from "@/lib/mock-data";
import BookingClient from "./BookingClient";
import { Suspense } from "react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const salon = salons.find((s) => s.id === id);
  if (!salon) return { title: "Salon Not Found" };
  return {
    title: `Book Appointment at ${salon.name} | GlowBook Mumbai`,
    description: `Book premium beauty and grooming services at ${salon.name} in ${salon.area}, Mumbai. Instant confirmation, pay at salon.`,
  };
}

export default async function BookingPage({ params }: Props) {
  const { id } = await params;
  const salon = salons.find((s) => s.id === id);
  if (!salon) notFound();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6F1] pt-32 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#7C1D35] border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-[#6B6B73] font-medium animate-pulse">Loading booking portal...</p>
          </div>
        </div>
      }
    >
      <BookingClient salon={salon} />
    </Suspense>
  );
}
