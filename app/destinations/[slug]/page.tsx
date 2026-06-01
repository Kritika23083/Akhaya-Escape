import { getDestinationBySlug } from "@/data/destinations";
import { notFound } from "next/navigation";
import Image from "next/image";
import { StayCard } from "@/components/ui/StayCard";
import { Stay as FrontendStay } from "@/data/stays";
import prisma from "@/lib/db";
import { Metadata } from "next";

function parseJsonField<T>(field: string, fallback: T): T {
  try {
    return JSON.parse(field) as T;
  } catch {
    return fallback;
  }
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const params = await props.params;
  const destination = getDestinationBySlug(params.slug);
  if (!destination) return { title: "Destination Not Found | Akhaya Escapes" };

  return {
    title: `${destination.headline} | Akhaya Escapes`,
    description: destination.subheadline,
    openGraph: {
      title: destination.headline,
      description: destination.subheadline,
      images: [destination.heroImage],
    },
  };
}

export default async function DestinationPage(
  props: { params: Promise<{ slug: string }> }
) {
  const params = await props.params;
  const destination = getDestinationBySlug(params.slug);
  
  if (!destination) {
    notFound();
  }

  // Find stays roughly matching the destination name
  const cityTerms = destination.name.split("-");
  const stays = await prisma.stay.findMany({
    where: {
      status: "ACTIVE",
      approvalStatus: "APPROVED",
      OR: cityTerms.map(term => ({
        city: { contains: term }
      }))
    },
    take: 10,
  });

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="relative h-[60vh] w-full mb-16">
        <Image 
          src={destination.heroImage}
          alt={destination.name}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
            {destination.headline}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl font-sans">
            {destination.subheadline}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-wrap gap-2 mb-12">
          {destination.bestFor.map(tag => (
            <span key={tag} className="px-4 py-2 bg-neutral/5 rounded-full text-sm font-medium text-neutral/70">
              Best for {tag}
            </span>
          ))}
        </div>

        <h2 className="text-3xl font-serif text-neutral mb-8">Top Verified Stays</h2>
        
        {stays.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {stays.map((dbStay) => {
              const images = parseJsonField<string[]>(dbStay.images, []);
              const stay: FrontendStay = {
                ...dbStay,
                images,
                imageUrl: images[0] || "/images/placeholder-room.jpg",
                tags: parseJsonField<string[]>(dbStay.tags, []),
                moods: parseJsonField<string[]>(dbStay.moods, []),
                amenities: parseJsonField<string[]>(dbStay.amenities, []),
                bestFor: parseJsonField<string[]>(dbStay.bestFor, []),
                distanceHighlights: parseJsonField<string[]>(dbStay.distanceHighlights, []),
                houseRules: parseJsonField<string[]>(dbStay.houseRules, []),
                addOns: parseJsonField<any[]>(dbStay.addOns, []),
                vibeScore: parseJsonField<{ aesthetic: number; cleanliness: number; location: number; host: number; peacefulness: number; }>(dbStay.vibeScore, { aesthetic: 5, cleanliness: 5, location: 5, host: 5, peacefulness: 5 })
              };
              return (
                <StayCard
                  key={stay.id}
                  stay={stay}
                />
              );
            })}
          </div>
        ) : (
          <p className="text-neutral/60 mb-20">No stays currently listed for this destination.</p>
        )}

        <div className="bg-sand-50 rounded-3xl p-8 md:p-12 mb-20">
          <h2 className="text-2xl font-serif text-neutral mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {destination.faqs.map((faq, i) => (
              <div key={i}>
                <h3 className="font-medium text-neutral mb-2">{faq.q}</h3>
                <p className="text-neutral/70 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
