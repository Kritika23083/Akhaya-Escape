import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, MapPin, ShieldCheck, Play, CheckCircle2, Info, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { BookingWidget } from "@/components/ui/BookingWidget";

function parseJsonField<T>(field: string, fallback: T): T {
  try {
    return JSON.parse(field) as T;
  } catch {
    return fallback;
  }
}

export default async function StayDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const dbStay = await prisma.stay.findFirst({
    where: { slug: resolvedParams.slug, status: "ACTIVE", approvalStatus: "APPROVED" }
  });

  if (!dbStay) {
    notFound();
  }

  // Parse JSON stringified fields
  const stay = {
    ...dbStay,
    images: parseJsonField<string[]>(dbStay.images, []),
    bestFor: parseJsonField<string[]>(dbStay.bestFor, []),
    vibeScore: parseJsonField<{ aesthetic: number; cleanliness: number; location: number; host: number; peacefulness: number; }>(dbStay.vibeScore, { aesthetic: 5, cleanliness: 5, location: 5, host: 5, peacefulness: 5 }),
    amenities: parseJsonField<string[]>(dbStay.amenities, []),
    distanceHighlights: parseJsonField<string[]>(dbStay.distanceHighlights, []),
    houseRules: parseJsonField<string[]>(dbStay.houseRules, []),
    addOns: parseJsonField<any[]>(dbStay.addOns, []),
  };



  return (
    <main className="min-h-screen pb-24 bg-sand/30">
      {/* Top Navigation */}
      <div className="container mx-auto px-4 md:px-8 pt-24 pb-6">
        <Link href="/explore" className="inline-flex items-center gap-2 text-neutral/60 hover:text-primary transition-colors mb-6 text-sm font-medium">
          <ChevronLeft className="w-4 h-4" />
          Back to Explore
        </Link>

        {/* Title Section */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-5xl text-neutral mb-4">{stay.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-neutral/80">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              {stay.location}, {stay.state}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral/20" />
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-primary fill-current" />
              <span className="font-medium text-neutral">{stay.rating}</span> ({stay.reviews} reviews)
            </span>
            {stay.isVerified && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-neutral/20" />
                <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  Verified Stay
                </span>
              </>
            )}
          </div>
          <p className="mt-4 text-lg italic text-neutral/70">"{stay.vibeLine}"</p>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-3 h-[40vh] md:h-[60vh] rounded-3xl overflow-hidden mb-12">
          <div className="md:col-span-2 md:row-span-2 relative h-full">
            <Image src={stay.images[0]} alt={stay.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          {stay.images.slice(1, 5).map((img, idx) => (
            <div key={idx} className="hidden md:block relative h-full w-full">
              <Image src={img} alt={`${stay.name} ${idx+1}`} fill sizes="25vw" className="object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
          <div className="absolute bottom-4 right-4 md:hidden">
            <PremiumButton size="sm" className="bg-black/50 backdrop-blur-md border-white/20 text-white">
              View all photos
            </PremiumButton>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 relative">
          
          {/* Main Content - Left Column */}
          <div className="flex-1 space-y-16">
            
            {/* About */}
            <section>
              <h2 className="font-serif text-2xl md:text-3xl text-neutral mb-6">About this escape</h2>
              <p className="text-neutral/80 text-lg leading-relaxed whitespace-pre-line">
                {stay.description}
              </p>
              
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="text-sm font-semibold text-neutral/50 uppercase tracking-wider mr-2 self-center">Best For:</span>
                {stay.bestFor.map(bf => (
                  <span key={bf} className="px-4 py-1.5 bg-primary/5 text-primary rounded-full text-sm font-medium border border-primary/10">
                    {bf}
                  </span>
                ))}
              </div>
            </section>

            <hr className="border-neutral/10" />

            {/* Vibe Score */}
            <section>
              <h2 className="font-serif text-2xl text-neutral mb-8">Vibe Score</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(stay.vibeScore).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="capitalize text-neutral/80 font-medium">{key}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-neutral/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${(value / 5) * 100}%` }} />
                      </div>
                      <span className="text-sm font-semibold text-neutral">{value.toFixed(1)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-neutral/10" />

            {/* Amenities */}
            <section>
              <h2 className="font-serif text-2xl text-neutral mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 gap-y-4">
                {stay.amenities.map(amenity => (
                  <div key={amenity} className="flex items-center gap-3 text-neutral/80">
                    <CheckCircle2 className="w-5 h-5 text-primary/70" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-neutral/10" />

            {/* Video Placeholder */}
            <section>
              <h2 className="font-serif text-2xl text-neutral mb-6">Real Room Video</h2>
              <div className="relative h-64 md:h-96 w-full rounded-3xl overflow-hidden group cursor-pointer border border-neutral/10">
                <Image src={stay.images[1] || stay.images[0]} alt="Video Thumbnail" fill sizes="(max-width: 1024px) 100vw, 800px" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-neutral/60 text-center">See the stay exactly as it looks before you book.</p>
            </section>

            <hr className="border-neutral/10" />

            {/* Location */}
            <section>
              <h2 className="font-serif text-2xl text-neutral mb-6">Location Highlights</h2>
              <div className="bg-white/60 p-6 rounded-3xl border border-neutral/10 mb-6">
                <ul className="space-y-4">
                  {stay.distanceHighlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-neutral/80">
                      <MapPin className="w-5 h-5 text-primary/70 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Map Placeholder */}
              <div className="h-48 md:h-64 w-full bg-neutral/5 rounded-3xl border border-neutral/10 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] mix-blend-multiply" />
                 <div className="flex flex-col items-center gap-2 text-neutral/50 relative z-10">
                   <MapPin className="w-8 h-8" />
                   <span className="font-medium">Map view available upon booking</span>
                 </div>
              </div>
            </section>

            <hr className="border-neutral/10" />

            {/* Rules & Policies */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-serif text-xl text-neutral mb-4">House Rules</h3>
                <ul className="space-y-3">
                  {stay.houseRules.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-neutral/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0 mt-2" />
                      <span className="text-sm">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-xl text-neutral mb-4">Cancellation Policy</h3>
                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex gap-3">
                  <Info className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-sm text-neutral/80">{stay.cancellationPolicy}</p>
                </div>
              </div>
            </section>

          </div>

          {/* Sticky Booking Sidebar - Right Column */}
          <div className="w-full lg:w-[400px] shrink-0">
            <BookingWidget stay={stay} />
          </div>
        </div>
      </div>
    </main>
  );
}
