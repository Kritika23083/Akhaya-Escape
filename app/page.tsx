import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { MoodDiscovery } from "@/components/sections/MoodDiscovery";
import { FeaturedEscapes } from "@/components/sections/FeaturedEscapes";
import { WhyAkhaya } from "@/components/sections/WhyAkhaya";
import { ExperienceAddons } from "@/components/sections/ExperienceAddons";
import { DestinationGrid } from "@/components/sections/DestinationGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { HostCTA } from "@/components/sections/HostCTA";
import prisma from "@/lib/db";
import { Stay as FrontendStay } from "@/data/stays";

function parseJsonField<T>(field: string, fallback: T): T {
  try {
    return JSON.parse(field) as T;
  } catch {
    return fallback;
  }
}

export default async function Home() {
  const dbStays = await prisma.stay.findMany({
    where: { status: "ACTIVE" },
    take: 3,
    orderBy: { createdAt: "desc" }
  });

  const featuredStays: FrontendStay[] = dbStays.map(dbStay => ({
    ...dbStay,
    images: parseJsonField<string[]>(dbStay.images, []),
    imageUrl: parseJsonField<string[]>(dbStay.images, [])[0] || "",
    tags: parseJsonField<string[]>(dbStay.tags, []),
    moods: parseJsonField<string[]>(dbStay.moods, []),
    amenities: parseJsonField<string[]>(dbStay.amenities, []),
    bestFor: parseJsonField<string[]>(dbStay.bestFor, []),
    distanceHighlights: parseJsonField<string[]>(dbStay.distanceHighlights, []),
    houseRules: parseJsonField<string[]>(dbStay.houseRules, []),
    addOns: parseJsonField<any[]>(dbStay.addOns, []),
    vibeScore: parseJsonField<{ aesthetic: number; cleanliness: number; location: number; host: number; peacefulness: number; }>(dbStay.vibeScore, { aesthetic: 5, cleanliness: 5, location: 5, host: 5, peacefulness: 5 })
  }));

  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <TrustStrip />
      <MoodDiscovery />
      <FeaturedEscapes stays={featuredStays} />
      <WhyAkhaya />
      <ExperienceAddons />
      <DestinationGrid />
      <Testimonials />
      <HostCTA />
    </main>
  );
}
