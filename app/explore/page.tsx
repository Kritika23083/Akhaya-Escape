import prisma from "@/lib/db";
import { ClientExplore } from "./ClientExplore";
import { Stay as FrontendStay } from "@/data/stays";

// Helper function to safely parse JSON strings from SQLite
function parseJsonField<T>(field: string, fallback: T): T {
  try {
    return JSON.parse(field) as T;
  } catch {
    return fallback;
  }
}

export default async function ExplorePage() {
  const dbStays = await prisma.stay.findMany({
    where: { status: "ACTIVE", approvalStatus: "APPROVED" },
    orderBy: { createdAt: "desc" }
  });

  // Map Prisma models to Frontend Interfaces
  const parsedStays: FrontendStay[] = dbStays.map(dbStay => ({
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

  return <ClientExplore initialStays={parsedStays} />;
}
